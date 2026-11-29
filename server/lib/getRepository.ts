import crypto from 'node:crypto';
import { HttpError } from './http.js';
import type { KoderaRepository } from './repository.js';
import { SupabaseRepository } from './supabaseRepository.js';

let cachedRepo: KoderaRepository | null = null;
let cachedRepoKey: string | null = null;
const TEST_OVERRIDE_KEY = '__test_override__';

function cleanEnvValue(raw: string | undefined): string {
  if (!raw) return '';
  let trimmed = raw.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2)
  ) {
    trimmed = trimmed.slice(1, -1).trim();
  }
  return trimmed;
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
  const configured = cleanEnvValue(process.env.APP_URL || process.env.VITE_APP_URL);
  if (configured && !isPlaceholder(configured)) {
    if (isProd && (!configured.startsWith('https://') || configured.includes('localhost'))) {
      throw new HttpError(
        500,
        'SERVER_MISCONFIGURED',
        'Production mühitində APP_URL etibarlı HTTPS domen olmalıdır.',
      );
    }
    return configured.replace(/\/$/, '');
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
  return cleanEnvValue(raw)
    .replace(/\/rest\/v1\/?$/i, '')
    .replace(/\/auth\/v1\/?$/i, '')
    .replace(/\/+$/, '');
}

export function resolveServerSupabaseEnv(): {
  isProd: boolean;
  supabaseUrl: string;
  serviceRoleKey: string;
  anonKey: string | undefined;
  hasValidUrl: boolean;
  hasValidServiceRole: boolean;
  hasSupabase: boolean;
  rawSandboxFlag: string;
  rawAppUrl: string;
} {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(cleanEnvValue(process.env.VERCEL));
  const supabaseUrl = normalizeSupabaseUrl(
    process.env.SUPABASE_URL ||
      process.env.VITE_SUPABASE_URL ||
      process.env.NEXT_PUBLIC_SUPABASE_URL ||
      '',
  );
  const serviceRoleKey = cleanEnvValue(
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY,
  );
  const candidateAnonKey = cleanEnvValue(
    process.env.SUPABASE_ANON_KEY ||
      process.env.VITE_SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.SUPABASE_PUBLISHABLE_KEY ||
      process.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  );
  const rawSandboxFlag = cleanEnvValue(process.env.KODERA_LOCAL_SANDBOX);
  const rawAppUrl = cleanEnvValue(process.env.APP_URL || process.env.VITE_APP_URL);

  const hasValidUrl = supabaseUrl.startsWith('https://') && !isPlaceholder(supabaseUrl);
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
    serviceRoleKey,
    anonKey: validAnonKey,
    hasValidUrl,
    hasValidServiceRole,
    hasSupabase: hasValidUrl && hasValidServiceRole,
    rawSandboxFlag,
    rawAppUrl,
  };
}

export async function getRepository(): Promise<KoderaRepository> {
  if (cachedRepo && cachedRepoKey === TEST_OVERRIDE_KEY) {
    return cachedRepo;
  }

  const {
    isProd,
    supabaseUrl,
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
    supabaseUrl,
    serviceRoleKey,
    anonKey ?? '',
    rawSandboxFlag,
    rawAppUrl,
  ]);

  if (cachedRepo && cachedRepoKey === desiredKey) {
    return cachedRepo;
  }

  if (explicitSandbox) {
    const { LocalSandboxRepository } = await import('../dev/localSandboxRepository.js');
    cachedRepo = new LocalSandboxRepository();
    cachedRepoKey = desiredKey;
    return cachedRepo;
  }

  if (hasSupabase) {
    const appUrl = resolveAppUrl(isProd);
    cachedRepo = new SupabaseRepository({
      supabaseUrl,
      serviceRoleKey,
      anonKey,
      appUrl,
    });
    cachedRepoKey = desiredKey;
    return cachedRepo;
  }

  // SECURITY: Local sandbox is STRICTLY forbidden in production builds & Vercel deployments.
  // In local development (!isProd), if Supabase credentials are not configured yet and sandbox
  // is not explicitly disabled, fall back to LocalSandboxRepository so `npm run dev` works cleanly.
  if (!isProd && rawSandboxFlag !== 'false') {
    const { LocalSandboxRepository } = await import('../dev/localSandboxRepository.js');
    cachedRepo = new LocalSandboxRepository();
    cachedRepoKey = desiredKey;
    return cachedRepo;
  }

  cachedRepo = null;
  cachedRepoKey = null;

  const missingVars: string[] = [];
  if (!hasValidUrl) missingVars.push('SUPABASE_URL');
  if (!hasValidServiceRole) {
    if (serviceRoleKey.startsWith('sb_publishable_')) {
      missingVars.push('SUPABASE_SERVICE_ROLE_KEY (publishable açar əvəzinə service_role açarı olmalıdır)');
    } else {
      missingVars.push('SUPABASE_SERVICE_ROLE_KEY');
    }
  }

  throw new HttpError(
    500,
    'SERVER_MISCONFIGURED',
    `Server verilənlər bazası konfiqurasiyası (${missingVars.join(' / ') || 'SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY'}) tamamlanmayıb.`,
  );
}

export function resetRepositoryForTests(custom?: KoderaRepository | null): void {
  if (custom) {
    cachedRepo = custom;
    cachedRepoKey = TEST_OVERRIDE_KEY;
  } else {
    cachedRepo = null;
    cachedRepoKey = null;
  }
}
