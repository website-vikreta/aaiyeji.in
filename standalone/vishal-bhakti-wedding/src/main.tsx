import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// index.html starts a tiny AVIF decode test; the venue layers pick AVIF or WebP from its answer.
const w = window as unknown as { __avif?: Promise<boolean>; __avifOk?: boolean };
(w.__avif ?? Promise.resolve(false)).then((ok) => {
  w.__avifOk = ok;
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
