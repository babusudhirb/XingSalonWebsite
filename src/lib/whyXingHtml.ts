// The Why Xing section as plain HTML with just the CSS it needs, for the campaign pages (content/offer-pages/), which
// load none of the site's own stylesheet. Same component, same data. Build and dev server only (vite.config.ts).
import postcss from 'postcss';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import tailwindcss from 'tailwindcss';
import tailwindConfig from '../../tailwind.config';
import { WhyXing } from '../components/WhyXing';

// The type sizes the utilities read (src/index.css, :root), and a reset of the pages' own heading and list styles.
const BASE = `
.why-xing{--text-sm:1rem;--text-h2:clamp(1.625rem,7vw,2.125rem);--gutter:1rem;--section:3rem;font-family:Poppins,'Poppins Fallback',system-ui,sans-serif;font-weight:400}
@media (min-width:390px){.why-xing{--gutter:1.25rem}}
@media (min-width:768px){.why-xing{--text-sm:.875rem;--text-h2:clamp(1.75rem,2.7vw,2.375rem);--gutter:2rem;--section:4rem}}
@media (min-width:1024px){.why-xing{--section:5rem}}
.why-xing *,.why-xing ::before{box-sizing:border-box;border-width:0;border-style:solid;letter-spacing:normal}
.why-xing h2,.why-xing h3,.why-xing p,.why-xing ul,.why-xing li{margin:0;padding:0;background:none}
@font-face{font-family:'Poppins 700';font-weight:700;font-display:swap;src:url('/fonts/poppins-700.woff2') format('woff2')}
.why-xing .heavy{font-family:'Poppins 700',Poppins,'Poppins Fallback',system-ui,sans-serif;font-weight:700}
@tailwind utilities;`;

let made: Promise<string> | undefined;

export function whyXingHtml() {
  made ??= (async () => {
    const html = renderToStaticMarkup(createElement(WhyXing));
    const { css } = await postcss([
      tailwindcss({ ...tailwindConfig, content: [{ raw: html, extension: 'html' }], corePlugins: { preflight: false }, important: '.why-xing' }),
    ]).process(BASE, { from: undefined });
    return `<style>${css.replace(/\s*\n\s*/g, '')}</style><div class="why-xing">${html}</div>`;
  })();
  return made;
}
