const L=NailLib,KEY='nailq.v2',FK='nailq.fired',$=id=>document.getElementById(id);
const seed=[['น้องน้ำ','2026-11-25','','','รพ.'],['คุณป๊อปอาย','2026-12-03','','',''],['พี่ฝน','2026-12-24','','','รพ.'],['คุณเจน','2026-11-29','10:00','',''],['ลลิดา อภัยโส','2026-12-21','18:00','',''],['พี่บิ๋ว หัวหาด','','','',''],['K.kung nang','2026-11-30','','',''],['K.หงษ์','2026-11-23','17:00','มือเท้า',''],['ครูพีท','','','',''],['K.Voravee','','','',''],['คุณนุ๊ก','2026-11-22','19:30','มือเท้า','']]
 .map((r,i)=>({id:'s'+i,name:r[0],date:r[1],time:r[2],svc:r[3]||'มือ',place:r[4]||'ที่ร้าน',rem:60,note:'',email:'',ok:r[0]==='ลลิดา อภัยโส'}));
let data=[],fired={},editId=null;
try{const s=localStorage.getItem(KEY);data=s?JSON.parse(s):seed;fired=JSON.parse(localStorage.getItem(FK)||'{}')}catch(e){data=seed}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}};
const saveF=()=>{try{localStorage.setItem(FK,JSON.stringify(fired))}catch(e){}};
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(m){const t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',12000);t.onclick=()=>t.style.display='none'}
const icsHref=list=>'data:text/calendar;charset=utf-8,'+encodeURIComponent(L.icsText(list));
function card(b,past,t0){
  let w='<div class="when nd">ยังไม่<br>ระบุวัน</div>',hot='';
  if(b.date){const d=new Date(b.date+'T00:00'),df=Math.round((d-t0)/864e5);
    w='<div class="when"><small>'+L.DAY[d.getDay()]+'</small><b>'+d.getDate()+'</b><small>'+L.MON[d.getMonth()]+' '+String(d.getFullYear()+543).slice(2)+'</small></div>';
    hot=df===0?'<span class="tag hot">🔥 วันนี้</span>':df===1?'<span class="tag hot">✨ พรุ่งนี้</span>':''}
  const txt=L.shareText(b),sl=L.shareLinks(txt,/^https?:/.test(location.href)?location.href.split('#')[0]:'');
  const a=(h,t,x)=>'<a href="'+esc(h)+'" target="_blank" rel="noopener"'+(x||'')+'>'+t+'</a>';
  const cal=b.date?'<details><summary>📅 ลงปฏิทิน</summary><div class="menu">'+a(L.googleUrl(b),'Google')+a(L.outlookUrl(b),'Outlook')+a(L.yahooUrl(b),'Yahoo')+'<a href="'+esc(icsHref([b]))+'" download="nail-'+b.id+'.ics">🍎 Apple/.ics</a></div></details>':'';
  const mail=L.mailtoUrl(b)?'<a href="'+esc(L.mailtoUrl(b))+'">✉️ ส่งนัดทางเมล</a>':'';
  const sh='<details><summary>📤 แชร์</summary><div class="menu">'+a(sl.line,'LINE')+a(sl.facebook,'Facebook')+a(sl.x,'X')+a(sl.whatsapp,'WhatsApp')+a(sl.telegram,'Telegram')+'<button data-c="'+b.id+'">📋 คัดลอก</button>'+(navigator.share?'<button data-n="'+b.id+'">📱 แชร์ในเครื่อง</button>':'')+'</div></details>';
  return '<div class="item'+(past?' past':'')+'">'+w+'<div><div class="name">'+esc(b.name)+'</div><div class="meta">'+hot+(b.ok?'<span class="tag ok">✅ ยืนยันแล้ว</span>':'')+'<span class="tag">'+(b.svc==='เท้า'?'🦶':'💅')+' '+esc(b.svc)+'</span><span class="tag">'+(b.place==='รพ.'?'🏥':'📍')+' '+esc(b.place)+'</span>'+(b.time?'<br>⏰ '+b.time+' น.':'')+(b.email?'<br>✉️ '+esc(b.email):'')+(b.note?'<br>📝 '+esc(b.note):'')+'</div><div class="acts">'+cal+mail+sh+'<button data-e="'+b.id+'">✏️ แก้ไข</button><button data-d="'+b.id+'">🗑️</button></div></div></div>';
}
function render(f){
  if(!f&&document.querySelector('details[open]'))return; // ไม่ปิดเมนูที่เปิดอยู่ตอนรีเฟรชอัตโนมัติ
  const now=new Date(),t0=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  $('today').textContent='📆 วันนี้ '+L.thaiDate(now);
  const up=[],nd=[],past=[];
  data.forEach(b=>{if(!b.date)nd.push(b);else if(new Date(b.date+'T23:59')<now)past.push(b);else up.push(b)});
  const by=(x,y)=>L.startOf(x)-L.startOf(y);up.sort(by);past.sort((x,y)=>by(y,x));
  let h='';
  if(up.length)h+='<h2>⏳ คิวที่กำลังจะถึง ('+up.length+')</h2>'+up.map(b=>card(b,0,t0)).join('');
  if(nd.length)h+='<h2>❓ ยังไม่ระบุวัน ('+nd.length+')</h2>'+nd.map(b=>card(b,0,t0)).join('');
  if(past.length)h+='<h2>✔️ ผ่านไปแล้ว</h2>'+past.map(b=>card(b,1,t0)).join('');
  $('list').innerHTML=h||'<p class="sub">ยังไม่มีคิว กด “เพิ่มคิว” เพื่อเริ่มบันทึก</p>';
}
function ns(){const ok='Notification' in window;$('ns').textContent=ok?(Notification.permission==='denied'?'ถูกบล็อกในเบราว์เซอร์':''):'เบราว์เซอร์ไม่รองรับ';if(ok&&Notification.permission==='granted')$('bn').style.display='none'}
$('bn').onclick=async()=>{try{await Notification.requestPermission()}catch(e){}ns()};
$('ex').onclick=()=>{const a=document.createElement('a');a.href=icsHref(data);a.download='nail-bookings.ics';a.click();toast('📥 ดาวน์โหลดไฟล์ .ics แล้ว (ถ้าไม่ขึ้น ให้เปิดแอปนี้ในเบราว์เซอร์โดยตรง)')};
function tick(){
  const now=Date.now();
  data.forEach(b=>{const s=L.startOf(b);if(!s)return;
    const due=s.getTime()-(b.rem||0)*6e4,k=b.id+'|'+b.date+'|'+b.time+'|'+b.rem;
    if(now>=due&&now<s.getTime()+36e5&&!fired[k]){fired[k]=1;saveF();
      const m='💅 '+b.name+' '+(b.time?'เวลา '+b.time+' น.':'วันนี้')+' ('+b.svc+', '+b.place+')';toast(m);
      try{if('Notification' in window&&Notification.permission==='granted')new Notification('ถึงคิวทำเล็บ',{body:m})}catch(e){}}});
  render();
}
function openSheet(id){editId=id;const b=data.find(x=>x.id===id)||{name:'',email:'',date:'',time:'',svc:'มือ',place:'ที่ร้าน',rem:60,note:'',ok:false};
  $('st').textContent=id?'✏️ แก้ไขคิว':'➕ เพิ่มคิว';
  ['name','email','date','time','svc','place','rem','note'].forEach(k=>$('f_'+k).value=b[k]);$('f_ok').checked=b.ok;
  $('sheet').classList.add('on');$('f_name').focus()}
const closeSheet=()=>$('sheet').classList.remove('on');
$('add').onclick=()=>openSheet(null);$('cancel').onclick=closeSheet;$('sheet').onclick=e=>{if(e.target.id==='sheet')closeSheet()};
$('save').onclick=()=>{
  const name=$('f_name').value.trim(),email=$('f_email').value.trim();
  if(!name){$('f_name').focus();return}
  if(email&&!L.validEmail(email)){$('f_email').focus();toast('อีเมลไม่ถูกต้อง');return}
  const o={name,email,date:$('f_date').value,time:$('f_time').value,svc:$('f_svc').value,place:$('f_place').value,rem:+$('f_rem').value,note:$('f_note').value.trim(),ok:$('f_ok').checked};
  if(editId)Object.assign(data.find(x=>x.id===editId),o);else{o.id='b'+Date.now();data.push(o)}
  save();closeSheet();render(1);
};
$('list').onclick=async e=>{const d=e.target.dataset,b=data.find(x=>x.id===(d.e||d.d||d.c||d.n));
  if(d.e)openSheet(d.e);
  if(d.d&&confirm('ลบคิวนี้?')){data=data.filter(x=>x.id!==d.d);save();render(1)}
  if(d.c){const t=L.shareText(b);try{await navigator.clipboard.writeText(t);toast('📋 คัดลอกข้อความแล้ว')}catch(x){toast(t)}}
  if(d.n){try{await navigator.share({title:'นัดทำเล็บ',text:L.shareText(b)})}catch(x){}}};
ns();tick();setInterval(tick,30000);
