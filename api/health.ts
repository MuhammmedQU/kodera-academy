import type { IncomingMessage, ServerResponse } from 'node:http';
import { resolveServerSupabaseEnv } from '../server/lib/getRepository.js';
import { HttpError, sendError, sendJson } from '../server/lib/http.js';

export default function handler(req: IncomingMessage, res: ServerResponse): void {
  const method = (req.method || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    sendError(res, new HttpError(405, 'METHOD_NOT_ALLOWED', 'Yalnız GET sorğusuna icazə verilir.'));
    return;
  }
  const { isProd, hasSupabase, rawSandboxFlag } = resolveServerSupabaseEnv();
  const isSandbox = !isProd && (rawSandboxFlag === 'true' || !hasSupabase);
  sendJson(res, 200, {
    status: hasSupabase || isSandbox ? 'ok' : 'misconfigured',
    service: 'kodera-api',
    mode: isSandbox ? 'local-sandbox' : hasSupabase ? 'supabase' : 'unconfigured',
    timestamp: new Date().toISOString(),
  });
}
