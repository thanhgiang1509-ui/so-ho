// Mỗi file được đối chiếu mã băm trước khi dùng, để không lẫn bản cũ và bản mới
const V='so-ho-78453bb999',F={
 "be-vietnam-pro-latin-400-normal.woff2": "cefd95a324be2eaf3e23aff008a33cb029872f266d785204fd2f2eaac2abb0d3",
 "be-vietnam-pro-latin-600-normal.woff2": "136998431df364d059b40ec4ed821fd193437096011f88c8676b5a27274a34ed",
 "be-vietnam-pro-latin-700-normal.woff2": "6ed20761ae0472f8f1ce186f64739c41787db04c881d5ba0530027dc4eddf4b6",
 "be-vietnam-pro-vietnamese-400-normal.woff2": "a1a7de622e4266ff7d5fdef40712c3aa9fa0a7b1213219b4b172b41c62e9fd5a",
 "be-vietnam-pro-vietnamese-600-normal.woff2": "86dbbb4b20a5ae31c479f1aff09532034340c87239ac2bb183b152c697755227",
 "be-vietnam-pro-vietnamese-700-normal.woff2": "390d020c9aa37584d7b389dde664d6d8e202013d0d5b13ba6d2297d6f1865f6b",
 "icon-180.png": "55e7f84b81e25d7579fde73b2414b987994a12b76593c65ca61e712ac132c641",
 "icon-192.png": "def54e916c4d5a8239f1ccba3e5caf1392452544634143ce4f330aaaa77bc312",
 "icon-512.png": "eb52821da0e465b28af1b82a94a7328554568533d4010b7fb9e0c04a2872b4d8",
 "index.html": "a355efc17a4c99bc7ca9919b7c6ff0f441a6e3617bc01980081b17563ee4db22",
 "local.js": "ff1e7c2ad77dbc571cb0bb085e9c01d0200fab7b88580512a2a6e020d8dcb401",
 "lock.js": "ede709e4628472dea770ff66bda06fc7d0b8ad4e7bb5da0c3d7f002dada09986",
 "manifest.json": "d981853551217e6103bb47acfc917ab1f011d70c7f57ec0b32b76ec911919b95",
 "pic.js": "4883d2147dcce3e0a3e3aa86340455e6fbb55b7fa9a18c92751ea1a89a8998cd"
};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const got=await Promise.all(Object.entries(F).map(async([f,h])=>{const r=await fetch(f+'?v='+h.slice(0,10),{cache:'reload'});if(!r.ok)throw Error(f);
  const b=await r.arrayBuffer();if(hex(await crypto.subtle.digest('SHA-256',b))!==h)throw Error('Chưa khớp bản mới: '+f);return[f,b,r.headers.get('content-type')]}));
 const c=await caches.open(V);for(const[f,b,t]of got){await c.put(f,new Response(b,{headers:{'content-type':t}}));if(f==='index.html')await c.put('./',new Response(b,{headers:{'content-type':t}}))}
 await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('so-ho-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('./'))||fetch(e.request)))});
