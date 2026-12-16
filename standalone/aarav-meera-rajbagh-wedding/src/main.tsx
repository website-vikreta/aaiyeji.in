import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

if ('serviceWorker' in navigator) {
  const baseUrl = import.meta.env.BASE_URL;
  // The invite is also served without a trailing slash, which sits outside the
  // worker's scope. Register only on URLs the worker can actually control.
  if (window.location.pathname.startsWith(baseUrl)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(`${baseUrl}sw.js`, { scope: baseUrl }).catch(() => {
        // Offline support is best-effort; the invitation still works without it.
      });
    });
  }
}
