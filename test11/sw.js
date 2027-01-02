/* 先發檢測：把網頁存在 iPad，考到一半斷網時重新整理也打得開 */
const C='xfb-quiz-1',F=['./','api.js','katex.css','h.woff2','logo.png','room.jpg','KaTeX_Main-Regular.woff2','KaTeX_Math-Italic.woff2','KaTeX_Main-Italic.woff2','KaTeX_Size1-Regular.woff2','KaTeX_Size2-Regular.woff2','KaTeX_Size3-Regular.woff2','KaTeX_Size4-Regular.woff2','KaTeX_AMS-Regular.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('xfb-quiz-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const k=r.mode==='navigate'?'./':r;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(C).then(h=>h.put(k,c))}return x}).catch(()=>caches.match(k,{ignoreSearch:true}).then(x=>x||Response.error())))});
