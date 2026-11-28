import type { IncomingMessage, ServerResponse } from 'node:http';
import { HttpError, sendError, sendJson } from '../server/lib/http.js';

export default function handler(req: IncomingMessage, res: ServerResponse): void {
  const method = (req.method || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    sendError(res, new HttpError(405, 'METHOD_NOT_ALLOWED', 'Yalnız GET sorğusuna icazə verilir.'));
    return;
  }
  const isProd = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';
  const hasSupabase =
    Boolean(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL) &&
    Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  const isSandbox =
    !isProd && (process.env.KODERA_LOCAL_SANDBOX === 'true' || !hasSupabase);
  sendJson(res, 200, {
    status: 'ok',
    service: 'kodera-api',
    mode: isSandbox ? 'local-sandbox' : 'supabase',
    timestamp: new Date().toISOString(),
  });
}
