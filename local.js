// Bản không cần mạng: thay kho dữ liệu của Claude bằng IndexedDB ngay trên máy.
(()=>{
const store=new Map(),subs=new Set();let idb=null,loaded=null;
const tx=async(mode,fn,again)=>{try{
  if(!idb)idb=await new Promise((ok,no)=>{const r=indexedDB.open('so-ho',1);r.onupgradeneeded=()=>r.result.createObjectStore('docs');r.onsuccess=()=>{r.result.onclose=()=>idb=null;ok(r.result)};r.onerror=()=>no(r.error)});
  return await new Promise((ok,no)=>{const t=idb.transaction('docs',mode),r=fn(t.objectStore('docs'));t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>no(t.error||new Error('Không ghi được'))})
 }catch(e){idb=null;if(!again)return tx(mode,fn,true);throw e}};// iPhone có thể ngắt kho khi app nằm nền: mở lại một lần
const load=async()=>{const d=await tx('readonly',s=>{const o={};s.openCursor().onsuccess=e=>{const c=e.target.result;if(c){o[c.key]=c.value;c.continue()}};return{result:o}});store.clear();for(const k in d)store.set(k,d[k])};
const ready=()=>loaded||(loaded=load().catch(e=>{loaded=null;throw e}));
const copy=v=>JSON.parse(JSON.stringify(v)),merge=(a,b)=>{const o={...a};for(const k in b){const v=b[k];o[k]=v&&typeof v==='object'&&!Array.isArray(v)?merge(o[k]&&typeof o[k]==='object'?o[k]:{},v):v}return o};
const snap=p=>({id:p.split('/').pop(),exists:store.has(p),data:()=>store.has(p)?copy(store.get(p)):undefined,metadata:{fromCache:false}});
const list=c=>{const n=c.split('/').length+1,docs=[...store.keys()].filter(k=>k.startsWith(c+'/')&&k.split('/').length===n).sort().map(snap);return{docs,size:docs.length,empty:!docs.length,metadata:{fromCache:false}}};
const fire=c=>subs.forEach(s=>{if(!c||s.c===c)s.f(list(s.c))});
const mark=()=>{try{const n=+localStorage.getItem('ho-changes')||0;localStorage.setItem('ho-changes',n+1)}catch{}};
let busy=0;const put=async(p,v)=>{busy++;try{await put1(p,v)}finally{busy--}},put1=async(p,v)=>{await ready();await tx('readwrite',s=>v===undefined?s.delete(p):s.put(v,p));v===undefined?store.delete(p):store.set(p,v);mark();fire(p.split('/').slice(0,-1).join('/'))};
let n=0;const id=()=>Date.now().toString(36)+(n++).toString(36)+Math.random().toString(36).slice(2,8);
const doc=p=>({id:p.split('/').pop(),path:p,get:async()=>{await ready();return snap(p)},set:v=>put(p,copy(v)),delete:()=>put(p),
 update:async v=>{await ready();if(!store.has(p))throw{code:'invalid_argument'};return put(p,merge(store.get(p),copy(v)))},collection:c=>col(p+'/'+c)});
const col=c=>({path:c,doc:i=>doc(c+'/'+(i||id())),add:async v=>{const r=doc(c+'/'+id());await r.set(v);return r},
 onSnapshot:(f,bad)=>{const s={c,f};subs.add(s);ready().then(()=>subs.has(s)&&f(list(c)),e=>bad?.(e));return()=>subs.delete(s)}});
window.claude={use:async x=>x==='db'?{doc,collection:col}:null};
const ok=d=>d&&d.app==='so-ho'&&d.docs&&typeof d.docs==='object'&&Object.entries(d.docs).every(([k,v])=>/^day\/[\w-]+(\/(nguoi|ky|chi)\/[\w-]+)?$/.test(k)&&v&&typeof v==='object'&&!Array.isArray(v))&&Object.keys(d.docs).some(k=>k.split('/').length===2);
window.LocalBook={
 async dump(){await ready();return JSON.stringify({app:'so-ho',v:1,at:new Date().toISOString(),docs:Object.fromEntries(store)},null,1)},
 parse(t){let d;try{d=JSON.parse(String(t).replace(/^\uFEFF/,''))}catch{}return ok(d)?d:null},
 // Thay toàn bộ sổ trong một lần ghi: lỗi giữa chừng thì sổ cũ còn nguyên
 async restore(d){await ready();await tx('readwrite',s=>{s.clear();for(const k in d.docs)s.put(d.docs[k],k)});store.clear();for(const k in d.docs)store.set(k,copy(d.docs[k]));fire()},
 async reload(){if(loaded){await load();fire()}}
};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)window.LocalBook.reload().catch(()=>{})});
navigator.storage?.persist?.().catch(()=>{});
// Bản mới tải xong thì tự mở lại trang, trừ khi đang ghi hoặc đang mở bảng nhập
let reg=null;const sw=navigator.serviceWorker;
if(sw){let had=!!sw.controller;
 const swap=()=>{const s=document.getElementById('shade');busy||window.HoBusy||s&&!s.hidden?setTimeout(swap,1500):location.reload()};
 sw.addEventListener('controllerchange',()=>{if(had)swap();had=true});
 addEventListener('load',()=>sw.register('sw.js',{updateViaCache:'none'}).then(r=>{reg=r},e=>console.error(e)));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg?.update().catch(()=>{})})}
// Trả về 'moi' (đang tải bản mới), 'du' (đã mới nhất) hoặc 'loi'
window.LocalBook.update=async()=>{try{if(!reg)return'loi';await reg.update();return reg.installing||reg.waiting?'moi':'du'}catch{return'loi'}};
})();
