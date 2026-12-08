/**
 * Kodera Academy — Local Environment Validator (`npm run env:check`)
 *
 * Safely validates `.env.local` (or current environment variables) before
 * connecting to a live Supabase (`kodera-dev`) project.
 * NEVER prints or logs any secret or key values.
 */

import fs from 'node:fs';
import path from 'node:path';

const isStagingMode = process.argv.includes('--staging');
const PRODUCTION_REF = 'ogyevclobjbtkhxjeody';
const STAGING_REF = 'dvweztlcosxpickghhoi';
const envFileName = isStagingMode ? '.env.staging.local' : '.env.local';
const envPath = path.resolve(process.cwd(), envFileName);
const vars = { ...process.env };

if (fs.existsSync(envPath)) {
  const raw = fs.readFileSync(envPath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
    vars[key] = val;
  }
} else if (isStagingMode) {
  console.error(
    `[FAIL] ${envFileName} not found. Copy .env.staging.example to .env.staging.local and fill ONLY staging (https://${STAGING_REF}.supabase.co) keys.`,
  );
  process.exit(1);
} else {
  console.log(`[INFO] .env.local not found yet. Copy .env.example to .env.local when connecting kodera-dev (https://${STAGING_REF}.supabase.co).`);
  console.log('       For offline local preview without Supabase, run: npm run dev:sandbox');
  process.exit(0);
}

function isPlaceholder(val = '') {
  const lower = val.toLowerCase();
  return (
    !val ||
    lower.includes('your-dev-project') ||
    lower.includes('your-kodera-dev') ||
    lower.includes('your-supabase-') ||
    lower.includes('your-vercel-') ||
    lower.includes('placeholder')
  );
}

const errors = [];
const warnings = [];

const rawViteUrl = (vars.VITE_SUPABASE_URL ?? '').trim();
const rawSrvUrl = (vars.SUPABASE_URL ?? '').trim();
const viteUrl = rawViteUrl.replace(/\/(rest|auth)\/v1\/?$/i, '').replace(/\/+$/, '');
const srvUrl = rawSrvUrl.replace(/\/(rest|auth)\/v1\/?$/i, '').replace(/\/+$/, '');
const viteAnon = (vars.VITE_SUPABASE_ANON_KEY ?? '').trim();
const srvAnon = (vars.SUPABASE_ANON_KEY ?? '').trim();
const srvRole = (vars.SUPABASE_SERVICE_ROLE_KEY ?? '').trim();

if (/\/(rest|auth)\/v1\/?$/i.test(rawViteUrl) || /\/(rest|auth)\/v1\/?$/i.test(rawSrvUrl)) {
  warnings.push(
    'VITE_SUPABASE_URL / SUPABASE_URL should be the base project URL (without /rest/v1).',
  );
}

const refMatch = viteUrl.match(/^https:\/\/([a-z0-9-]+)\.supabase\.co$/i);
if (isPlaceholder(viteUrl) || !refMatch) {
  errors.push('VITE_SUPABASE_URL must be a real https://<project-ref>.supabase.co URL.');
} else if (!/^[a-z0-9]{20}$/.test(refMatch[1])) {
  errors.push(
    `VITE_SUPABASE_URL project ID "${refMatch[1]}" has length ${refMatch[1].length} (Supabase project IDs are 20 lowercase alphanumeric characters — check for missing or extra letters!).`,
  );
}
if (srvUrl && srvUrl !== viteUrl) {
  errors.push('SUPABASE_URL and VITE_SUPABASE_URL do not match.');
}

if (refMatch && refMatch[1].toLowerCase() === PRODUCTION_REF) {
  if (isStagingMode) {
    errors.push(
      `CRITICAL: ${envFileName} points to PRODUCTION (${PRODUCTION_REF})! Staging must use ONLY ${STAGING_REF}.`,
    );
  } else {
    warnings.push(
      `SAFETY NOTICE: ${envFileName} currently points to PRODUCTION (${PRODUCTION_REF}). Do NOT run migrations, seeds, or destructive tests against this file! Use .env.staging.local (${STAGING_REF}) for staging.`,
    );
  }
} else if (isStagingMode && refMatch && refMatch[1].toLowerCase() !== STAGING_REF) {
  errors.push(
    `CRITICAL: Staging project ID must be "${STAGING_REF}", got "${refMatch[1]}".`,
  );
}

if (isPlaceholder(viteAnon) || viteAnon.length < 20) {
  errors.push('VITE_SUPABASE_ANON_KEY is missing or still set to a placeholder.');
}
if (viteAnon.startsWith('sb_secret_')) {
  errors.push('CRITICAL: VITE_SUPABASE_ANON_KEY contains a secret key (sb_secret_*)! Use ONLY the publishable/anon key.');
}
if (srvAnon && srvAnon !== viteAnon) {
  errors.push('SUPABASE_ANON_KEY and VITE_SUPABASE_ANON_KEY do not match.');
}

if (isPlaceholder(srvRole) || srvRole.length < 20) {
  errors.push('SUPABASE_SERVICE_ROLE_KEY is missing or still set to a placeholder.');
}
if (srvRole && srvRole === viteAnon) {
  errors.push('CRITICAL: SUPABASE_SERVICE_ROLE_KEY must not be identical to VITE_SUPABASE_ANON_KEY.');
}
if (srvRole.startsWith('sb_publishable_')) {
  errors.push('CRITICAL: SUPABASE_SERVICE_ROLE_KEY is set to a publishable key instead of the service_role secret key.');
}

if (vars.VITE_LOCAL_SANDBOX === 'true' || vars.KODERA_LOCAL_SANDBOX === 'true') {
  warnings.push('VITE_LOCAL_SANDBOX / KODERA_LOCAL_SANDBOX is set to "true". Set both to "false" to test live Supabase.');
}

if (warnings.length > 0) {
  for (const w of warnings) console.warn('  [WARN]', w);
}

if (errors.length > 0) {
  console.error('Kodera .env.local validation FAILED:');
  for (const e of errors) console.error('  [FAIL]', e);
  process.exit(1);
}

console.log('Kodera .env.local validation PASSED: All Supabase URLs and key roles are properly configured.');
