import type { IncomingMessage, ServerResponse } from 'node:http';
import { getRepository, resolveServerSupabaseEnv } from '../server/lib/getRepository.js';
import { HttpError, sendError, sendJson } from '../server/lib/http.js';

function classifyKeyFormat(key: string | undefined): 'sb_secret' | 'sb_publishable' | 'jwt' | 'none' | 'other' {
  if (!key) return 'none';
  if (key.startsWith('sb_secret_')) return 'sb_secret';
  if (key.startsWith('sb_publishable_')) return 'sb_publishable';
  if (key.startsWith('eyJ')) return 'jwt';
  return 'other';
}

function extractSafeHost(url: string): string | null {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const method = (req.method || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    sendError(res, new HttpError(405, 'METHOD_NOT_ALLOWED', 'Yalnız GET sorğusuna icazə verilir.'));
    return;
  }
  const {
    isProd,
    hasSupabase,
    hasValidUrl,
    hasValidServiceRole,
    supabaseUrl,
    candidateUrls,
    serviceRoleKey,
    anonKey,
    rawSandboxFlag,
  } = resolveServerSupabaseEnv();
  const isSandbox = !isProd && (rawSandboxFlag === 'true' || !hasSupabase);

  const parsedUrl = new URL(req.url || '/', 'http://localhost');
  const checkDb = parsedUrl.searchParams.get('check') === 'db';

  if (checkDb && hasSupabase && !isSandbox) {
    try {
      const repo = await getRepository();
      await repo.getPublicSettings();
      sendJson(res, 200, {
        status: 'ok',
        service: 'kodera-api',
        mode: 'supabase',
        db_connected: true,
        supabase_host: extractSafeHost(supabaseUrl),
        candidate_hosts: candidateUrls.map(extractSafeHost).filter(Boolean),
        anon_key_configured: Boolean(anonKey),
        timestamp: new Date().toISOString(),
      });
      return;
    } catch (err) {
      const code = err instanceof HttpError ? err.code : 'UNKNOWN_DB_ERROR';
      const message =
        err instanceof HttpError ? err.message : 'Verilənlər bazası yoxlaması uğursuz oldu.';
      const reason =
        err instanceof HttpError &&
        err.details &&
        typeof err.details === 'object' &&
        'reason' in err.details
          ? (err.details as { reason?: string }).reason
          : undefined;
      sendJson(res, 200, {
        status: 'degraded',
        service: 'kodera-api',
        mode: 'supabase',
        db_connected: false,
        error_code: code,
        failure_reason: reason ?? null,
        error_message: message,
        supabase_host: extractSafeHost(supabaseUrl),
        candidate_hosts: candidateUrls.map(extractSafeHost).filter(Boolean),
        service_key_format: classifyKeyFormat(serviceRoleKey),
        service_key_length: serviceRoleKey.length,
        anon_key_format: classifyKeyFormat(anonKey),
        anon_key_length: anonKey ? anonKey.length : 0,
        anon_key_configured: Boolean(anonKey),
        timestamp: new Date().toISOString(),
      });
      return;
    }
  }

  sendJson(res, 200, {
    status: hasSupabase || isSandbox ? 'ok' : 'misconfigured',
    service: 'kodera-api',
    mode: isSandbox ? 'local-sandbox' : hasSupabase ? 'supabase' : 'unconfigured',
    url_configured: hasValidUrl,
    service_role_configured: hasValidServiceRole,
    anon_key_configured: Boolean(anonKey),
    timestamp: new Date().toISOString(),
  });
}
