const C='flash-3',F=['./','ruffle.js','ruffle_web_bg.QDRSAAAZ.wasm','icon180.png','manifest.webmanifest'];
addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);
 for(const f of F){const old=/ruffle/.test(f)&&await caches.match(f);if(old)await c.put(f,old);else await c.add(new Request(f,{cache:'reload'}))}skipWaiting()})()));
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('flash-')&&k!==C)await caches.delete(k);await clients.claim()})()));
/* The page itself: newest when online, saved copy when offline. Everything else: saved copy first. */
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C);
  if(r.mode==='navigate'){try{const n=await fetch(r,{cache:'no-cache',signal:AbortSignal.timeout(4000)});if(n.ok){c.put('./',n.clone());return n}}catch{}return await c.match('./')||fetch(r)}
  return await c.match(r,{ignoreSearch:true})||fetch(r)})())});
