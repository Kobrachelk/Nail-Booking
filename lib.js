(function(root){
const DAY=['อา.','จ.','อ.','พ.','พฤ.','ศ.','ส.'];
const MON=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const p=n=>String(n).padStart(2,'0');
const startOf=b=>b.date?new Date(b.date+'T'+(b.time||'09:00')):null;
const fD=d=>d.getFullYear()+p(d.getMonth()+1)+p(d.getDate());
const fDT=d=>fD(d)+'T'+p(d.getHours())+p(d.getMinutes())+'00';
const iso=d=>d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'T'+p(d.getHours())+':'+p(d.getMinutes())+':00';
const qs=o=>Object.keys(o).map(k=>encodeURIComponent(k)+'='+encodeURIComponent(o[k])).join('&'); // ไม่ใช้ URLSearchParams เพราะ Apps Script ไม่มี
const title=b=>'ทำเล็บ: '+b.name+' ('+b.svc+')';
const details=b=>[b.place,b.note].filter(Boolean).join(' • ');
const thaiDate=d=>DAY[d.getDay()]+' '+d.getDate()+' '+MON[d.getMonth()]+' '+(d.getFullYear()+543);
const validEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(e||'').trim());
function range(b,mins){
  if(b.time){const s=startOf(b),e=new Date(s.getTime()+(mins||90)*6e4);return{allDay:false,s:fDT(s),e:fDT(e),si:iso(s),ei:iso(e)}}
  const s=new Date(b.date+'T00:00'),e=new Date(s.getTime()+864e5);return{allDay:true,s:fD(s),e:fD(e),si:iso(s),ei:iso(e)};
}
function googleUrl(b){const r=range(b);return 'https://calendar.google.com/calendar/render?'+qs({action:'TEMPLATE',text:title(b),dates:r.s+'/'+r.e,details:details(b)})}
function outlookUrl(b){const r=range(b);const q={path:'/calendar/action/compose',rru:'addevent',subject:title(b),startdt:r.si,enddt:r.ei,body:details(b)};if(r.allDay)q.allday='true';return 'https://outlook.live.com/calendar/0/deeplink/compose?'+qs(q)}
function yahooUrl(b){const r=range(b);const q={v:'60',title:title(b),st:r.s,desc:details(b)};if(r.allDay)q.dur='allday';else q.et=r.e;return 'https://calendar.yahoo.com/?'+qs(q)}
const esc=s=>String(s||'').replace(/[\\;,]/g,'\\$&').replace(/\r?\n/g,'\\n');
function icsText(list){
  const stamp=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//NailBooking//TH','CALSCALE:GREGORIAN'];
  list.filter(b=>b.date).forEach(b=>{
    const r=range(b);
    L.push('BEGIN:VEVENT','UID:'+b.id+'@nailbooking','DTSTAMP:'+stamp);
    L.push(r.allDay?'DTSTART;VALUE=DATE:'+r.s:'DTSTART:'+r.s, r.allDay?'DTEND;VALUE=DATE:'+r.e:'DTEND:'+r.e);
    L.push('SUMMARY:'+esc(title(b)),'DESCRIPTION:'+esc(details(b)));
    if(validEmail(b.email))L.push('ATTENDEE;RSVP=FALSE:mailto:'+b.email.trim());
    L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+esc(title(b)),'TRIGGER:'+(b.rem>0?'-PT'+b.rem+'M':'PT0M'),'END:VALARM','END:VEVENT');
  });
  L.push('END:VCALENDAR');return L.join('\r\n');
}
function shareText(b){return ['💅 นัดทำเล็บ: '+b.name,'📅 '+(b.date?thaiDate(new Date(b.date+'T00:00')):'ยังไม่ระบุวัน'),b.time?'⏰ เวลา '+b.time+' น.':'','💆 '+b.svc+' • 📍 '+b.place,b.note?'📝 '+b.note:''].filter(Boolean).join('\n')}
function shareLinks(t,u){const T=encodeURIComponent(t+(u?'\n'+u:'')),U=encodeURIComponent(u||''),X=encodeURIComponent(t);return{
  line:'https://line.me/R/msg/text/?'+T,whatsapp:'https://wa.me/?text='+T,
  facebook:'https://www.facebook.com/sharer/sharer.php?u='+U+'&quote='+X,
  x:'https://twitter.com/intent/tweet?text='+X+(u?'&url='+U:''),telegram:'https://t.me/share/url?url='+U+'&text='+X}}
function mailtoUrl(b){if(!validEmail(b.email))return '';return 'mailto:'+b.email.trim()+'?subject='+encodeURIComponent('นัดทำเล็บ '+(b.date?thaiDate(new Date(b.date+'T00:00')):''))+'&body='+encodeURIComponent(shareText(b)+(b.date?'\n\nบันทึกลง Google Calendar:\n'+googleUrl(b):''))}
const api={title,details,DAY,MON,startOf,range,googleUrl,outlookUrl,yahooUrl,icsText,shareText,shareLinks,mailtoUrl,thaiDate,validEmail};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.NailLib=api;
})(typeof window!=='undefined'?window:globalThis);
