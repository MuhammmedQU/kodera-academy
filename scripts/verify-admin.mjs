/**
 * Kodera Academy — Read-Only Admin Role Verifier (`npm run admin:verify`)
 *
 * Connects to the Supabase project configured in `.env.local` using
 * `SUPABASE_SERVICE_ROLE_KEY` (server-side only, never prints any secret)
 * and verifies that `koderaaz@gmail.com` is properly configured as an active
 * administrator in `auth.users`, `public.profiles`, and `public.user_roles`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const TARGET_EMAIL = 'koderaaz@gmail.com';
const isStagingMode = process.argv.includes('--staging');
const envFileName = isStagingMode ? '.env.staging.local' : '.env.local';
const envPath = path.resolve(process.cwd(), envFileName);

if (!fs.existsSync(envPath)) {
  console.error(`[FAIL] ${envFileName} tapılmadı. Əvvəlcə ${envFileName} faylını konfiqurasiya edin.`);
  process.exit(1);
}

const vars = { ...process.env };
for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  const eqIdx = trimmed.indexOf('=');
  if (eqIdx <= 0) continue;
  const key = trimmed.slice(0, eqIdx).trim();
  const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
  vars[key] = val;
}

const supabaseUrl = (vars.SUPABASE_URL || vars.VITE_SUPABASE_URL || '').trim();
const serviceRoleKey = (vars.SUPABASE_SERVICE_ROLE_KEY || '').trim();

if (isStagingMode && /ogyevclobjbtkhxjeody/i.test(supabaseUrl)) {
  console.error('[FAIL] CRITICAL: .env.staging.local Production layihəsinə (ogyevclobjbtkhxjeody) işarə edir! Yalnız dvweztlcosxpickghhoi istifadə edilməlidir.');
  process.exit(1);
}

if (!supabaseUrl || !serviceRoleKey) {
  console.error('[FAIL] SUPABASE_URL və ya SUPABASE_SERVICE_ROLE_KEY .env.local daxilində tapılmadı.');
  process.exit(1);
}

const admin = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

console.log(`\n=== Kodera Admin Hesabı Yoxlaması (${TARGET_EMAIL}) ===`);
console.log(`Supabase URL: ${supabaseUrl}\n`);

let usersData;
try {
  const { data, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 200 });
  if (error) {
    console.error(`[FAIL] Supabase Auth sorğusu uğursuz oldu: ${error.message}`);
    process.exit(1);
  }
  usersData = data;
} catch (err) {
  console.error(
    `[FAIL] Supabase serverinə qoşulmaq mümkün olmadı (${err instanceof Error ? err.message : String(err)}).`,
  );
  console.error('       .env.local faylındakı SUPABASE_URL ünvanını və internet bağlantısını yoxlayın.');
  process.exit(1);
}

const authUser = (usersData?.users ?? []).find(
  (u) => (u.email ?? '').trim().toLowerCase() === TARGET_EMAIL,
);

if (!authUser) {
  console.error(
    `[FAIL] "${TARGET_EMAIL}" istifadəçisi auth.users cədvəlində tapılmadı. Əvvəlcə Supabase Authentication -> Users bölməsində yaradın.`,
  );
  process.exit(1);
}

if (!authUser.email_confirmed_at) {
  console.error(
    `[FAIL] "${TARGET_EMAIL}" hesabı yaradılıb (${authUser.id}), lakin email hələ təsdiqlənməyib (email_confirmed_at IS NULL).`,
  );
  process.exit(1);
}

const [{ data: profile, error: profErr }, { data: roles, error: roleErr }] = await Promise.all([
  admin.from('profiles').select('id, email, account_status').eq('id', authUser.id).maybeSingle(),
  admin
    .from('user_roles')
    .select('role, revoked_at')
    .eq('user_id', authUser.id)
    .is('revoked_at', null),
]);

if (profErr || !profile) {
  console.error(
    `[FAIL] public.profiles cədvəlində "${TARGET_EMAIL}" sətri tapılmadı (${profErr?.message ?? 'missing'}).`,
  );
  process.exit(1);
}

if (roleErr) {
  console.error(`[FAIL] public.user_roles oxunmadı: ${roleErr.message}`);
  process.exit(1);
}

const activeRoles = (roles ?? []).map((r) => r.role);
const isAdmin = profile.account_status === 'active' && activeRoles.includes('admin');

console.log(`  User ID        : ${authUser.id}`);
console.log(`  Email          : ${authUser.email}`);
console.log(`  Email Verified : true (${authUser.email_confirmed_at})`);
console.log(`  Account Status : ${profile.account_status}`);
console.log(`  Active Roles   : [${activeRoles.join(', ')}]`);

if (!isAdmin) {
  console.error(
    `\n[FAIL] Hesab hələ aktiv admin deyil! Supabase SQL Editor-da supabase/bootstrap/promote_first_admin.sql skriptini işlədin.`,
  );
  process.exit(1);
}

console.log(
  `\n[PASS] TƏSDİQLƏNDİ: "${TARGET_EMAIL}" aktiv Kodera Academy administratorudur! /admin/login üzərindən daxil ola bilərsiniz.`,
);
