// Xác nhận chủ máy bằng Face ID (WebAuthn) trước khi ghi tiền. Chỉ là bước xác nhận trên máy, không mã hóa sổ.
window.HoLock=(()=>{
const g=k=>{try{return localStorage.getItem(k)}catch{return null}},s=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),un=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const DAY=864e5;
const api={
 can:null,// null: chưa biết, true/false: máy có Face ID hay không
 offAt:()=>+g('ho-lock-off-at')||0,
 state(){const t=api.offAt();if(t&&Date.now()>=t){s('ho-lock','off');s('ho-lock-off-at',null)}const v=g('ho-lock');return v==='off'?'off':v?'on':'new'},
 off(){s('ho-lock','off');s('ho-lock-off-at',null)},
 offLater(){s('ho-lock-off-at',Date.now()+DAY)},keep(){s('ho-lock-off-at',null)},
 async run(f){window.HoBusy=(window.HoBusy||0)+1;try{return await f()}finally{window.HoBusy--}},
 // Tạo khóa: iPhone hỏi Face ID ngay lúc này. Dùng lại cùng một user.id để không sinh nhiều khóa
 create:()=>api.run(async()=>{let u=g('ho-lock-user');if(!u){u=b64(rnd(16));s('ho-lock-user',u)}
  const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Sổ họ'},user:{id:un(u),name:'Sổ họ',displayName:'Sổ họ'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},attestation:'none',timeout:60000}});
  if(!c)throw Error('Không tạo được khóa');s('ho-lock',b64(c.rawId));s('ho-lock-off-at',null)}),
 verify:()=>api.run(async()=>{const c=await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:'public-key',id:un(g('ho-lock')),transports:['internal']}],userVerification:'required',timeout:60000}});
  if(!c||!(new Uint8Array(c.response.authenticatorData)[32]&4))throw Error('Chưa xác nhận chủ máy');s('ho-lock-off-at',null)})
};
(window.PublicKeyCredential?PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable():Promise.resolve(false)).then(v=>api.can=!!v,()=>api.can=false);
return api})();
