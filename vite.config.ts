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

export default defineConfig({
  plugins: [react(), tailwindcss(), koderaDevApiPlugin()],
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
        },
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
