import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { ErrorBoundary } from '@/components/ui';
import { SettingsProvider } from '@/app/SettingsContext';
import { AuthProvider } from '@/app/AuthContext';
import '@/styles/index.css';

// Load Google Fonts non-blockingly after initial document load so slow/offline
// external font CDNs never delay First Paint or window.onload.
const GOOGLE_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';

function attachWebFonts() {
  if (document.getElementById('kodera-google-fonts')) return;
  const link = document.createElement('link');
  link.id = 'kodera-google-fonts';
  link.rel = 'stylesheet';
  link.href = GOOGLE_FONTS_HREF;
  document.head.appendChild(link);
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'complete') {
    setTimeout(attachWebFonts, 0);
  } else {
    window.addEventListener('load', () => setTimeout(attachWebFonts, 0), { once: true });
  }
}

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('Root element #root not found');
}

createRoot(rootEl).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <SettingsProvider>
          <AuthProvider>
            <App />
          </AuthProvider>
        </SettingsProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
);
