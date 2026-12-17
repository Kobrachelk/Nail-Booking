// รวมทุกไฟล์เป็น HTML ไฟล์เดียว: node build.js -> dist/nail-booking.single.html
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const h=r('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+r('style.css')+'</style>')
 .replace('<script src="lib.js"></script>',()=>'<script>'+r('lib.js')+'</script>').replace('<script src="app.js"></script>',()=>'<script>'+r('app.js')+'</script>');
fs.mkdirSync(__dirname+'/dist',{recursive:true});fs.writeFileSync(__dirname+'/dist/nail-booking.single.html',h);console.log('built',h.length,'bytes');
