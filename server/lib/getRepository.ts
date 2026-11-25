import crypto from 'node:crypto';
import { HttpError } from './http.js';
import type { KoderaRepository } from './repository.js';
import { SupabaseRepository } from './supabaseRepository.js';

let cachedRepo: KoderaRepository | null = null;
let cachedRepoKey: string | null = null;
const TEST_OVERRIDE_KEY = '__test_override__';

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
  const configured = (process.env.APP_URL || process.env.VITE_APP_URL || '').trim();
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

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
  }

  if (isProd) {
    throw new HttpError(
      500,
      'SERVER_MISCONFIGURED',
      'Production mühitində APP_URL mühit dəyişəni təyin edilməlidir.',
    );
  }

  return 'http://localhost:5173';
}

function computeEnvFingerprint(parts: Array<string | boolean>): string {
  return crypto.createHash('sha256').update(JSON.stringify(parts)).digest('hex');
}

function normalizeSupabaseUrl(raw: string): string {
  return raw
    .trim()
    .replace(/\/rest\/v1\/?$/i, '')
    .replace(/\/auth\/v1\/?$/i, '')
    .replace(/\/+$/, '');
}

export async function getRepository(): Promise<KoderaRepository> {
  if (cachedRepo && cachedRepoKey === TEST_OVERRIDE_KEY) {
    return cachedRepo;
  }

  const isProd = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';
  const supabaseUrl = normalizeSupabaseUrl(
    process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '',
  );
  const serviceRoleKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  const anonKey = (process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '').trim();
  const rawSandboxFlag = (process.env.KODERA_LOCAL_SANDBOX || '').trim();
  const rawAppUrl = (process.env.APP_URL || process.env.VITE_APP_URL || '').trim();

  const hasSupabase =
    supabaseUrl.startsWith('https://') &&
    !isPlaceholder(supabaseUrl) &&
    serviceRoleKey.length > 20 &&
    !isPlaceholder(serviceRoleKey) &&
    !serviceRoleKey.startsWith('sb_publishable_') &&
    anonKey.length > 20 &&
    !isPlaceholder(anonKey) &&
    !anonKey.startsWith('sb_secret_') &&
    serviceRoleKey !== anonKey;

  const explicitSandbox = !isProd && rawSandboxFlag === 'true';

  const desiredKey = computeEnvFingerprint([
    isProd,
    explicitSandbox,
    hasSupabase,
    supabaseUrl,
    serviceRoleKey,
    anonKey,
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
  throw new HttpError(
    500,
    'SERVER_MISCONFIGURED',
    'Server verilənlər bazası konfiqurasiyası (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY) tamamlanmayıb.',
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
