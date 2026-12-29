// 인터넷이 되면 최신 화면을, 안 되거나 3초 넘게 걸리면 저장해 둔 화면을 보여 준다.
// 여행 기록은 여기 저장하지 않는다 (기록은 index.html이 따로 보관).
const CACHE='wallet-v1';
const SHELL=['./','config.js','firebase.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('wallet-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  // 새 화면이 있는지 묻는 요청은 저장본으로 대답하지 않는다
  if(q.cache==='no-store'||q.method!=='GET'||(u.origin!==location.origin&&u.hostname!=='cdn.jsdelivr.net'))return;
  const key=q.mode==='navigate'?'./':q;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    // 브라우저가 잠깐 외워 둔 옛 파일 말고, 바뀌었는지 서버에 꼭 물어본다
    const net=(u.origin===location.origin?fetch(q.url,{cache:'no-cache'}):fetch(q)).then(r=>{if(r.ok)e.waitUntil(c.put(key,r.clone()));return r});
    net.catch(()=>{});
    const old=await c.match(key);
    if(!old)return net;
    return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(r,3000,old))]);
  })());
});
