# Site Card — Well-Structured Queries (`well-structured-queries`)

- **URL ต้นทาง**: `https://well-structured-queries.vercel.app/` `[Observed]`
- **ผู้สร้าง**: `@DilumSanjaya` `[Observed]`
- **หมวดหมู่**: SQL & Relational Databases (3-Layer Visual Query Storytelling) `[Observed]`

## แนวทางการสอนและโครงสร้าง

- **โครงสร้างหลักสูตร**: **57 บทเรียน ใน 9 หมวด (Chapters) รวม 278 ขั้นตอน (Steps)** ครอบคลุม Tables & Queries, Joins, Aggregation, Subqueries/CTEs, Window Functions, Changing Data, Indexes & Performance, Databases in Real Apps และ Designing Tables `[Observed]`
- **โหมดการสอน**: Guided Step-by-Step Animation (ไม่ใช่ Free-Play SQL Sandbox) `[Observed]`
- **Mental Model 3 ชั้นเชื่อมโยงบนผืนผ้าใบเดียว**:
  1. **DATABASE**: ตารางต้นทาง, แถวข้อมูล, FK links, หรือ B-tree index (`orders_pkey`) `[Observed]`
  2. **QUERY RESULT**: ตาราง `result` ที่ถูกสร้างทีละขั้นพร้อมตัวชี้วัดต้นทุน (เช่น `index nodes read`) `[Observed]`
  3. **APP**: หน้าต่างเบราว์เซอร์จำลอง (`shop.app`, `bank.app`) แสดง loading skeleton ถึงข้อมูลจริง `[Observed]`
- **ฟีเจอร์เสริม**: เมนู `Practice`, `Cheatsheets`, `Challenges`, `Progress` ติด `data-soon` แสดง toast เมื่อคลิก `[Observed]`
- **Routing & Persistence**: History API (`/:lessonId/:step`, 1-indexed URL) + `localStorage` prefix `vsql:*` `[Observed]`

## Tech Stack & Renderer

- **Build & UI**: Vite, **Vanilla JS/TS (Zero-Framework)**, LightningCSS; ไม่มี `sql.js`/`PGlite`/`DuckDB`/WASM, ไม่มี Web Workers และไม่มี CodeMirror/Monaco `[Observed]`
- **Renderer**: **Hybrid HTML/CSS DOM + SVG Overlay** — ใช้ `<div class="n">` จำลองตาราง, แถว 3D elevation, การ์ดแอป และ B-tree nodes ร่วมกับ `<svg class="sc-links">` วาดเส้น Bezier/B-tree edges; ขับเคลื่อนด้วย Web Animations API, `rAF` (pan/zoom + autoplay), CSS `@keyframes` 9 ชุด และ `prefers-reduced-motion` `[Observed]`
- **SQL & i18n**: ใช้ Lightweight SQL Keyword Tokenizer + `.hl-band` แบบ read-only และรองรับ **21 ภาษา** (`EN` ใน main bundle + 20 lazy chunks + `patterns-*.js`, รวม RTL `AR`/`HE`) `[Observed]`

## Visualization & UI เด่น

1. **3D Row Elevation & Semantic Color Coding**: แถวที่ถูกจับคู่หรือคัดเลือกจะยกตัวขึ้นด้วย CSS shadow บนพื้น Blueprint (`#f3f0e9`) แยกสีตาราง `--a` (coral), `--b` (teal), `--c` (amber), `--ok` (green), `--null` (gray) `[Observed]`
2. **Join Bezier Links & Interactive Pan/Zoom Canvas**: เส้นโค้ง SVG เชื่อมคีย์ระหว่างตาราง พร้อม Floating Control Bar (`Play`, `Replay`, `Follow`, `-`, `Fit`, `+`) และคีย์ลัด `P`, `R`, `F` `[Observed]`
3. **Simulated Live App Frame (10 UI Layouts)**: หน้าต่างเบราว์เซอร์จำลอง (`chips`, `kpi`, `columns`, `bars`, `table`, `grid`, `tree`, `line`, `form`, `lanes`) เปลี่ยนจาก skeleton เป็นข้อมูลจริงตาม query `[Observed]`
4. **B-Tree Index & Execution Diagnostics**: วาดต้นไม้ `orders_pkey` พร้อม hop path สีส้มและ leaf walk รวมถึง visual สำหรับ Scan, Hash Buckets, Window Frame และ Concurrency lanes `[Observed]`
5. **Cross-Highlight Result Set & SQL Execution Strip**: Hover แถวใน `Result set` ด้านขวาเพื่อเน้นแถวต้นทางบน Stage พร้อมแถบลำดับการทำงาน `FROM → JOIN → ... → LIMIT` ใต้โค้ด SQL `[Observed]`

## Resource ที่ต้องเตรียม

- **Fonts**: Self-hosted `Inter Variable` + `JetBrains Mono Variable` (WOFF2); ทดแทนด้วย Google Fonts หรือ system stack `[Observed]` / `[Inferred]`
- **Icons & Datasets**: ~150 inline SVG icons (ทดแทนด้วย `Lucide`/`Heroicons`), ไม่ใช้ `.glb`, Audio หรือ WASM; บทเรียนและ sample rows ฝังใน JS bundle (ทดแทนด้วยการแยก JSON/TS schema หรือ lazy-load `PGlite`/`sql.js` เฉพาะหน้า Practice) `[Observed]` / `[Inferred]`
- **Browser & Bundle**: ~245 KB initial transfer (7 requests); ต้องการเพียง Modern DOM + SVG + History API + Web Animations API + `ResizeObserver` `[Observed]`

## Sub-skills ที่แนะนำเมื่ออยากสร้างแนวนี้

- `lesson-architecture` — ออกแบบ 9 chapters / 278 steps schema, History API routing และ mental model 3 ชั้น (DB → Result → App)
- `viz-algorithm-and-data` — สร้าง Scene graph + keyframe diff renderer, 3D CSS row elevation, SVG Bezier join wires, B-tree index walk และ SQL tokenizer/execution order
- `ui-elements-and-design-system` — วาง Blueprint tokens, Pan/Zoom canvas + floating control bar, Cross-highlight result card, Simulated app templates และ `⌘K` search
- `assets-and-resources` — จัดการ fonts fallback, inline/Lucide icons, declarative dataset schema และทางเลือก WASM SQL engine สำหรับโหมดฝึกปฏิบัติ

## ความมั่นใจของข้อมูลและจุด `[Unknown]`

- **ระดับหลักฐาน**: ตรวจสอบจากการเรนเดอร์จริง 3 หน้า (`/app-db/1`, `/inner-join/2`, `/btrees/2`), telemetry, network log และสแกน 45 node kinds / 10 `uiLayout` ใน bundle `[Observed]`
- **จุด `[Unknown]` / ข้อจำกัด**:
  - ยังไม่ได้เปิดดูภาพเรนเดอร์ครบทุกบทเรียนจากทั้งหมด 57 เรื่อง `[Unknown]`
  - แท็บ `Practice`, `Cheatsheets`, `Challenges`, `Progress` ติด `data-soon` จึงยังไม่ทราบว่าอนาคตจะเพิ่ม WASM SQL engine หรือไม่ `[Unknown]`
