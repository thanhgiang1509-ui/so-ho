// Ảnh gửi nhóm: chỉ có tên, lịch, tình trạng đóng và quỹ. Không có số điện thoại hay ghi chú.
window.HoPic=(()=>{
const F='"Be Vietnam Pro",-apple-system,sans-serif',W=1080,P=56;
const fit=(c,t,w)=>{if(c.measureText(t).width<=w)return t;while(t&&c.measureText(t+'…').width>w)t=t.slice(0,-1);return t+'…'};
const make=async(h,draw)=>{await Promise.all([400,600,700].map(w=>document.fonts.load(`${w} 30px "Be Vietnam Pro"`,'Sổ họ ữ').catch(()=>{})));
 const v=document.createElement('canvas');v.width=W;v.height=h;const c=v.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,W,h);
 const t=(s,x,y,z,w=400,col='#10282b',al='left',max=W-2*P)=>{let q=z;do c.font=`${w} ${q}px ${F}`;while(c.measureText(s).width>max&&--q>z*.68);c.fillStyle=col;c.textAlign=al;c.fillText(fit(c,s,max),x,y)};
 draw(c,t);return new Promise((ok,no)=>v.toBlob(b=>b?ok(b):no(new Error('Không tạo được ảnh')),'image/png'))};
const head=(c,t,h,a,b)=>{c.fillStyle='#0e5a61';c.fillRect(0,0,W,h);t(a,P,84,34,600,'#a8e0dc');t(b,P,150,58,700,'#fff')};
return{
 // o:{day,title,range,winners,share,due,people:[{name,state,win}],paid,fund,at}
 month(o){const rows=Math.ceil(o.people.length/2),top=400,h=top+110+rows*74+150;return make(h,(c,t)=>{
  head(c,t,top,o.day,o.title);t(`Đóng ${o.range}, mỗi người ${o.due}`,P,202,32,400,'#a8e0dc');
  t(`Lấy họ, mỗi người nhận ${o.share}`,P,280,32,400,'#a8e0dc');t(o.winners||'Chưa bốc thăm',P,340,46,700,'#ff9a6b');
  t(`Đã đóng ${o.paid}/${o.payers} người`,P,top+72,40,700);
  o.people.forEach((p,i)=>{const x=P+Math.floor(i/rows)*(W/2-20),y=top+140+(i%rows)*74,ok=p.state==='du';
   c.beginPath();c.arc(x+22,y-12,22,0,7);c.fillStyle=ok?'#0e5a61':p.state==='nhan'?'#ff9a6b':'#fff';c.fill();c.lineWidth=4;c.strokeStyle=ok?'#0e5a61':p.state==='nhan'?'#ff9a6b':p.state==='thieu'?'#c23a13':'#9db0b2';c.stroke();
   if(ok){c.beginPath();c.moveTo(x+12,y-12);c.lineTo(x+19,y-4);c.lineTo(x+33,y-21);c.strokeStyle='#fff';c.lineWidth=5;c.lineCap=c.lineJoin='round';c.stroke()}
   t(`${i+1}. ${p.name}${p.state==='thieu'?' (thiếu)':''}`,x+60,y,31,ok?600:400,ok?'#10282b':'#54696c','left',W/2-P-70)});
  t(`Quỹ còn ${o.fund}`,P,h-54,34,700);t(`Cập nhật ${o.at}`,W-P,h-54,28,400,'#54696c','right',420)})},
 // o:{day,title,wait,rows:[[tên,số,dấu]],close,at}
 fund(o){const top=200,H=88,y0=top+30+o.rows.length*H,h=y0+190+(o.wait?64:0)+80;return make(h,(c,t)=>{head(c,t,top,o.day,o.title);
  o.rows.forEach(([a,v,s],i)=>{const y=top+30+i*H;if(i%2){c.fillStyle='#e8f2f2';c.fillRect(0,y,W,H)}
   t(a,P,y+56,33,400,'#10282b','left',640);t(v,W-P,y+56,36,600,s>0?'#0e5a61':s<0?'#c23a13':'#10282b','right',310)});
  c.fillStyle='#0a464c';c.fillRect(0,y0+20,W,140);t('Quỹ còn',P,y0+106,38,600,'#a8e0dc');t(o.close,W-P,y0+110,58,700,'#fff','right',680);
  if(o.wait)t('Mới là tạm tính: '+o.wait,P,y0+214,29,600,'#c23a13');t(`Cập nhật ${o.at}`,P,h-36,28,400,'#54696c')})},
 // o:{day,rows:[{month,names,done}],at}
 plan(o){const top=200,h=top+40+o.rows.length*92+90;return make(h,(c,t)=>{head(c,t,top,o.day,'Lịch lấy họ');
  o.rows.forEach((r,i)=>{const y=top+30+i*92;if(i%2){c.fillStyle='#e8f2f2';c.fillRect(0,y,W,92)}
   t(r.month,P,y+58,32,600,'#0e5a61','left',240);t(r.names,P+250,y+58,34,600,r.done?'#54696c':'#10282b','left',W-2*P-250-(r.done?130:0));if(r.done)t('Đã lấy',W-P,y+58,28,400,'#54696c','right',120)});
  t(`Cập nhật ${o.at}`,P,h-36,28,400,'#54696c')})}
}})();
