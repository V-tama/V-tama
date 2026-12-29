// v-tama: keeps a copy for offline play, and shows alerts that came due while the game was closed.
const CACHE='v-tama-2',FILES=['./','manifest.webmanifest','icon-egg-192.png','icon-egg-512.png','icon-egg-maskable-192.png','icon-egg-maskable-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.delete('v-tama-1').then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 // GitHub lets a browser keep its copy of a file for 10 minutes. 'no-cache' asks the site each time whether that copy is still the newest.
 e.respondWith(fetch(r.url,{cache:'no-cache'}).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,b)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||caches.match('./'))))});
const store=(mode,f)=>new Promise((ok,no)=>{const q=indexedDB.open('pocket-kiln',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onerror=()=>no(q.error);
 q.onsuccess=()=>{const d=q.result,t=d.transaction('kv',mode),g=f(t.objectStore('kv'));t.oncomplete=()=>{d.close();ok(g.result)};t.onerror=()=>{d.close();no(t.error)}}});
async function ring(){const a=await store('readonly',s=>s.get('alerts'));if(!a?.on||!a.list?.length)return;const now=Date.now(),due=a.list.filter(x=>x.t<=now);if(!due.length)return;
 a.list=a.list.filter(x=>x.t>now);await store('readwrite',s=>s.put(a,'alerts'));for(const x of new Map(due.map(x=>[x.k,x])).values())await self.registration.showNotification('v-tama',{body:x.m,tag:'v-tama-'+x.k,icon:a.icon||'icon-egg-192.png'})}
self.addEventListener('periodicsync',e=>{if(e.tag==='v-tama-care')e.waitUntil(ring())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():self.clients.openWindow('./')))});
