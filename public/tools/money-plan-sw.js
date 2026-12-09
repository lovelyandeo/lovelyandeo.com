// Money Plan: works offline. Always tries the network first, so updates show straight away.
const C='money-plan-v1',PAGE='/tools/money-plan';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll([PAGE,'/tools/money-plan/manifest.webmanifest','/tools/money-plan/icon-192.png'])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 const mine=u.origin===location.origin&&(u.pathname===PAGE||u.pathname.startsWith(PAGE+'/'));
 const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!mine&&!font)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(u.pathname===PAGE||u.pathname===PAGE+'/'?PAGE:e.request,cp))}return r}).catch(()=>caches.match(u.pathname===PAGE||u.pathname===PAGE+'/'?PAGE:e.request)))});
