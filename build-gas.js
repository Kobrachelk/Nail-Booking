// สร้างไฟล์พร้อมวางใน Apps Script: node build-gas.js -> gas/dist/
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/'+f,'utf8'),o=__dirname+'/gas/dist/';
fs.mkdirSync(o,{recursive:true});const w=(f,t)=>fs.writeFileSync(o+f,t);
w('Code.gs',r('gas/Code.gs'));w('Index.html',r('gas/Index.html'));w('appsscript.json',r('gas/appsscript.json'));
w('Lib.gs',r('lib.js'));                                   // ฝั่งเซิร์ฟเวอร์
w('Lib.html','<script>\n'+r('lib.js')+'\n</script>\n');    // ฝั่งเบราว์เซอร์ (โค้ดเดียวกัน)
w('Style.html','<style>\n'+r('style.css')+'\n</style>\n');
w('JavaScript.html','<script>\n'+r('gas/src/app.js')+'\n</script>\n');
console.log(fs.readdirSync(o).join(', '));
