import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
// Fonts are bundled with the app (no Google Fonts), so they load in China too.
// Manrope for reading, Outfit for headings and numbers.
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/outfit/wght.css';
import './index.css';
import { initInstallCapture } from './utils/install';
import { startUpdateChecks } from './utils/updates';

// Catch the browser's install offer before React starts, so it isn't missed.
initInstallCapture();
startUpdateChecks();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

