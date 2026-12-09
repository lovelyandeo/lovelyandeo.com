// Cash Comet: works offline. Always tries the network first, so updates show straight away.
// The old /tools/money-plan address loads the same page, so both are treated as the page.
const C='cash-comet-v1',PAGE='/tools/cash-comet',OLD='/tools/money-plan';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll([PAGE,PAGE+'/manifest.webmanifest',PAGE+'/icon-192.png'])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 const same=u.origin===location.origin,p=u.pathname.replace(/\/$/,'');
 const isPage=same&&(p===PAGE||p===OLD||p===PAGE+'/index.html');
 const mine=same&&(isPage||u.pathname.startsWith(PAGE+'/'));
 const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!mine&&!font)return;
 e.respondWith((isPage?fetch(u.origin+p,{cache:'no-cache',credentials:'same-origin',redirect:'manual'}):fetch(e.request)).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(isPage?PAGE:e.request,cp))}return r}).catch(()=>caches.match(isPage?PAGE:e.request)))});
