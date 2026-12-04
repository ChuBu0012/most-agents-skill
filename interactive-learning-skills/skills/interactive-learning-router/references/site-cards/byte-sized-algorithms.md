# Site Card — Algo Lab (`byte-sized-algorithms`)

- **URL ต้นทาง**: `https://byte-sized-algorithms.vercel.app/` `[Observed]`
- **ผู้สร้าง**: `@DilumSanjaya` `[Observed]`
- **หมวดหมู่**: Data Structures & Algorithms (Step-by-Step Visual Courseware) `[Observed]`

## แนวทางการสอนและโครงสร้าง

- **โครงสร้างหลักสูตร**: **86 บทเรียน ใน 14 หมวด (Modules)** ตั้งแต่ Foundations, Arrays & Strings, Linked Lists, Stacks & Queues, Hashing, Trees, Heaps, Graphs, Sorting & Searching, Greedy, Backtracking, Dynamic Programming, Bit Manipulation จนถึง Hard Problems `[Observed]`
- **โหมดการสอน**: Progressive Visual Storytelling แบบขั้นตอนตายตัว (5–7 steps/บทเรียน, ไม่เน้น Free-Play Sandbox) `[Observed]`
- **การอธิบาย 3 ชั้นต่อ 1 ขั้น**:
  1. **Visual Stage (กลาง)**: ไดอะแกรม Isometric 2.5D บนพื้นตารางสี่เหลี่ยมขนมเปียกปูน `[Observed]`
  2. **Narrative & Callout Card (ขวาบน)**: เลขขั้น, badge ประเภทขั้น (`CONCEPT`, `PROBLEM`, `IDEA`), คำอธิบายสั้น และกล่อง Notice/Cost `[Observed]`
  3. **Code & Live State Readout (ขวาล่าง)**: Pseudocode ไฮไลต์เฉพาะบรรทัดตาม `step.lines` คู่กับการ์ดสรุปสถานะ (`Steps taken`, `Queue`, `The work`) `[Observed]`
- **ฟีเจอร์เสริม**: แท็บ `Practice`, `Cheatsheets`, `Challenges`, `Progress` ยังเป็นสถานะ `soon` (กดแล้วแสดง toast) `[Observed]`
- **Routing & Persistence**: Hash routing `#/<lesson-id>/<step>` + `localStorage` (`algolab:done`, `algolab:recent`, `algolab:lang`, `algolab:theme`) `[Observed]`

## Tech Stack & Renderer

- **Build & UI**: Vite + Rolldown, **Vanilla TypeScript/JS (Zero-Framework)**, LightningCSS; ไม่มี React/Vue/D3/GSAP/Three.js, ไม่มี WASM/Workers หรือ CodeMirror `[Observed]`
- **Renderer**: **Custom 2.5D Isometric SVG Engine** (`cos(25°)`/`sin(25°)` projection, depth-sorting, `requestAnimationFrame` tweening 620–860ms, `beads` วิ่งตาม polyline 3D, auto-framing `viewBox`, `ResizeObserver`, และ `prefers-reduced-motion`) `[Observed]`
- **Code Splitting & i18n**: แบ่ง `main` chunk (Modules 01–04, 27 บท) กับ `later` chunk (Modules 05–14, 59 บท) + รองรับประกาศ **21 ภาษา** (รวม RTL `ar`, `he`) แบบ dynamic chunk `i18n-{lang}.js` `[Observed]`

## Visualization & UI เด่น

1. **Tactile Paper & Architectural Blueprint**: พื้นกระดาษอุ่น (`#f7f4ee`) ผสม Inline SVG `<feTurbulence>` grain overlay, เส้นขอบคม (`#dfdbd2`), สีเน้น Coral (`#e2705a`) + diagonal hatch pattern พร้อม Light/Dark theme `[Observed]`
2. **Isometric Step-Block Platforms (`Big-O`)**: เปรียบเทียบจำนวนขั้นของ $O(1)$ ถึง $O(n^2)$ ด้วยแท่นบล็อกและป้าย callout ที่ auto-zoom `viewBox` `[Observed]`
3. **Isometric Tray & Array Cells (`Merge Sort`)**: แสดงช่อง index พร้อมบล็อกค่าที่ยกตัว (`arc`/`drop` tween) ข้าม tray `[Observed]`
4. **Graph Ripple & Beads Flow (`BFS`)**: แสดงโหนดกราฟ Isometric, ป้ายลอย (`start here`), ลูกปัด `beads` วิ่งตาม edge/pointer และซิงก์กับ `Queue` readout `[Observed]` / `[Inferred]`
5. **3-Column Shell & Controls**: Course sidebar tree 14 หมวด, Bottom Step Timeline (`IN THIS LESSON`), `Cmd/Ctrl+K` Search Modal และ Isometric Mini-Stairs Indicator `[Observed]`

## Resource ที่ต้องเตรียม

- **Fonts**: Self-hosted Variable WOFF2 (`Inter`, `JetBrains Mono`) + `--script-fonts` fallback; ทดแทนด้วย Google Fonts หรือ `@fontsource` `[Observed]` / `[Inferred]`
- **Graphics & Textures**: Inline SVG 24×24 icons และ SVG data-URI grain (0 bytes เพิ่มเติม), ไม่มี `.glb`/Audio/WASM/API keys; ทดแทนภาพด้วย Isometric Math Helper เชิงโปรแกรม (~150–250 บรรทัด) `[Observed]`
- **Browser & Bundle**: โหลดแรก ~295 KB transfer (7 requests); ใช้เพียง Modern DOM + SVG + `rAF` + `ResizeObserver` (ไม่ต้องใช้ WebGL2 หรือ COOP/COEP) `[Observed]`

## Sub-skills ที่แนะนำเมื่ออยากสร้างแนวนี้

- `lesson-architecture` — ออกแบบโครงสร้าง 14 หมวด, step schema (`label`, `kind`, `body`, `note`, `lines`, `facts`), hash routing และ `localStorage` progress
- `viz-algorithm-and-data` — สร้าง Isometric 2.5D SVG engine (projection, depth-sort, tweening, `beads`, auto-`viewBox`) สำหรับ Big-O, Array trays, Linked nodes และ Graphs
- `ui-elements-and-design-system` — วาง 3-column paper/blueprint layout, `Cmd+K` search finder, step timeline bar และ pseudocode + live readout cards
- `assets-and-resources` — จัดการ lazy bundle splitting (`core` vs `later`), variable fonts fallback และ programmatic SVG grain texture

## ความมั่นใจของข้อมูลและจุด `[Unknown]`

- **ระดับหลักฐาน**: สถาปัตยกรรม, stack, network (7 requests) และ UI ยืนยันจาก DOM telemetry, screenshots และ bundle inspection `[Observed]`
- **จุด `[Unknown]` / ข้อจำกัด**:
  - เปิดตรวจภาพเรนเดอร์จริง 3 บทเรียน (`Big-O`, `BFS`, `Merge Sort`); รายละเอียด visual ของอีก 83 บทเรียนในกลุ่ม Trees/DP/Bit Manipulation เป็น `[Inferred]` จากการใช้ Scene Engine กลางร่วมกัน
  - ยังไม่ได้โหลดไฟล์ `i18n-*.js` ทั้ง 20 ภาษาใน runtime เพื่อเช็กว่าภาษาใดมีสถานะ `ready === true` ครบถ้วน `[Unknown]`
  - โหมด `Practice`, `Cheatsheets`, `Challenges`, `Progress` ยังเป็น `soon` จึงยังไม่ทราบโครงสร้าง interactive จริง `[Observed]`
