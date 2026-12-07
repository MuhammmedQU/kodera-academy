import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv, type Plugin } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SERVER_ALLOWED_DOTENV_KEYS = [
  'SUPABASE_URL',
  'VITE_SUPABASE_URL',
  'SUPABASE_ANON_KEY',
  'VITE_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'APP_URL',
  'VITE_APP_URL',
  'KODERA_LOCAL_SANDBOX',
  'VITE_LOCAL_SANDBOX',
  'ADMIN_LOGIN_EMAIL',
  'ACADEMY_CONTACT_EMAIL',
  'SMTP_SENDER_NAME',
  'SMTP_FROM_EMAIL',
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS',
  'RESEND_API_KEY',
  'POSTMARK_SERVER_TOKEN',
] as const;

/**
 * Dev-only Vite middleware that executes the exact same `/api/*` route handlers
 * used by Vercel Serverless Functions, enabling local development & Playwright E2E
 * tests without requiring `vercel login`. Never bundled into production.
 */
function koderaDevApiPlugin(): Plugin {
  return {
    name: 'kodera-dev-api-middleware',
    apply: 'serve',
    configureServer(server) {
      // Track which env vars came from the parent shell (e.g. `dev:sandbox` or Playwright)
      // so shell overrides retain precedence, while `.env.local` creations/edits hot-reload cleanly.
      const shellProvidedKeys = new Set(
        SERVER_ALLOWED_DOTENV_KEYS.filter((k) => process.env[k] !== undefined),
      );
      const envLocalPath = path.join(__dirname, '.env.local');
      let lastEnvMtime = -1;

      const syncServerDotEnv = () => {
        let currentMtime = 0;
        try {
          if (fs.existsSync(envLocalPath)) {
            currentMtime = fs.statSync(envLocalPath).mtimeMs;
          }
        } catch {
          currentMtime = 0;
        }
        if (currentMtime === lastEnvMtime) return;
        lastEnvMtime = currentMtime;

        // Load server-only env vars from .env* into Node process.env for /api/* handlers
        // without changing Vite's frontend envPrefix (so SUPABASE_SERVICE_ROLE_KEY never enters client bundle).
        const fileEnv = loadEnv(server.config.mode, __dirname, '');
        for (const key of SERVER_ALLOWED_DOTENV_KEYS) {
          if (shellProvidedKeys.has(key)) continue;
          const nextVal = fileEnv[key];
          if (nextVal !== undefined) {
            process.env[key] = nextVal;
          } else {
            delete process.env[key];
          }
        }
      };

      syncServerDotEnv();

      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/')) {
          return next();
        }
        try {
          syncServerDotEnv();
          const mod = await server.ssrLoadModule('/server/dev/viteApiMiddleware.ts');
          await mod.handleDevApiRequest(req, res);
        } catch (err) {
          console.error('[kodera-dev-api] Error handling request:', err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(
              JSON.stringify({
                error: {
                  code: 'INTERNAL_SERVER_ERROR',
                  message: 'Lokal API serverində xəta baş verdi.',
                },
              }),
            );
          }
        }
      });
    },
  };
}

const PYODIDE_VERSION = '0.27.5';
const PYODIDE_PUBLIC_PREFIX = `/pyodide/v${PYODIDE_VERSION}/full/`;
const PYODIDE_RUNTIME_FILES = [
  'pyodide.mjs',
  'pyodide.asm.js',
  'pyodide.asm.wasm',
  'python_stdlib.zip',
  'pyodide-lock.json',
] as const;

const PYODIDE_MIME_MAP: Record<string, string> = {
  '.mjs': 'text/javascript; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.wasm': 'application/wasm',
  '.zip': 'application/zip',
  '.json': 'application/json; charset=utf-8',
};

/**
 * Serves pinned Pyodide 0.27.5 runtime assets from node_modules/pyodide during dev
 * and copies ONLY the 5 required core runtime files into dist/pyodide/v0.27.5/full/
 * during production build so the browser loads Python WASM same-origin with zero Git binary bloat.
 */
function koderaSelfHostedPyodidePlugin(): Plugin {
  const sourceDir = path.resolve(__dirname, 'node_modules/pyodide');
  const allowedSet = new Set<string>(PYODIDE_RUNTIME_FILES);

  return {
    name: 'kodera-self-hosted-pyodide',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url?.split('?')[0] ?? '';
        if (!rawUrl.startsWith(PYODIDE_PUBLIC_PREFIX)) {
          return next();
        }
        const filename = rawUrl.slice(PYODIDE_PUBLIC_PREFIX.length);
        if (!allowedSet.has(filename)) {
          res.statusCode = 404;
          res.end('Not found');
          return;
        }
        const filePath = path.join(sourceDir, filename);
        if (!fs.existsSync(filePath)) {
          return next();
        }
        const ext = path.extname(filename).toLowerCase();
        res.setHeader('Content-Type', PYODIDE_MIME_MAP[ext] ?? 'application/octet-stream');
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        fs.createReadStream(filePath).pipe(res);
      });
    },
    closeBundle() {
      if (!fs.existsSync(sourceDir)) return;
      const targetDir = path.resolve(__dirname, 'dist', 'pyodide', `v${PYODIDE_VERSION}`, 'full');
      fs.mkdirSync(targetDir, { recursive: true });
      for (const fileName of PYODIDE_RUNTIME_FILES) {
        const src = path.join(sourceDir, fileName);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, path.join(targetDir, fileName));
        }
      }
    },
  };
}

const SQLJS_VERSION = '1.17.0';
const SQLJS_PUBLIC_PREFIX = `/sql/v${SQLJS_VERSION}/`;
const SQLJS_WASM_FILES = ['sql-wasm-browser.wasm', 'sql-wasm.wasm'] as const;

/**
 * Serves pinned sql.js 1.17.0 WebAssembly binary from node_modules/sql.js/dist during dev
 * and copies ONLY sql-wasm-browser.wasm (~688 KB) into dist/sql/v1.17.0/ on production build
 * so browser SQLite runs 100% same-origin with zero Git binary bloat and zero external CDN dependency.
 */
function koderaSelfHostedSqlJsPlugin(): Plugin {
  const sourceDir = path.resolve(__dirname, 'node_modules/sql.js/dist');
  const allowedSet = new Set<string>(SQLJS_WASM_FILES);

  return {
    name: 'kodera-self-hosted-sqljs',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url?.split('?')[0] ?? '';
        if (!rawUrl.startsWith(SQLJS_PUBLIC_PREFIX)) {
          return next();
        }
        const filename = rawUrl.slice(SQLJS_PUBLIC_PREFIX.length);
        if (!allowedSet.has(filename)) {
          res.statusCode = 404;
          res.end('Not found');
          return;
        }
        const filePath = path.join(sourceDir, filename);
        if (!fs.existsSync(filePath)) {
          return next();
        }
        res.setHeader('Content-Type', 'application/wasm');
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        fs.createReadStream(filePath).pipe(res);
      });
    },
    closeBundle() {
      if (!fs.existsSync(sourceDir)) return;
      const targetDir = path.resolve(__dirname, 'dist', 'sql', `v${SQLJS_VERSION}`);
      fs.mkdirSync(targetDir, { recursive: true });
      const src = path.join(sourceDir, 'sql-wasm-browser.wasm');
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, path.join(targetDir, 'sql-wasm-browser.wasm'));
      }
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    koderaDevApiPlugin(),
    koderaSelfHostedPyodidePlugin(),
    koderaSelfHostedSqlJsPlugin(),
  ],
  optimizeDeps: {
    include: ['sql.js'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared': path.resolve(__dirname, './src/shared'),
      '@server': path.resolve(__dirname, './server'),
    },
  },
  worker: {
    format: 'es',
  },
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code === 'INVALID_ANNOTATION' && warning.id?.includes('node_modules')) {
          return;
        }
        warn(warning);
      },
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-supabase': ['@supabase/supabase-js'],
          'vendor-forms': ['react-hook-form', '@hookform/resolvers', 'zod'],
          'vendor-prism': ['prism-react-renderer'],
          'vendor-editor': [
            '@codemirror/view',
            '@codemirror/state',
            '@codemirror/language',
            '@codemirror/commands',
            '@codemirror/autocomplete',
            '@codemirror/lang-python',
            '@codemirror/lang-sql',
            '@lezer/highlight',
          ],
        },
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
