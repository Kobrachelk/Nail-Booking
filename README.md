# 💅 คิวทำเล็บ (Nail Booking)

เว็บแอปบันทึกคิวทำเล็บ แจ้งเตือนวัน-เวลา ลงปฏิทิน (Google/Outlook/Yahoo/Apple .ics) ส่งนัดทางอีเมล และแชร์ผ่าน LINE, Facebook, X, WhatsApp, Telegram

## ไฟล์
`index.html` หน้าเว็บ · `style.css` สไตล์ · `lib.js` ตรรกะปฏิทิน/แชร์ (มีเทสต์) · `app.js` ส่วนติดต่อผู้ใช้ · `test/test.js` เทสต์ · `build.js` รวมเป็นไฟล์เดียว

## ใช้งาน
เปิด `index.html` ได้เลย หรือรัน `npx serve .` · ทดสอบ `npm test` · รวมไฟล์ `npm run build`  ·  Google Apps Script ดู `gas/README-GAS.md`

## ขึ้น GitHub Pages
Push โค้ดขึ้น repo → Settings → Pages → Deploy from branch → `main` / root

## หมายเหตุ
- ข้อมูลเก็บใน localStorage ของเบราว์เซอร์ (ไม่มีเซิร์ฟเวอร์)
- แจ้งเตือนในแอปทำงานเมื่อเปิดหน้าเว็บไว้ ถ้าต้องการเตือนเสมอให้ลงปฏิทิน (ไฟล์ .ics มี VALARM ตามเวลาที่เลือก)
- ฟอนต์ Mali + Itim จาก Google Fonts (ลายมือ) ถ้ามีไฟล์ฟอนต์ของตัวเอง ใส่ `@font-face` ใน style.css
