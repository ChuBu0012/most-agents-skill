# Site Card — System Design (`designed-to-scale`)

- **URL ต้นทาง:** `https://designed-to-scale.vercel.app/` `[Observed]`

## แนวทางการสอนและโครงสร้าง
- **ขอบเขตหลักสูตร:** 40 บทเรียน แบ่งเป็น 9 โมดูล (`01. Foundations` 3 บท ถึง `09. Whole Systems` 4 บท) พร้อม metadata เวลาเรียน ระดับความยาก และจำนวน step (เฉลี่ย ~10–12 steps/บท) `[Observed]`
- **โหมดการสอน:** Guided Step-Through Narrative + Live Isometric Diagram ในเลย์เอาต์ 3 คอลัมน์ (Course Tree ซ้าย / Interactive SVG Stage + KPI Strip + Step Timeline กลาง / Narrative + Callouts + `WHAT CHANGED` diff + `YOU'LL LEARN` checklist ขวา) `[Observed]` เมนู `Practice`, `Design Lab`, `Cheatsheets` ยังขึ้น toast `"coming soon"` `[Observed]`
- **Routing & Persistence:** Hash-based SPA routing (`#/<lesson-slug>/<step-number>`) ผ่าน `location.hash` / `hashchange` ร่วมกับ `localStorage` prefix `sdt:` (`sdt:done`, `sdt:recent`, `sdt:lang`, สถานะเปิดโมดูล) `[Observed]`

## Tech Stack & Renderer
- **Core Stack:** Zero-framework Vanilla TypeScript/JavaScript + Vite + LightningCSS (`light-dark()`, `prefers-reduced-motion`) ไม่ใช้ React, Vue, D3 หรือ GSAP `[Observed]`
- **Renderer:** Unified Isometric SVG Engine (`Stage` class) วาด 6 SVG layers (`floor`, `links`, `packets`, `ents`, `over`, `hud`) จาก 9 procedural primitives (`block`, `crowd`, `ghost`, `device`, `db`, `zone`, `queue`, `panel`, `ring`) และขับเคลื่อนแพ็กเก็ตด้วย `requestAnimationFrame` `[Observed]`
- **i18n:** รองรับ 22 ภาษา (รวมโหมด RTL สำหรับ `ar`/`he`) โดยแยกไฟล์ข้อมูลบทเรียนเป็น JS chunks รายภาษา (`lessons-{lang}-*.js`) และโหลดแบบ dynamic `import()` เฉพาะเมื่อสลับภาษา `[Observed]`

## Visualization & UI เด่น
1. **6-Layer Isometric SVG Stage:** แปลงพิกัด `(x, y, z)` เป็นภาพ 2D isometric พร้อมแพ็กเก็ตวิ่งตาม polyline ของเส้นเชื่อมและ smooth `viewBox` camera blend ระหว่าง step `[Observed]`
2. **Consistent Hashing Ring:** ฉายวงกลม hash ring ลงระนาบ isometric เป็นวงรี พร้อม arc แสดงช่วงของแต่ละโหนดและจุด lookup วิ่งตามเข็มนาฬิกา `[Observed]`
3. **Collision-Aware Label & Floating HUD Solver:** คำนวณหลบการชนระหว่างป้ายเส้นเชื่อม โหนด และ HUD panel ทั้ง 4 มุมโดยอัตโนมัติ พร้อมแถบ KPI Metrics และ Packet Legend `[Observed]`
4. **Narrative Diff & Command Palette:** แสดง `WHAT CHANGED` (`+`, `~`) เทียบ step ก่อนหน้า, Callout 4 ประเภท, คีย์ลัด (`←`/`→`/`R`/`Space`), `⌘K` search modal และ Dark/Light toggle `[Observed]`

## Resource ที่ต้องเตรียม
- **Assets & Fonts:** ใช้ฟอนต์เดียวคือ `JetBrains Mono` variable `.woff2` (~40.7 KB) `[Observed]` ไม่มีภาพ bitmap, `.glb`/`.gltf`, audio หรือ WASM; พื้นผิวกระดาษสร้างจาก inline SVG `<feTurbulence>` (`0 B`) และไอคอนเป็น inline SVG สไตล์ Lucide `[Observed]`
- **Browser & Performance:** เบราว์เซอร์มาตรฐานที่รองรับ ES Modules, SVG 1.1+, `ResizeObserver`, `localStorage` และ CSS `light-dark()` (Chrome 123+/Safari 17.5+/Firefox 120+) ไม่ต้องใช้ WebGL2, COOP/COEP หรือ API key; initial load ~295 KB transfer (7 requests) `[Observed]`
- **วิธีทดแทนเมื่อไม่มีของจริง:** เขียน Isometric projection helper + 9 SVG primitive builders และ declarative JSON/TS scene schema ขึ้นเอง ใช้ `@fontsource-variable/jetbrains-mono` (OFL-1.1) และ `lucide` icons `[Inferred]`

## Sub-skills ที่แนะนำเมื่ออยากสร้างแนวนี้
- `lesson-architecture` — ออกแบบ declarative step schema, hash routing (`#/:lesson/:step`), `WHAT CHANGED` diff และ `localStorage` progress
- `viz-network-and-systems` — สร้าง 6-layer Isometric SVG engine, polyline packet flow, consistent hashing ring และ label/HUD collision solver
- `ui-elements-and-design-system` — วาง 3-column paper-brutalist shell, `⌘K` search palette, KPI strip และ step timeline
- `assets-and-resources` — จัดการ single-font loading, SVG `<feTurbulence>` paper grain และ lazy locale chunking

## ความมั่นใจของข้อมูล
- ภาพรวมสถาปัตยกรรม, routing, bundle telemetry, 22 ภาษา และ 9 primitives ยืนยันจากการตรวจสอบ DOM, network และ bundle จริง `[Observed]`; โครงสร้างการแบ่งโมดูลสำหรับสร้างซ้ำและ fallback strategies เป็นการสังเคราะห์ `[Inferred]`
- **จุด `[Unknown]` ที่เหลือ:**
  - รายละเอียดฉากและ micro-interaction เฉพาะตัวของ 37 บทเรียนที่เหลือ (เปิดตรวจจริง 3 บท: `request-lifecycle`, `load-balancing`, `consistent-hashing`) `[Unknown]`
  - รูปแบบ UI/logic จริงของแท็บ `Practice`, `Design Lab` และ `Cheatsheets` ที่ยังแสดง `"coming soon"` `[Unknown]`
  - สถานะ Open-Source License ของซอร์สโค้ดและเนื้อหาต้นฉบับ (ไม่พบบนหน้าเว็บหรือใน bundle หลัก) `[Unknown]`
