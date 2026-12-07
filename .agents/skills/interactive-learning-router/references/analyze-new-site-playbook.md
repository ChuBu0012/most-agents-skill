# Playbook: วิเคราะห์เว็บสอน Interactive แห่งใหม่

ใช้ขั้นตอนมาตรฐานเดียวกับ Phase 1 ของชุดสกิลนี้ เพื่อวิเคราะห์เว็บสอน interactive ใหม่แล้วนำข้อมูลมาต่อยอดเป็น Site Card หรือ Sub-skill เพิ่มเติม

---

## 1. กติกาหลัก (Evidence-First)
1. **ติดป้ายความมั่นใจทุกข้อสรุป**: `[Observed]` (เห็นจริงใน DOM/Network/Bundle/Screenshot), `[Inferred]` (อนุมานจากหลักฐานทางอ้อม), `[Unknown]` (เข้าไม่ถึง/ยังไม่แน่ใจ)
2. **เรียนรู้ Pattern ไม่ลอกของ**: ห้ามคัดลอกเนื้อหาบทเรียน โค้ดต้นฉบับ รูป หรือโมเดล 3D มาใส่ใน repo
3. **ไม่ยิงเว็บหนัก**: เปิดหน้าหลัก + ตัวอย่างบทเรียน 1–2 หน้า เว้นจังหวะโหลด และไม่ล็อกอินหรือเก็บ key ใดๆ

---

## 2. ขั้นตอนตรวจสอบ (5 ขั้น)

### ขั้นที่ 1: Render ด้วย Headless Browser จริง (SPA Protection)
เว็บสอนยุคใหม่มักเป็น SPA (เช่น Vite/Next.js) จึงต้อง render DOM จริงก่อน:
- เปิดด้วย Playwright/Puppeteer หรือ Chrome DevTools Protocol (`--use-gl=angle --use-angle=swiftshader --enable-webgl` หากมี 3D WebGL)
- รอ hydration (หรือรอ selector เช่น `html:not(.is-loading)`) แล้วจับภาพ Desktop (1440×900) และ Mobile (390×844)
- เก็บ `performance.getEntriesByType('resource')`, ชนิด Canvas (`2d` vs `webgl2`), จำนวน SVG nodes, `document.fonts` และ `:root` CSS variables

### ขั้นที่ 2: ทดสอบ Interactive State & Routing
- ลองคลิกเปลี่ยนบทเรียน, ปรับ slider, กด Play/Step, สลับ view (`Architecture` / `Sequence` / `X-ray`)
- สังเกต URL ว่าใช้ Hash (`#/...`), Path (`/...`), Query (`?lesson=...`) หรือ In-memory state และตรวจ `localStorage` keys

### ขั้นที่ 3: สแกน JS/CSS Bundle เบาๆ
- ดาวน์โหลดเฉพาะ entry JS/CSS 1–2 ไฟล์ลง `/tmp` เพื่อตรวจ fingerprints:
  - UI framework (React/Vue/Svelte vs Vanilla TS)
  - 3D/2D engine (Three.js, D3, p5, Canvas2D, SVG)
  - External assets (`.glb`, `.wasm`, `.mp3`, `/locales/*.json`)
  - วิธีเก็บข้อมูลบทเรียน (hardcoded array vs lazy chunks vs JSON/MDX)
- ลบไฟล์ชั่วคราวใน `/tmp` หลังตรวจเสร็จ

### ขั้นที่ 4: สรุปครบ 7 หมวด (A–G)
1. **A. ภาพรวมและแนวทางการสอน** (บทเรียน, flow, routing, progress)
2. **B. Tech stack และสถาปัตยกรรม** (bundler, renderer, data model)
3. **C. รายการ UI element** (ตาราง `element | หน้าที่ | ตำแหน่ง | ทำงานอย่างไร | ความยาก`)
4. **D. รูปแบบ Visualization** (ตาราง + จัดหมวดกลาง)
5. **E. ทรัพยากรที่ต้องเตรียม** (assets, fonts, browser reqs, **fallback เมื่อไม่มีของจริง**)
6. **F. ข้อมูลสำหรับสร้างซ้ำ** (โครงสร้างขั้นต่ำ, ลำดับสร้าง, ความเสี่ยง)
7. **G. ภาคผนวก** (URLs, evidence files, `[Unknown]` gaps)

### ขั้นที่ 5: สร้าง Site Card 1 หน้า
นำข้อมูลมาสรุปเป็น Site Card 50–80 บรรทัดลงใน `references/site-cards/<slug>.md` และอัปเดตตารางอ้างอิงใน `decision-guide.md`
