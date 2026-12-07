# Site Card — Spark to Wheels (`spark-to-wheels`)

- **URL ต้นทาง**: `https://spark-to-wheels.vercel.app/` `[Observed]`
- **ผู้สร้าง**: Dilum Sanjaya (`@DilumSanjaya`) `[Observed]`
- **หมวดหมู่**: Automotive Engineering & Mechanics (3D Cutaway Simulation + Schematics) `[Observed]`

## แนวทางการสอนและโครงสร้าง

- **โครงสร้างหลักสูตร**: **32 บทเรียน ใน 8 หมวด (Chapters)** ครอบคลุม The engine (8), Air & fuel (3), Ignition (3), Transmission (5), Driveline (4), Steering (3), Brakes (3) และ Suspension (3) `[Observed]`
- **โหมดการสอน**: Dual-Pane Spatial + Editorial Layout (เวที 3D ซ้าย + แผงขวา **3+1 แท็บ**) พร้อม **Graceful Degradation** แสดงการ์ด `3D VIEW UNAVAILABLE` เมื่อไม่มี WebGL `[Observed]`
- **ระบบ 3+1 แท็บและการเชื่อมโยงข้ามแผง**:
  - `OVERVIEW`: คำอธิบายเหตุ-ผลคู่กับการ์ดแผนภาพ SVG 2D ที่ขยายดูเต็มจอได้ `[Observed]`
  - `KEY PARTS`: รายการชิ้นส่วนพร้อมภาพย่อและปุ่มโฟกัสไปยังจุด 3D `[Observed]` / `[Inferred]`
  - `STEPS`: ซิงโครไนซ์คำอธิบายกับแอนิเมชัน 3D ผ่าน `data-phase` และ `onPhase` `[Observed]`
  - `Controls` (เปิดเมื่อบทเรียนรองรับ): คันเกียร์, สวิตช์, slider และปุ่ม `Zoom to it` / `Run to see it` `[Observed]`
- **Routing & Persistence**: Hash routing `#<lesson-id>` (เช่น `#differential`) + `localStorage` (`spark-to-wheels:settings` และสถานะความก้าวหน้า) `[Observed]`

## Tech Stack & Renderer

- **Build & UI**: Vite, **Vanilla TS/JS DOM (Zero-Framework)**, LightningCSS; ไม่มี Tailwind, Audio, WASM หรือ Web Workers `[Observed]`
- **3D Renderer**: **Three.js (WebGL2)** แยกเป็น `kit`, `stage`, `cycle` และ `thumbs` (offscreen 3D thumbnails) ใช้ `ExtrudeGeometry`, `LatheGeometry`, `TubeGeometry`, `InstancedMesh`, `ShaderMaterial`, `PMREMGenerator` และ `Raycaster` โดย **ไม่โหลดไฟล์ `.glb`/`.gltf`** `[Observed]`
- **2D Graphics & i18n**: Inline SVG สำหรับ conceptual schematic diagrams และเส้น leader ของ inspector; รองรับ **21 ภาษา** แบบ lazy per-lesson chunks (`i18n/<lang>/lessons/<slug>.js`, 692+ entries รวม RTL AR/HE) `[Observed]`

## Visualization & UI เด่น

1. **Interactive 3D Mechanical Cutaway Stage**: จำลองจลนศาสตร์ (kinematics) ของเครื่องยนต์ 4 จังหวะ, เฟืองดอกจอก ฯลฯ พร้อม `Play/Pause`, `Quarter turn`, `Auto-rotate`, `Reduce motion` และ `Raycaster` `[Observed]`
2. **3D-to-2D Callout Pins & SVG Leader Inspector**: อัปเดตตำแหน่ง label และ `<svg class="insp-lines">` ทุกเฟรมผ่าน `onFrame` เพื่อชี้จุดบนโมเดล 3D พร้อมการ์ดคำอธิบายชิ้นส่วน `[Observed]`
3. **Interactive Mechanical Controls (`.controls`)**: ตัวควบคุมจำลองเฉพาะบทเรียน เช่น คันเกียร์ H-pattern (`gate`), `quadrant` (PRNDL), `paddles`, `toggle`, `range` slider, `ctl-auto` และ `ctl-readout` `[Observed]`
4. **Conceptual 2D SVG Schematics + Lightbox**: แผนภาพตัดขวาง 4 จังหวะ, กราฟเปิด-ปิดวาล์ว และอัตราทดฟันเฟืองที่กดขยายเป็น Lightbox dialog (`Enlarge the diagram`) ได้ `[Observed]`
5. **Offscreen 3D Thumbnail Carousel**: แถบการ์ดบทเรียนด้านล่างที่เรนเดอร์ภาพย่อจาก WebGL stage จริงแบบ async `[Observed]`

## Resource ที่ต้องเตรียม

- **Fonts**: Self-hosted `.woff2` 4 ตระกูล (`Barlow`, `Barlow Condensed`, `Barlow Semi Condensed`, `JetBrains Mono` — 7 ไฟล์ในหน้าแรก); ทดแทนด้วย Google Fonts หรือ `@fontsource` `[Observed]` / `[Inferred]`
- **3D Models & Graphics**: ไม่มี `.glb` หรือ image texture ภายนอก (สร้าง procedural ใน `kit`); หากสร้างใหม่โดยไม่เขียน procedural ทั้งหมด สามารถปั้น low-poly cutaway `.glb` ใน Blender + Draco และวาด Inline SVG ด้วย theme tokens เดียวกัน `[Observed]` / `[Inferred]`
- **Browser & Bundle**: โหลดแรก ~810 KB transfer (~2.2 MB decoded); ต้องการ **WebGL2** + Hardware Acceleration (มี fallback UI ให้เนื้อหา 2D ทำงานต่อได้) `[Observed]`

## Sub-skills ที่แนะนำเมื่ออยากสร้างแนวนี้

- `lesson-architecture` — ออกแบบ 3+1 tabs scaffolding, phase-synced steps, hash routing และ per-lesson lazy i18n
- `viz-3d-and-mechanical` — สร้าง Three.js WebGL2 stage, procedural mechanical geometries/cutaways, kinematics loop, 3D-to-2D leader inspector, offscreen thumbnails และ `.no-webgl` fallback
- `ui-elements-and-design-system` — วาง warm manual palette (`#faf0da`/`#b3281f`), mechanical input widgets (H-gate, PRNDL, paddles), SVG lightbox และ lesson carousel
- `assets-and-resources` — จัดการ multi-chunk splitting (`kit`/`stage`/`thumbs`), Barlow/JetBrains Mono fonts และทางเลือกระหว่าง procedural vs `.glb`

## ความมั่นใจของข้อมูลและจุด `[Unknown]`

- **ระดับหลักฐาน**: ข้อมูลบทเรียน, DOM, controls, schematic SVG และสถาปัตยกรรม 3D ยืนยันจากหน้าแรก, `#differential`, telemetry และ bundle `index` + `kit` `[Observed]`
- **จุด `[Unknown]` / ข้อจำกัด**:
  - ใน headless Chromium ตัว WebGL ไม่สามารถ initialize `BoardStage` ได้ (`#board-canvas` เป็น `0×0`, แสดง `3D VIEW UNAVAILABLE`) จึงไม่สามารถประเมินคุณภาพแสงเงาและการเรนเดอร์ 3D จริงจาก screenshot `[Observed]` / `[Unknown]`
  - ดาวน์โหลด inspect ภายในเฉพาะ `index` และ `kit`; ไม่ได้เปิด inspect ภายในของ `stage`, `cycle`, `thumbs` และ `i18n/*` โดยตรง (ทราบเฉพาะ interface จาก `index`) `[Observed]` / `[Unknown]`
