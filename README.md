# VALOPRO-GUIDE — VALORANT Tactical Guide

เว็บแอปแบบ Modern Decoupled SPA สำหรับผู้เล่น VALORANT มือใหม่ (โปรเจกต์ CS240 Frontend Development)

**Tech stack:** React 19 · Vite · TypeScript · React Router v7 · Zustand (persist) · TanStack Query v5 · Tailwind CSS v4
**Data source:** [valorant-api.com](https://valorant-api.com) (Public REST API — ไม่ได้สร้าง API เอง)

## เริ่มต้นใช้งาน

```bash
npm install
npm run dev
```

เปิด URL ที่ Vite แสดงใน Terminal (โดยทั่วไปคือ `http://localhost:5173`)

```bash
npm run build         # ตรวจ TypeScript และ build
npm run sample:data   # ดาวน์โหลดไฟล์ตัวอย่างข้อมูล .json ลงโฟลเดอร์ sample-data/
```

## 5 หน้าหลักตามโจทย์

| หน้า | Route | รายละเอียด |
|---|---|---|
| Items | `/` | รายชื่อเอเจนท์ 30 ตัว ค้นหา กรองตามตำแหน่ง ป๊อปอัพสกิลเมื่อชี้เมาส์ |
| Detail | `/agent/:id` | Dynamic route แสดงสกิลและรายละเอียดของเอเจนท์ |
| Collection | `/pool` | My Pool: เอเจนท์ที่กดถูกใจ เก็บใน LocalStorage |
| About | `/about` | ข้อมูลผู้พัฒนา และแหล่งที่มาของ API |
| Extended | `/maps`, `/weapons` | จัดทีม / แผนที่ (Minimap, Callouts) และคลังอาวุธ + สกิน (21 อาวุธ) |

หน้าเพิ่มเติม: `/economy` จำลองเครดิต 12 รอบ (เข้าด้วย URL)

## สถาปัตยกรรม State

| | Zustand (Client State) | TanStack Query (Server State) |
|---|---|---|
| เก็บอะไร | ID ของเอเจนท์ที่ถูกใจ และ ID ของเอเจนท์ในแต่ละตำแหน่งทีม | ข้อมูลเอเจนท์ อาวุธ แผนที่ จาก API |
| เก็บที่ไหน | LocalStorage ผ่าน `persist` (`src/stores/useValoStore.ts`) | Query Cache (`staleTime` 5 นาที ถึง 24 ชม. — `src/hooks/useValorant.ts`) |

ไม่มีการคัดลอกข้อมูล Object จาก API มาเก็บใน Zustand และไม่มีการใช้ `any`

## โครงสร้างโฟลเดอร์

```
src/
  components/   AgentCard, ApiState (Loading / Error + Retry), RoundEconomyPlanner
  data/         members.ts (ข้อมูลผู้พัฒนา), mapAgents.ts, economy.ts
  hooks/        useValorant.ts (useQuery ทั้งหมด)
  layouts/      MainLayout (Root Layout + <Outlet />)
  pages/        AgentListPage, AgentDetailPage, MyPoolPage, MapAdvisorPage, WeaponsPage, EconomyPage, AboutPage
  stores/       useValoStore.ts (Zustand persist)
  types/        valorant.ts
```

## ข้อควรรู้

- VALORANT เป็นเครื่องหมายการค้าของ Riot Games โปรเจกต์นี้เพื่อการศึกษาเท่านั้น
- คำแนะนำเอเจนท์ต่อแผนที่ใน `src/data/mapAgents.ts` เป็นคำแนะนำทั่วไปสำหรับมือใหม่ ไม่ผูกกับแพตช์ล่าสุด
