import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const errors = [];
const FORBIDDEN_DEMO_SECRET_RE = new RegExp(['Admin' + 'Pass123!', 'Student' + 'Pass123!'].join('|'));
const FORBIDDEN_PAID_AI_PACKAGES = [
  'openai',
  '@anthropic-ai/sdk',
  '@google/generative-ai',
  '@google/genai',
  'langchain',
  '@langchain/core',
  'cohere-ai',
  '@mistralai/mistralai',
  'groq-sdk',
];
const FORBIDDEN_SERVER_EXEC_RE =
  /\bfrom\s+['"](?:node:)?child_process['"]|\brequire\(\s*['"](?:node:)?child_process['"]\s*\)|\b(?:execSync|spawnSync|execFile|execFileSync)\s*\(/;
const REQUIRED_DIST_PYODIDE_FILES = [
  'pyodide.mjs',
  'pyodide.asm.js',
  'pyodide.asm.wasm',
  'python_stdlib.zip',
  'pyodide-lock.json',
];

function walkFiles(dir, extensions) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git', 'dist', 'coverage', 'playwright-report'].includes(entry.name)) {
        continue;
      }
      results.push(...walkFiles(full, extensions));
    } else if (!extensions || extensions.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

// 1. Check frontend src/ for forbidden secret identifiers & unsafe DOM/code execution
for (const file of walkFiles(path.join(ROOT, 'src'), ['.ts', '.tsx', '.js', '.jsx'])) {
  const content = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file);

  if (content.includes('SUPABASE_SERVICE_ROLE_KEY')) {
    errors.push(`[SECRET-LEAK] ${rel} references SUPABASE_SERVICE_ROLE_KEY in frontend code.`);
  }
  if (content.includes('VITE_SUPABASE_SERVICE_ROLE')) {
    errors.push(`[SECRET-LEAK] ${rel} references VITE_SUPABASE_SERVICE_ROLE* variable.`);
  }
  if (content.includes('dangerouslySetInnerHTML')) {
    errors.push(`[XSS-RISK] ${rel} uses dangerouslySetInnerHTML.`);
  }
  if (/\beval\s*\(/.test(content) || /\bnew\s+Function\s*\(/.test(content)) {
    errors.push(`[CODE-INJECTION] ${rel} uses dynamic eval() or new Function().`);
  }
  if (/\.innerHTML\s*=/.test(content)) {
    errors.push(`[XSS-RISK] ${rel} assigns directly to innerHTML.`);
  }
  if (FORBIDDEN_DEMO_SECRET_RE.test(content)) {
    errors.push(`[DEV-CREDENTIAL] ${rel} contains hardcoded sandbox test passwords in frontend src/.`);
  }
}

// 1b. Check server/, api/, tests/, supabase/, and docs/ for hardcoded demo passwords
for (const dirName of ['server', 'api', 'tests', 'supabase', 'docs']) {
  for (const file of walkFiles(path.join(ROOT, dirName), ['.ts', '.tsx', '.js', '.mjs', '.sql', '.md'])) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT, file);
    if (FORBIDDEN_DEMO_SECRET_RE.test(content)) {
      errors.push(`[DEV-CREDENTIAL] ${rel} contains a hardcoded demo password literal.`);
    }
  }
}

// 1c. Check package.json and source files for zero paid AI SDK dependencies
const pkgJsonPath = path.join(ROOT, 'package.json');
if (fs.existsSync(pkgJsonPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'));
  const allDeps = {
    ...(pkg.dependencies ?? {}),
    ...(pkg.devDependencies ?? {}),
  };
  for (const forbiddenPkg of FORBIDDEN_PAID_AI_PACKAGES) {
    if (forbiddenPkg in allDeps) {
      errors.push(`[PAID-AI-DEPENDENCY] package.json includes forbidden paid AI SDK: ${forbiddenPkg}.`);
    }
  }
}

for (const dirName of ['src', 'server', 'api']) {
  for (const file of walkFiles(path.join(ROOT, dirName), ['.ts', '.tsx', '.js', '.mjs'])) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT, file);
    for (const forbiddenPkg of FORBIDDEN_PAID_AI_PACKAGES) {
      const importRe = new RegExp(`['"]${forbiddenPkg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:/[^'"]*)?['"]`);
      if (importRe.test(content)) {
        errors.push(`[PAID-AI-IMPORT] ${rel} imports forbidden paid AI package ${forbiddenPkg}.`);
      }
    }
  }
}

// 1d. Guarantee ZERO server-side shell / Python subprocess execution (zero server RCE invariant)
for (const dirName of ['server', 'api']) {
  for (const file of walkFiles(path.join(ROOT, dirName), ['.ts', '.js', '.mjs'])) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT, file);
    if (FORBIDDEN_SERVER_EXEC_RE.test(content)) {
      errors.push(
        `[SERVER-RCE-RISK] ${rel} references child_process/subprocess execution inside serverless API code.`,
      );
    }
  }
}

// 1e. Check SQL migrations >= 0009 against SECURITY DEFINER current_user/session_user bypasses
//     and enforce Migration 0011 anti-spoofing + least-privilege invariants
for (const file of walkFiles(path.join(ROOT, 'supabase/migrations'), ['.sql'])) {
  const base = path.basename(file);
  if (base < '20261126000009') continue;
  const sqlNoComments = fs
    .readFileSync(file, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/--.*$/gm, '');
  const rel = path.relative(ROOT, file);
  if (/\b(current_user|session_user)\b/i.test(sqlNoComments)) {
    errors.push(`[SQL-AUTH-BYPASS] ${rel} uses current_user/session_user inside migration >= 0009.`);
  }
  if (
    /GRANT\s+EXECUTE\s+ON\s+FUNCTION\s+public\.(reapply_application_atomic|get_admin_dashboard_stats|review_application_atomic|check_and_record_rate_limit)[^;]*\bauthenticated\b/i.test(
      sqlNoComments,
    )
  ) {
    errors.push(`[SQL-OVERPRIVILEGED-RPC] ${rel} grants backend-only RPC to authenticated role.`);
  }
  if (base.startsWith('20261203000011_')) {
    if (
      /GRANT\s+[^;]*(INSERT|UPDATE|DELETE)[^;]*ON\s+(?:TABLE\s+)?public\.(sql_exercise_attempts|student_project_progress)\s+TO\s+authenticated/i.test(
        sqlNoComments,
      )
    ) {
      errors.push(
        `[SQL-ANTI-SPOOF] ${rel} must NOT grant INSERT/UPDATE/DELETE to authenticated on sql_exercise_attempts or student_project_progress.`,
      );
    }
    for (const requiredToken of [
      'FORCE ROW LEVEL SECURITY',
      'project_verification_source',
      'chk_project_completed_requires_trusted_verification',
      'chk_project_client_reported_not_authoritative',
    ]) {
      if (!sqlNoComments.includes(requiredToken)) {
        errors.push(`[SQL-MIGRATION-0011] ${rel} is missing required security guard: ${requiredToken}.`);
      }
    }
  }
}

// 1f. Verify server-side sql.js WASM asset exists for Vercel api/student.ts bundling
const serverSqlWasmPath = path.join(ROOT, 'node_modules', 'sql.js', 'dist', 'sql-wasm.wasm');
if (!fs.existsSync(serverSqlWasmPath)) {
  errors.push('[WASM-MISSING] node_modules/sql.js/dist/sql-wasm.wasm is missing for server SQL validation.');
}

// 2. Check built dist/ bundle if it exists for service role keys, hardcoded JWTs, dev credentials,
//    and self-hosted Pyodide 0.27.5 + sql.js 1.17.0 WASM runtime integrity
if (fs.existsSync(path.join(ROOT, 'dist'))) {
  for (const pyFile of REQUIRED_DIST_PYODIDE_FILES) {
    const target = path.join(ROOT, 'dist', 'pyodide', 'v0.27.5', 'full', pyFile);
    if (!fs.existsSync(target)) {
      errors.push(`[WASM-DIST-MISSING] Built dist/pyodide/v0.27.5/full/${pyFile} is missing.`);
    }
  }
  const distSqlWasm = path.join(ROOT, 'dist', 'sql', 'v1.17.0', 'sql-wasm-browser.wasm');
  if (!fs.existsSync(distSqlWasm)) {
    errors.push('[WASM-DIST-MISSING] Built dist/sql/v1.17.0/sql-wasm-browser.wasm is missing.');
  }

  for (const file of walkFiles(path.join(ROOT, 'dist'), ['.js', '.html', '.css'])) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT, file);
    if (content.includes('SUPABASE_SERVICE_ROLE_KEY')) {
      errors.push(`[BUNDLE-LEAK] Built asset ${rel} contains SUPABASE_SERVICE_ROLE_KEY.`);
    }
    if (/sb_secret_[A-Za-z0-9_-]{16,}/.test(content)) {
      errors.push(`[BUNDLE-LEAK] Built asset ${rel} contains a hardcoded Supabase secret key.`);
    }
    if (/eyJhbGciOi[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/.test(content)) {
      errors.push(`[BUNDLE-LEAK] Built asset ${rel} contains a hardcoded JWT token.`);
    }
    if (FORBIDDEN_DEMO_SECRET_RE.test(content)) {
      errors.push(`[BUNDLE-LEAK] Built production asset ${rel} leaked dev sandbox password.`);
    }
  }
}

// 3. Verify .gitignore protects .env files
const gitignorePath = path.join(ROOT, '.gitignore');
if (!fs.existsSync(gitignorePath)) {
  errors.push('[GITIGNORE] Missing .gitignore file.');
} else {
  const gi = fs.readFileSync(gitignorePath, 'utf8');
  if (!gi.includes('.env') || !gi.includes('.env.*')) {
    errors.push('[GITIGNORE] .gitignore does not properly ignore .env and .env.* files.');
  }
}

// 4. Verify no real .env files exist in root and templates contain ONLY placeholders
for (const envName of ['.env', '.env.production', '.env.staging']) {
  const p = path.join(ROOT, envName);
  if (fs.existsSync(p)) {
    errors.push(`[ENV-CHECK] Unexpected ${envName} file found in project root.`);
  }
}

for (const tplName of ['.env.example', '.env.staging.example']) {
  const p = path.join(ROOT, tplName);
  if (!fs.existsSync(p)) {
    errors.push(`[ENV-TEMPLATE] Missing required template ${tplName}.`);
    continue;
  }
  const tpl = fs.readFileSync(p, 'utf8');
  if (/eyJhbGciOi[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/.test(tpl)) {
    errors.push(`[ENV-TEMPLATE] ${tplName} contains a real JWT token instead of a placeholder.`);
  }
  if (/sb_(secret|publishable)_[A-Za-z0-9_-]{16,}/.test(tpl)) {
    errors.push(`[ENV-TEMPLATE] ${tplName} contains a real Supabase key instead of a placeholder.`);
  }
  const supaUrls = tpl.match(/https:\/\/([a-z0-9-]+)\.supabase\.co/gi) ?? [];
  for (const u of supaUrls) {
    if (/ogyevclobjbtkhxjeody/i.test(u)) {
      errors.push(
        `[ENV-TEMPLATE] CRITICAL: ${tplName} points to Production Supabase (ogyevclobjbtkhxjeody)! Templates must reference ONLY staging/dev (dvweztlcosxpickghhoi).`,
      );
    } else if (!/YOUR-(DEV-PROJECT|KODERA-DEV-REF)|dvweztlcosxpickghhoi/i.test(u)) {
      errors.push(`[ENV-TEMPLATE] ${tplName} contains unexpected Supabase URL: ${u}`);
    }
  }
}

if (errors.length > 0) {
  console.error('Kodera Security Check FAILED:');
  for (const err of errors) {
    console.error('  -', err);
  }
  process.exit(1);
}

console.log('Kodera Security Check PASSED: 0 static security violations found.');
