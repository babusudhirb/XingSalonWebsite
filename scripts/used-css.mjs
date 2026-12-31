// The part of the stylesheet a page needs to look finished before any code runs: written into its HTML by
// scripts/prerender.mjs. The whole stylesheet follows with the app, for menus, open panels and the rest.
import postcss from 'postcss';

const unescape = (name) => name.replace(/\\([0-9a-f]{1,6}\s?|.)/gi, (_, code) => (/^[0-9a-f]/i.test(code) && code.trim().length > 1 ? String.fromCodePoint(parseInt(code, 16)) : code));

/** The classes an element must have, or be inside of, for a selector to match. Lists such as :is(.a, .b) are not counted. */
const classesIn = (selector) => {
  let plain = selector;
  for (let before; before !== plain; ) {
    before = plain;
    plain = plain.replace(/:(?:not|is|where|has)\((?:\\.|[^()\\])*\)/g, '');
  }
  return [...plain.matchAll(/\.((?:\\[0-9a-f]{1,6}\s?|\\.|[\w-]|[^\x00-\x7f])+)/gi)].map((match) => unescape(match[1]));
};

/** Styles for a pointer or key press: the visitor's first one starts the code, and the whole stylesheet with it. */
const onUse = (selector) => /:(?:hover|active|focus|focus-visible|focus-within)\b/.test(selector.replace(/\\./g, ''));

export function usedCss(css) {
  const sheet = postcss.parse(css);
  const wanted = new Map();
  sheet.walkRules((rule) => {
    if (rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
    wanted.set(rule.toString(), rule.selectors.map((selector) => [selector, classesIn(selector)]));
  });

  return (html) => {
    const classes = new Set([...html.matchAll(/\sclass="([^"]*)"/g)].flatMap((match) => match[1].replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&quot;/g, '"').split(/\s+/)));
    const page = sheet.clone();
    page.walkRules((rule) => {
      const selectors = wanted.get(rule.toString());
      if (!selectors) return;
      const kept = selectors.filter(([selector, names]) => !onUse(selector) && names.every((name) => classes.has(name))).map(([selector]) => selector);
      if (!kept.length) rule.remove();
      else if (kept.length < selectors.length) rule.selectors = kept;
    });
    // Conditions left empty, then animations nothing on the page plays.
    for (let removed = true; removed; ) {
      removed = false;
      page.walkAtRules((rule) => {
        if (rule.nodes && !rule.nodes.length) {
          rule.remove();
          removed = true;
        }
      });
    }
    const rest = page.toString();
    page.walkAtRules(/keyframes$/, (rule) => {
      if (rest.split(rule.params).length <= 2) rule.remove();
    });
    return page.toString();
  };
}
