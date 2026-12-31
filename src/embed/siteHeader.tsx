// The site's own header, for the salon offer pages (content/offer-pages/*.html, served at /hair-colour-offers and the
// rest). Built as /embed/site-header.js and mounted into <div data-site-header> on each of them, inside a shadow
// root: the site's CSS styles the header and its menus, drawer and booking form, while the page's own CSS and the
// site's cannot reach each other. The same components as every other page, so the header never drifts.
import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import css from '../index.css?inline';
import { BranchPicker } from '../components/BranchPicker';
import { Header } from '../components/Header';
import { Providers } from '../components/Providers';
import { trackContactClicks } from '../lib/analytics';

function SiteHeader() {
  useEffect(() => trackContactClicks(), []);
  return (
    <Providers>
      <Header utilityBar={false} />
      <BranchPicker />
    </Providers>
  );
}

const host = document.querySelector<HTMLElement>('[data-site-header]');
if (host && !host.shadowRoot) {
  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  // :root and html/body rules can't match inside a shadow root; the variables and base text style go on the host.
  style.textContent = `${css.replaceAll(':root', ':host')}
:host{display:block;position:relative;z-index:1000;font-family:Poppins,'Poppins Fallback',system-ui,sans-serif;font-weight:400;color:#27151C;line-height:1.5;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}`;
  const mount = document.createElement('div');
  shadow.append(style, mount);
  createRoot(mount).render(
    <StrictMode>
      <SiteHeader />
    </StrictMode>,
  );
}
