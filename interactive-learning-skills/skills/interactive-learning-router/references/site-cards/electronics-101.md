# Site Card — Electronics 101 (`electronics-101`)

- **URL ต้นทาง:** `https://electronics-101-six.vercel.app/` `[Observed]`

## แนวทางการสอนและโครงสร้าง
- **ขอบเขตหลักสูตร:** 68 บทเรียน ใน 10 หมวด (Basics 9, Resistors 10, LEDs & diodes 8, Capacitors 9, Switches & buttons 4, Transistors 6, Sensors 7, Op-amps & comparators 5, The 555 timer 4, Logic & digital 6) `[Observed]`
- **โหมดการสอน:** Interactive 3D Workbench ("DISCOVER · EXPERIMENT · BUILD") ใช้แนวทาง Analogy-to-Circuit Bridging (เช่น `#cap-tank` แท็งก์น้ำเทียบ RC) ไต่ระดับสู่ Breadboard 3D จริง (`#astable`) พร้อม Multi-Representation Sync ระหว่างฉาก 3D ↔ ผังวงจร SVG ↔ Part Inspector ↔ สมการ/กราฟ 4 แท็บ (`OVERVIEW`, `COMPONENTS`, `CIRCUIT`, `MATHS`) `[Observed]`
- **Routing & Persistence:** Hybrid Hash + Path routing (`history.replaceState` เช่น `/#cap-tank` → `/cap-tank`) เก็บความคืบหน้า ค่าพารามิเตอร์ และการตั้งค่าใน `localStorage` (`learn-electronics:*`) `[Observed]`

## Tech Stack & Renderer
- **Core Stack:** Vanilla TypeScript/JS + Vite + CSS Custom Properties (ไม่ใช้ React, Vue, Svelte, Tailwind, WASM หรือ Web Workers) `[Observed]`
- **Renderer:** Three.js + **WebGL2** (`#board-canvas`) เรนเดอร์แบบ Procedural 3D Geometry + Cel-shading & Inverted-Hull Ink Outlines (`#1d2438`), `InstancedMesh` particles และ `CanvasTexture` ร่วมกับ **Inline SVG** (`svg.schematic`, `svg.leaders`, Breadboard `.bv-part`/`.bv-glow`, `.chart-card`), Custom JS Circuit/Transient Solver (`solve()`/`step(dt)`) และ **Web Audio API** (`OscillatorNode` square wave สำหรับเสียง) `[Observed]`
- **i18n:** รองรับ 20 ภาษา (รวม RTL `ar`/`he`) โหลด translation chunk แบบ lazy-load และตรวจ `?lang=` / `localStorage` `[Observed]`

## Visualization & UI เด่น
1. **Illustrated 3D Circuit Bench & Physical Analogies:** โต๊ะทดลองและโมเดลอุปมา 3D ลายเส้นหมึก (เช่น แท็งก์น้ำ RC, Breadboard 555 Timer, มัลติมิเตอร์) พร้อมการไหม้ของอุปกรณ์ (`onBurn`) `[Observed]`
2. **Animated Current Flow Particles:** `InstancedMesh` รูป `chevrons`/`arrows`/เม็ดกลมมีขอบวิ่งตามสายไฟ 3D ด้วยความเร็วแปรผันตามกระแส `[Observed]`
3. **Interactive SVG Schematic & Fullscreen Breadboard Modal:** คลิกแก้ค่าชิ้นส่วนบนผังวงจร SVG หรือเปิด Modal สลับโหมด `Diagram` / `Breadboard` ที่มี X-ray และสัญญาณเรืองแสง `.bv-glow` `[Observed]`
4. **Live Chart Card & 3D Callout Leaders:** กราฟเวลาจริง 3 ชนิด (Time-series, X-Y curve, Truth table) ที่ยืด/พับได้ และป้ายค่า 3D→2D (`300 mA`, `29.8 cm`) ที่หลบปุ่มมุมกล้องอัตโนมัติ `[Observed]`
5. **Multi-Control Part Inspector:** รองรับ `choice`, `toggle`, `swatch`, `range`, `knob`, `press` ซิงค์ผลกับวงจร 3D และกราฟทันที `[Observed]`

## Resource ที่ต้องเตรียม
- **Assets & Fonts:** ไม่มี `.glb`/`.gltf`, `.mp3`/`.wav` หรือ WASM; ลวดลายแถบสีตัวต้านทาน/หน้าปัดวาดด้วย `CanvasTexture`, ไอคอน/ผังวงจรเป็น inline SVG; ใช้ฟอนต์ `Barlow` (400, 600), `Barlow Semi Condensed` (500–700) และ `JetBrains Mono` (400, 500) ฝัง base64 `.woff2` (`~157 KB` transfer) `[Observed]`
- **Browser & Performance:** ต้องมี **WebGL2** (มีโหมด fallback `.no-webgl` อ่านเนื้อหาได้), Web Audio API, `ResizeObserver`, `localStorage` ไม่ต้องใช้ COOP/COEP หรือ API key; initial ~533 KB transfer; ควรระวังคอขวด pre-render thumbnail 68 บทตอนบูต (timeout `20s` บน software WebGL) `[Observed]`
- **วิธีทดแทนเมื่อไม่มีของจริง:** เขียน Procedural Three.js builders + `CanvasTexture` generator (หรือใช้ low-poly `.glb` จาก KiCad สวม Toon/Outline shader), ฟอนต์จาก `@fontsource` (OFL), `lucide` icons และเปลี่ยน thumbnail pre-render เป็น lazy/pre-baked static assets `[Inferred]`

## Sub-skills ที่แนะนำเมื่ออยากสร้างแนวนี้
- `lesson-architecture` — วาง schema 10 หมวด 68 บทเรียน, hybrid path/hash routing และ lazy i18n
- `viz-circuits-and-hardware` — สร้าง JS circuit/transient solver (`solve`/`step`), SVG schematic sync, `InstancedMesh` current particles และ Breadboard modal
- `viz-3d-and-mechanical` — พัฒนา Cel-shading + inverted-hull ink outlines, procedural component builders และ 3D→2D callout projection
- `ui-elements-and-design-system` — ออกแบบ 4-tab inspector panel, resizable `.chart-card`, Part Inspector controls และ responsive icon rail/bottom bar
- `assets-and-resources` — จัดการ Web Audio API tone generator, procedural `CanvasTexture` และแก้ปัญหา startup thumbnail pre-rendering

## ความมั่นใจของข้อมูล
- โครงสร้าง 68 บทเรียน, Three.js WebGL2/SVG/Web Audio stack, transient solver และ bundle sizes ยืนยันจาก telemetry, screenshots และ bundle `[Observed]`; แนวทางสร้างซ้ำและ fallbacks เป็นข้อเสนอสังเคราะห์ `[Inferred]`
- **จุด `[Unknown]` ที่เหลือ:**
  - เลขเวอร์ชันที่แน่นอนของ Three.js (ถูก tree-shake/minify ออก) `[Unknown]`
  - พฤติกรรมเสียงจริงบนหน้า `#tone` (พบโค้ด `AudioContext` + `OscillatorNode` ใน bundle แต่ยังไม่ได้กดทดสอบฟังเสียงจริง) `[Unknown]`
  - หน้าตาการเรนเดอร์เต็มจอของ Modal Breadboard และแท็บ `MATHS` / `COMPONENTS` (ประเมินจาก DOM telemetry และ bundle ยังไม่ได้สลับแท็บถ่ายภาพจริง) `[Unknown]`
