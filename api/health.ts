import type { IncomingMessage, ServerResponse } from 'node:http';
import { getRepository, resolveServerSupabaseEnv } from '../server/lib/getRepository.js';
import { HttpError, sendError, sendJson } from '../server/lib/http.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const method = (req.method || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    sendError(res, new HttpError(405, 'METHOD_NOT_ALLOWED', 'Yalnız GET sorğusuna icazə verilir.'));
    return;
  }
  const { isProd, hasSupabase, hasValidUrl, hasValidServiceRole, anonKey, rawSandboxFlag } =
    resolveServerSupabaseEnv();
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
