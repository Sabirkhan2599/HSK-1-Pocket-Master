import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
// Fonts are bundled with the app (no Google Fonts), so they also load in mainland China.
// Chinese characters use the device's own Chinese font (PingFang, Microsoft YaHei, Noto Sans CJK),
// which every phone and computer already has, so nothing extra is downloaded.
// Fonts are bundled with the app (no Google Fonts), so they load in China too.
// Manrope for reading, Outfit for headings and numbers.
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/outfit/wght.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

