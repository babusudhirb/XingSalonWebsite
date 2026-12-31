/**
 * The end of a built page: its code, held in a <template>, and the inline script that starts it. That happens once the
 * first screen's pictures have loaded and been painted, or the visitor touches the page, or 2.5 seconds have passed,
 * whichever is first; on a slow connection the code would otherwise share the bandwidth with the main photo. While the
 * build takes its snapshots (?prerender=) it starts at once. Build only (vite.config.ts), which adds the script's hash
 * to the Content-Security-Policy.
 * A button tapped before the app is ready is remembered, and pressed again on 'xing:ready' (main.tsx).
 */
export const startAfterPaint = (code: string) => `<template id="app-code">${code}</template>
    <script>(()=>{const on=['pointerdown','touchstart','keydown','mousemove','wheel'];let done;const go=()=>{if(done)return;done=1;on.forEach(e=>removeEventListener(e,go));for(const tag of document.getElementById('app-code').content.children){const copy=document.createElement(tag.tagName);for(const {name,value} of tag.attributes)copy.setAttribute(name,value);document.head.append(copy)}};if(location.search.includes('prerender='))return go();on.forEach(e=>addEventListener(e,go,{passive:true}));let tapped;const hold=e=>{const button=e.target.closest('#root button');if(button){e.preventDefault();tapped=button}};document.addEventListener('click',hold,true);addEventListener('xing:ready',()=>setTimeout(()=>{document.removeEventListener('click',hold,true);if(tapped?.isConnected)tapped.click()},60),{once:true});const painted=()=>{try{new PerformanceObserver((_,o)=>{o.disconnect();setTimeout(go,50)}).observe({type:'paint',buffered:true})}catch{go()}};if(document.readyState==='complete')painted();else addEventListener('load',painted);setTimeout(go,2500)})()</script>`;
