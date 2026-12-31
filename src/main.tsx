import { StrictMode, useEffect } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { preloadPage } from './App';
import { startHydration } from './lib/hydration';

const root = document.getElementById('root')!;
/** Tells the page's loader (lib/startAfterPaint.ts) that buttons work now, so it can replay an early tap. */
function Ready() {
  useEffect(() => void window.dispatchEvent(new Event('xing:ready')), []);
  return null;
}

const app = (
  <StrictMode>
    <App />
    <Ready />
  </StrictMode>
);

// The page's code first, so the first render has everything the HTML has. A prerendered page is hydrated: React keeps
// its HTML (no flash, no blank frame). The dev server's page holds only the skeleton, which a fresh render replaces.
const start = () => {
  if (root.firstElementChild && !root.querySelector(':scope > [data-skeleton]')) {
    startHydration();
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
};
preloadPage().then(start, start);
