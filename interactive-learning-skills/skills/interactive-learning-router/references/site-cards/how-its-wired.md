# Site Card — How It’s Wired (`how-its-wired`)

- **URL ต้นทาง**: `https://how-its-wired.vercel.app/` `[Observed]`
- **ผู้สร้าง**: Dilum Sanjaya (`@DilumSanjaya`) `[Observed]`
- **หมวดหมู่**: Domestic Electricity & Wiring (3D Bench + Interactive 2D Schematic) `[Observed]`

## แนวทางการสอนและโครงสร้าง

- **โครงสร้างหลักสูตร**: **7 บท (Chapters) รวม 37 บทเรียนย่อย** ตั้งแต่ First circuits, Around the house, Distribution board (Fuse/MCB/RCD/Earthing), Lights & switches, Motors & transformers, Heat & thermostats จนถึง Alternative power `[Observed]`
- **โหมดการสอน**: `"SWITCH ON · TRIP · UNDERSTAND"` — Learning by Breaking / Cause-and-Effect ให้ผู้เรียนเปิดโหลดเกินหรือลัดวงจรจนอุปกรณ์ตัด (trip) `[Observed]` / `[Inferred]`
- **4-Tab Inquiry Model (Inspector ขวา)**:
  1. `OVERVIEW`: สรุปแนวคิดเชิงคุณภาพ `[Observed]`
  2. `COMPONENTS`: รายการอุปกรณ์พร้อมสถานะ real-time `[Observed]`
  3. `CIRCUIT`: ปุ่มควบคุม, Master Power Pill, 2D Schematic และ Chart `[Observed]`
  4. `MATHS`: สมการฟิสิกส์/ไฟฟ้าที่คำนวณสดตามแรงดันไฟบ้าน (`100–240 V`, `50/60 Hz`) `[Observed]`
- **Routing & Persistence**: Clean path routing `/{lang}/{lessonId}` (`history.replaceState`) + query params (`?flow=...&flowColor=...`) + `localStorage` (`electrical-101:done`, `:settings`, `:values`) `[Observed]`

## Tech Stack & Renderer

- **Build & UI**: Vite, **Vanilla JS/TS (Zero-Framework)**, LightningCSS; ไม่มี WASM หรือ Web Workers `[Observed]`
- **3D Renderer**: **Three.js (WebGL2)** แยก chunk เฉพาะ, ใช้ Custom Camera Controller (ไม่ใช้ `OrbitControls`) และ **100% Procedural Geometry** (`Box`, `Cylinder`, `Lathe`, `Extrude`, `TubeGeometry`, `CatmullRomCurve3` — ไม่ใช้ `.glb`) พร้อม **Graceful `.no-webgl` Fallback** (`3D VIEW UNAVAILABLE`) `[Observed]`
- **2D Renderer & i18n**: Inline SVG สำหรับ interactive schematic, log-log/thermal charts (`#chart-card`) และ PCB trace background; รองรับ 20 locales แบบ lazy chunks (รวม RTL) `[Observed]`

## Visualization & UI เด่น

1. **Procedural 3D Electrical Bench & Cutaways**: อุปกรณ์ไฟฟ้าและ MCB/RCD ผ่าซีก พร้อม `CatmullRomCurve3` current flow (ปรับสไตล์ได้ เช่น dashes/comets/chevrons) และ physical fault FX (ประกายไฟ, ความร้อน, ควัน, แฟลช) `[Observed]`
2. **3D-to-2D Projected Callouts & Leader Lines**: ป้ายชื่อและค่าทางไฟฟ้า (`#side-labels`, `#side-lines`) ฉายจากพิกัด 3D ทุกเฟรมพร้อมระบบ collision-avoidance และปุ่มควบคุมมุมกล้อง (`Q/E`, top-down) `[Observed]`
3. **Interactive Live 2D SVG Schematic**: สายไฟแยกสีมาตรฐาน (Live/Neutral/Earth) และอุปกรณ์ที่มี `role="button" class="part is-adjustable"` กดเปลี่ยนพิกัด MCB/แรงดันบนแผนภาพได้โดยตรง พร้อม modal ขยายใหญ่ `[Observed]`
4. **Quantitative SVG Charts (`#chart-card`)**: กราฟ Trip Characteristic Curve (log-log Type B/C/D), กราฟอุณหภูมิสะสมตามเวลา (เทียบขีดจำกัด PVC 70 °C) และ XY Chart ที่พับ/ปรับขนาดได้ `[Observed]`
5. **PCB Trace Artboard & Global Mains Settings**: พื้นหลังลายแผงวงจร (`1440×900` inline SVG) คู่กับ Master Power Pill (`POWER OFF`/`ON`) และ Bottom Lesson Dock `[Observed]`

## Resource ที่ต้องเตรียม

- **Fonts**: Self-hosted `.woff2` (`Sofia Sans`, `Sofia Sans Semi Condensed`, `JetBrains Mono`); ทดแทนด้วย Google Fonts `[Observed]` / `[Inferred]`
- **3D Models, Icons & Audio**: ไม่มี `.glb` ภายนอก (สร้าง procedural ด้วย Three.js หรือทดแทนด้วยโมเดล Blender `.glb` + Draco สำหรับชิ้นส่วนผ่าซีกซับซ้อน), ไม่มี Audio (ต่อยอดด้วย Web Audio synth ได้), Inline SVG 47–54 ชิ้น (ทดแทนด้วย `lucide` + สัญลักษณ์ IEC/IEEE) `[Observed]` / `[Inferred]`
- **Browser & Bundle**: ~456 KB initial transfer (11 requests: main JS ~258 KB + Three.js ~150 KB); ต้องการ **WebGL2** (แต่ 2D schematic/maths ยังใช้งานได้เมื่อ WebGL ปิด) `[Observed]`

## Sub-skills ที่แนะนำเมื่ออยากสร้างแนวนี้

- `lesson-architecture` — ออกแบบ 4-Tab Inquiry Model, Learning-by-Breaking loops, clean path routing และ global mains settings (`V`/`Hz`)
- `viz-3d-and-mechanical` — สร้าง Three.js WebGL2 stage, custom camera rig, procedural cutaway parts, Raycaster, 3D-to-2D callouts และ `.no-webgl` fallback
- `viz-circuits-and-hardware` — สร้าง electrical & thermal solver, `CatmullRomCurve3` current flows, clickable 2D SVG schematic และ log-log trip/thermal charts
- `ui-elements-and-design-system` — วาง PCB trace artboard, 4-tab inspector, collapsible chart card, left rail modals และ bottom lesson dock
- `assets-and-resources` — แยก bundle Three.js, จัดการ OFL variable fonts และประเมิน procedural geometry vs `.glb`

## ความมั่นใจของข้อมูลและจุด `[Unknown]`

- **ระดับหลักฐาน**: โครงสร้าง 7 บท 37 บท, 4-tab UI, 2D schematic, Trip curve และสถาปัตยกรรม 3D ยืนยันจาก DOM telemetry, `/trip-switch` และ JS bundles `[Observed]`
- **จุด `[Unknown]` / ข้อจำกัด**:
  - ใน headless Chromium `WebGLRenderer` เกิด exception ทำให้หน้าเข้าสู่โหมด `.no-webgl` (`canvas 0×0`) จึงไม่เห็นภาพเรนเดอร์ 3D จริงใน screenshot (ยืนยันรายละเอียด 3D จาก bundle JS) `[Observed]` / `[Unknown]`
  - ใน `mobile-home.png` class `html.compact` ไม่ถูกเปิดใช้งานขณะจับภาพ จึงยังไม่เห็น mobile stacked layout จริงแม้พบ `@media` ใน CSS `[Observed]` / `[Unknown]`
  - ยังไม่ได้ตรวจคำแปลใน lazy locale chunks ทั้ง 19–20 ภาษาอื่นนอกเหนือจาก `en` `[Unknown]`
