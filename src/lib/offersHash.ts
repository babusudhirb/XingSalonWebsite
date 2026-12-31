import { offerCategories } from '../data/offerCategories';

const hashes = Object.fromEntries(offerCategories.flatMap(({ id, oldHash }) => [[id, id], ...(oldHash ? [[oldHash, id]] : [])]));

/**
 * In the head of the built /offers page: opened on a category's #hash, only that category is painted, so nothing jumps
 * when the page's code takes over (OffersPage.tsx, `byAddress`). Build only (vite.config.ts), which adds the script's
 * hash to the Content-Security-Policy.
 */
export const offersHashScript = `<script>(()=>{const id=${JSON.stringify(hashes)}[location.hash.slice(1)];if(!id)return;const css=document.createElement('style');css.textContent='.offer-groups[data-by-address]>section:not(#'+id+'){display:none}';document.head.append(css)})()</script>`;
