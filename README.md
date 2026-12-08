# VALOPRO-GUIDE — VALORANT Tactical Guide

เว็บไซต์แนะนำสำหรับผู้เล่นใหม่ สร้างด้วย React + TypeScript + Vite + Tailwind CSS v4

## เริ่มต้นใช้งาน

```bash
npm install
npm run dev
```

เปิด URL ที่ Vite แสดงใน Terminal (โดยทั่วไปคือ `http://localhost:5173`)

## ตรวจสอบโปรเจกต์

```bash
npm run build
```

## ฟีเจอร์หลัก

- สลับภาษาไทย / English ได้จากปุ่มบน Navbar โดยบันทึกภาษาที่เลือกไว้ในเครื่อง
- หน้า Agents ค้นหาและกรองตามตำแหน่ง พร้อมเอฟเฟกต์ Neon Hover และ Animation เมื่อเปิดรายละเอียด
- หน้า Agent Detail แสดงภาพตัวละคร สกิล และคำอธิบายที่ล้าง HTML tag / markup แล้ว
- My Pool บันทึกเอเจนท์ที่ชอบและทีมที่จัดไว้ใน LocalStorage ด้วย Zustand persist
- Map Advisor แสดงแผนที่ Minimap, จุดวาง Spike และ Attacker / Defender Spawn จาก Callouts API พร้อมพิกัดแปลงตามค่าของแต่ละแผนที่
- Economy Planner จำลองเครดิตทั้ง 12 รอบ แสดงกรณีชนะ / แพ้ โบนัสคิล โบนัสวาง Spike และคำแนะนำ FULL BUY / HALF BUY / SAVE
- ธีม Cyberpunk พร้อม Neon Cyan / Magenta accents, grid background, scanline, hover glow และ page transitions

## API

- Agents: `https://valorant-api.com/v1/agents?isPlayableCharacter=true&language=th-TH` หรือ `en-US`
- Weapons: `https://valorant-api.com/v1/weapons?language=th-TH` หรือ `en-US`
- Maps: `https://valorant-api.com/v1/maps?language=th-TH` หรือ `en-US`

ข้อมูล Callouts และค่าพิกัด Minimap ดึงจาก Maps API โดยตรง ใช้ค่าพิกัด X/Y และตัวคูณ / offset ของ map ในการแปลงตำแหน่งบนภาพ minimap หาก API ไม่ส่งข้อมูลบางจุด หน้าแผนที่จะแสดงข้อความแจ้งว่าไม่มีพิกัด แทนการเดาตำแหน่งเอง

## หมายเหตุ

VALOPRO-GUIDE เป็นโปรเจกต์เพื่อการศึกษา ไม่ได้รับการรับรองหรือสนับสนุนจาก Riot Games ทรัพย์สินเกมและภาพตัวละครเป็นของ Riot Games ข้อมูลราคาอาวุธและกติกาเครดิตอาจเปลี่ยนตามแพตช์ ควรตรวจสอบในเกมก่อนใช้งานจริง

ก่อนส่งงาน กรุณาใส่ชื่อและรหัสนักศึกษาของสมาชิกในหน้า About ให้ครบถ้วน
