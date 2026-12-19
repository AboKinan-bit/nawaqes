// نواقص الصيدلية: تشغيل بدون نت
const CACHE='nwq-v3';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',
 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js',
 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>fetch(u,u.startsWith('http')?{mode:'no-cors'}:{cache:'reload'}).then(res=>c.put(u,res)).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nwq-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // البيانات وتسجيل الدخول دايماً من النت (Firebase بيتعامل معها لحالو)
 if(/googleapis\.com$|firebaseapp\.com$|securetoken|identitytoolkit/.test(u.hostname))return;
 // صفحة البرنامج: من النت أول (لتوصل التحديثات)، وإذا ما في نت من المحفوظ
 if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html'))){
  e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('./index.html',c));return res}).catch(()=>caches.match('./index.html')));return}
 // مكتبة Firebase والخطوط والأيقونات: من المحفوظ أول
 if(u.hostname==='www.gstatic.com'||u.hostname==='fonts.gstatic.com'||u.hostname==='fonts.googleapis.com'||u.origin===location.origin){
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res})))}
});
