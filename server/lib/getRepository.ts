import crypto from 'node:crypto';
import dns from 'node:dns';
import { HttpError } from './http.js';
import type { KoderaRepository } from './repository.js';
import { SupabaseRepository } from './supabaseRepository.js';

try {
  dns.setDefaultResultOrder('ipv4first');
} catch {
  // Ignore if unsupported in restricted test runtimes
}

let cachedRepo: KoderaRepository | null = null;
let cachedRepoKey: string | null = null;
let pendingRepoPromise: Promise<KoderaRepository> | null = null;
let pendingRepoKey: string | null = null;
const TEST_OVERRIDE_KEY = '__test_override__';

function cleanEnvValue(raw: string | undefined, stripKeyPrefixes: string[] = []): string {
  if (!raw) return '';
  // Strip BOM, zero-width chars, and normalize smart quotes before trimming
  let trimmed = raw
    .replace(/[\uFEFF\u200B-\u200D\u2060]/g, '')
    .replace(/[\u201C\u201D\u00AB\u00BB]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .trim();
  // Strip wrapping quotes (including multiple layers if pasted with quotes)
  while (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")) ||
      (trimmed.startsWith('`') && trimmed.endsWith('`')))
  ) {
    trimmed = trimmed.slice(1, -1).trim();
  }
  for (const keyName of stripKeyPrefixes) {
    const prefix = `${keyName}=`;
    if (trimmed.toUpperCase().startsWith(prefix.toUpperCase())) {
      trimmed = trimmed.slice(prefix.length).trim();
      while (
        trimmed.length >= 2 &&
        ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
          (trimmed.startsWith("'") && trimmed.endsWith("'")))
      ) {
        trimmed = trimmed.slice(1, -1).trim();
      }
      break;
    }
  }
  return trimmed;
}

function cleanApiKeyValue(raw: string | undefined, stripKeyPrefixes: string[] = []): string {
  const cleaned = cleanEnvValue(raw, stripKeyPrefixes).replace(/^bearer\s+/i, '');
  // API keys (sb_secret_*, sb_publishable_*, JWTs) contain ONLY printable visible ASCII (0x21..0x7E);
  // strip any internal whitespace, line breaks, quotes, or invisible Unicode chars from copy-paste.
  return cleaned.replace(/[^\x21-\x7E]/g, '').replace(/^["'`]+|["'`]+$/g, '');
}

function isPlaceholder(val: string): boolean {
  const lower = val.toLowerCase();
  return (
    lower.includes('your-dev-project') ||
    lower.includes('your-kodera-dev') ||
    lower.includes('your-supabase-') ||
    lower.includes('your-vercel-') ||
    lower.includes('placeholder') ||
    lower.includes('example')
  );
}

function resolveAppUrl(isProd: boolean): string {
  const configured = cleanEnvValue(process.env.APP_URL || process.env.VITE_APP_URL, [
    'APP_URL',
    'VITE_APP_URL',
  ]);
  if (configured && !isPlaceholder(configured)) {
    const isLocalhostUrl =
      /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(configured);
    if (!isProd || !isLocalhostUrl) {
      if (isProd && !configured.startsWith('https://')) {
        throw new HttpError(
          500,
          'SERVER_MISCONFIGURED',
          'Production mühitində APP_URL etibarlı HTTPS domen olmalıdır.',
        );
      }
      return configured.replace(/\/$/, '');
    }
  }

  const vercelProdUrl = cleanEnvValue(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercelProdUrl && process.env.VERCEL_ENV === 'production') {
    return `https://${vercelProdUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
  }

  const vercelUrl = cleanEnvValue(process.env.VERCEL_URL);
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
  }

  if (isProd) {
    return 'https://kodera.academy';
  }

  return 'http://localhost:5173';
}

function computeEnvFingerprint(parts: Array<string | boolean>): string {
  return crypto.createHash('sha256').update(JSON.stringify(parts)).digest('hex');
}

function normalizeSupabaseUrl(raw: string): string {
  const cleaned = cleanEnvValue(raw, [
    'SUPABASE_URL',
    'VITE_SUPABASE_URL',
    'NEXT_PUBLIC_SUPABASE_URL',
  ]).replace(/\s+/g, '');

  // Recover cleanly if a Supabase Dashboard URL was pasted instead of the Project API URL
  const dashboardMatch = cleaned.match(
    /^https?:\/\/(?:app\.)?supabase\.com\/(?:dashboard\/)?project\/([a-z0-9-]+)(?:\/.*)?$/i,
  );
  if (dashboardMatch?.[1]) {
    return `https://${dashboardMatch[1].toLowerCase()}.supabase.co`;
  }

  return cleaned
    .replace(/\/rest\/v1(?:\/.*)?$/i, '')
    .replace(/\/auth\/v1(?:\/.*)?$/i, '')
    .replace(/\/storage\/v1(?:\/.*)?$/i, '')
    .replace(/\/+$/, '');
}

function isValidSupabaseApiUrl(url: string): boolean {
  if (!url || !url.startsWith('https://') || isPlaceholder(url)) return false;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol !== 'https:') return false;
    if (!host.includes('.') || host === 'localhost') return false;
    if (host === 'supabase.com' || host === 'app.supabase.com' || host.startsWith('db.')) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function hasCanonical20CharSupabaseRef(url: string): boolean {
  return /^https:\/\/[a-z0-9]{20}\.supabase\.(co|in)$/i.test(url);
}

export function resolveServerSupabaseEnv(): {
  isProd: boolean;
  supabaseUrl: string;
  candidateUrls: string[];
  serviceRoleKey: string;
  anonKey: string | undefined;
  hasValidUrl: boolean;
  hasValidServiceRole: boolean;
  hasSupabase: boolean;
  rawSandboxFlag: string;
  rawAppUrl: string;
} {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(cleanEnvValue(process.env.VERCEL));
  const rawUrlCandidates = [
    process.env.SUPABASE_URL,
    process.env.VITE_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_URL,
  ]
    .map((u) => normalizeSupabaseUrl(u || ''))
    .filter((u) => isValidSupabaseApiUrl(u));

  // Deduplicate and prioritize canonical 20-char `<project-ref>.supabase.co` URLs over typo'd 19/21-char refs
  const uniqueUrls = [...new Set(rawUrlCandidates)];
  const candidateUrls = [
    ...uniqueUrls.filter((u) => hasCanonical20CharSupabaseRef(u)),
    ...uniqueUrls.filter((u) => !hasCanonical20CharSupabaseRef(u)),
  ];
  const supabaseUrl =
    candidateUrls[0] ??
    normalizeSupabaseUrl(
      process.env.SUPABASE_URL ||
        process.env.VITE_SUPABASE_URL ||
        process.env.NEXT_PUBLIC_SUPABASE_URL ||
        '',
    );
  const serviceRoleKey = cleanApiKeyValue(
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY,
    ['SUPABASE_SERVICE_ROLE_KEY', 'SUPABASE_SECRET_KEY'],
  );
  const candidateAnonKey = cleanApiKeyValue(
    process.env.SUPABASE_ANON_KEY ||
      process.env.VITE_SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.SUPABASE_PUBLISHABLE_KEY ||
      process.env.VITE_SUPABASE_PUBLISHABLE_KEY,
    [
      'SUPABASE_ANON_KEY',
      'VITE_SUPABASE_ANON_KEY',
      'NEXT_PUBLIC_SUPABASE_ANON_KEY',
      'SUPABASE_PUBLISHABLE_KEY',
      'VITE_SUPABASE_PUBLISHABLE_KEY',
    ],
  );
  const rawSandboxFlag = cleanEnvValue(process.env.KODERA_LOCAL_SANDBOX);
  const rawAppUrl = cleanEnvValue(process.env.APP_URL || process.env.VITE_APP_URL, [
    'APP_URL',
    'VITE_APP_URL',
  ]);

  const hasValidUrl = isValidSupabaseApiUrl(supabaseUrl);
  const hasValidServiceRole =
    serviceRoleKey.length > 20 &&
    !isPlaceholder(serviceRoleKey) &&
    !serviceRoleKey.startsWith('sb_publishable_');

  const validAnonKey =
    candidateAnonKey.length > 20 &&
    !isPlaceholder(candidateAnonKey) &&
    !candidateAnonKey.startsWith('sb_secret_') &&
    candidateAnonKey !== serviceRoleKey
      ? candidateAnonKey
      : undefined;

  return {
    isProd,
    supabaseUrl,
    candidateUrls,
    serviceRoleKey,
    anonKey: validAnonKey,
    hasValidUrl,
    hasValidServiceRole,
    hasSupabase: hasValidUrl && hasValidServiceRole,
    rawSandboxFlag,
    rawAppUrl,
  };
}

async function pickResolvableSupabaseUrl(candidateUrls: string[], fallbackUrl: string): Promise<string> {
  if (candidateUrls.length <= 1) {
    return candidateUrls[0] ?? fallbackUrl;
  }
  for (const candidate of candidateUrls) {
    try {
      const host = new URL(candidate).hostname;
      await dns.promises.lookup(host);
      return candidate;
    } catch {
      // Try next configured URL candidate (e.g. VITE_SUPABASE_URL when SUPABASE_URL has a typo)
    }
  }
  return candidateUrls[0] ?? fallbackUrl;
}

export async function getRepository(): Promise<KoderaRepository> {
  if (cachedRepo && cachedRepoKey === TEST_OVERRIDE_KEY) {
    return cachedRepo;
  }

  const {
    isProd,
    supabaseUrl,
    candidateUrls,
    serviceRoleKey,
    anonKey,
    hasValidUrl,
    hasValidServiceRole,
    hasSupabase,
    rawSandboxFlag,
    rawAppUrl,
  } = resolveServerSupabaseEnv();

  const explicitSandbox = !isProd && rawSandboxFlag === 'true';

  const desiredKey = computeEnvFingerprint([
    isProd,
    explicitSandbox,
    hasSupabase,
    ...candidateUrls,
    supabaseUrl,
    serviceRoleKey,
    anonKey ?? '',
    rawSandboxFlag,
    rawAppUrl,
  ]);

  if (cachedRepo && cachedRepoKey === desiredKey) {
    return cachedRepo;
  }

  if (pendingRepoPromise && pendingRepoKey === desiredKey) {
    return pendingRepoPromise;
  }

  const initPromise = (async (): Promise<KoderaRepository> => {
    if (explicitSandbox) {
      const { LocalSandboxRepository } = await import('../dev/localSandboxRepository.js');
      const repo = new LocalSandboxRepository();
      cachedRepo = repo;
      cachedRepoKey = desiredKey;
      return repo;
    }

    if (hasSupabase) {
      const appUrl = resolveAppUrl(isProd);
      const effectiveSupabaseUrl = await pickResolvableSupabaseUrl(candidateUrls, supabaseUrl);
      const repo = new SupabaseRepository({
        supabaseUrl: effectiveSupabaseUrl,
        serviceRoleKey,
        anonKey,
        appUrl,
      });
      cachedRepo = repo;
      cachedRepoKey = desiredKey;
      return repo;
    }

    // SECURITY: Local sandbox is STRICTLY forbidden in production builds & Vercel deployments.
    // In local development (!isProd), if Supabase credentials are not configured yet and sandbox
    // is not explicitly disabled, fall back to LocalSandboxRepository so `npm run dev` works cleanly.
    if (!isProd && rawSandboxFlag !== 'false') {
      const { LocalSandboxRepository } = await import('../dev/localSandboxRepository.js');
      const repo = new LocalSandboxRepository();
      cachedRepo = repo;
      cachedRepoKey = desiredKey;
      return repo;
    }

    cachedRepo = null;
    cachedRepoKey = null;

    const missingVars: string[] = [];
    if (!hasValidUrl) missingVars.push('SUPABASE_URL');
    if (!hasValidServiceRole) {
      if (serviceRoleKey.startsWith('sb_publishable_')) {
        missingVars.push(
          'SUPABASE_SERVICE_ROLE_KEY (publishable açar əvəzinə service_role açarı olmalıdır)',
        );
      } else {
        missingVars.push('SUPABASE_SERVICE_ROLE_KEY');
      }
    }

    throw new HttpError(
      500,
      'SERVER_MISCONFIGURED',
      `Server verilənlər bazası konfiqurasiyası (${missingVars.join(' / ') || 'SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY'}) tamamlanmayıb.`,
    );
  })();

  pendingRepoPromise = initPromise;
  pendingRepoKey = desiredKey;
  try {
    return await initPromise;
  } finally {
    if (pendingRepoPromise === initPromise) {
      pendingRepoPromise = null;
      pendingRepoKey = null;
    }
  }
}

export function resetRepositoryForTests(custom?: KoderaRepository | null): void {
  pendingRepoPromise = null;
  pendingRepoKey = null;
  if (custom) {
    cachedRepo = custom;
    cachedRepoKey = TEST_OVERRIDE_KEY;
  } else {
    cachedRepo = null;
    cachedRepoKey = null;
  }
}
