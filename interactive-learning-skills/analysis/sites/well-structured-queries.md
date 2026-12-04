# รายงานการวิเคราะห์เว็บ Interactive Learning: Well-Structured Queries (`well-structured-queries`)

- **URL เป้าหมาย**: `https://well-structured-queries.vercel.app/` `[Observed]`
- **ชื่อผลิตภัณฑ์ / ผู้สร้าง**: Well-Structured Queries โดย `@DilumSanjaya` `[Observed]`
- **วันที่วิเคราะห์**: 2026-12-04 `[Observed]`
- **ระดับความมั่นใจของหลักฐาน**:
  - `[Observed]` พบจริงจาก DOM telemetry, network log, screenshots (`/app-db/1`, `/inner-join/2`, `/btrees/2`) และ JS/CSS bundle
  - `[Inferred]` สรุปจากหลักฐานทางอ้อมพร้อมระบุเหตุผล
  - `[Unknown]` ยังไม่เปิดดูหรือตรวจสอบไม่ได้ครบทุกกรณี

---

## A. ภาพรวมและแนวทางการสอน

### 1. แนวคิดและรูปแบบการเรียนการสอน
- **Visual SQL Storytelling แบบ 3 ชั้นเชื่อมโยง (Database → Query Result → App)**: เว็บสอน SQL จำนวน **57 บทเรียน ใน 9 หมวด (Chapters) รวม 278 ขั้นตอน (Steps)** โดยเปิดหน้าแรก `/` แล้ว redirect/resolve มายัง `/app-db/1` ทันที `[Observed]`
- **Mental Model หลัก — "ดู SQL ทำงานจริง"**: แทนที่จะให้ผู้เรียนพิมพ์ SQL ลงใน console แล้วดูแค่ตารางผลลัพธ์ เว็บจำลองภาพทั้ง 3 ส่วนไว้เคียงข้างกันบนผืนผ้าใบ (pan & zoom canvas):
  1. **DATABASE**: แสดงตารางต้นทาง, แถวข้อมูล, key/foreign-key links, B-tree index (`orders_pkey`), หรือโครงสร้างภายใน `[Observed]`
  2. **QUERY RESULT**: แสดงตาราง `result` ที่กำลังถูกสร้างขึ้นทีละขั้น พร้อมการ์ดสรุปต้นทุน/ตัวชี้วัด (เช่น `work per lookup`: `index nodes read → 3`, `levels at 1M orders → 3`) `[Observed]`
  3. **APP**: หน้าต่างเบราว์เซอร์จำลอง (เช่น `shop.app/products`, `shop.app/admin/orders`, `bank.app/accounts`) แสดงผลกระทบของ query ที่มีต่อ UI จริง ตั้งแต่สถานะ skeleton loading, รายการการ์ด, KPI, กราฟแท่ง, ตาราง, ฟอร์ม ไปจนถึงค้นหาตาม order id `[Observed]`
- **Step-by-Step Guided Animation (ไม่ใช่ Free-Play SQL Sandbox)**: ทุกบทเรียนออกแบบเป็นลำดับขั้นตายตัว (เช่น 4–5 ขั้นต่อบทเรียน) แต่ละขั้นจะมีสถานะป้ายกำกับ (`CONCEPT`, `QUERY`, ฯลฯ), ข้อความอธิบายที่เชื่อมโยงสิ่งที่เห็นในไดอะแกรม, การ์ด `Result set` ด้านขวาที่ซิงก์กับการ์ดใน canvas, และแผง `SQL` ที่ไฮไลต์เฉพาะบรรทัดที่กำลังอธิบาย `[Observed]`
- **โครงสร้างหลักสูตร 9 หมวด (57 บทเรียน)**:
  1. `01. Tables & Queries` (8 บทเรียน) — ตั้งแต่สถาปัตยกรรม app-db, tables/rows, `SELECT`, `WHERE`, `ORDER BY & LIMIT`, `DISTINCT`, `NULL`, `CASE` `[Observed]`
  2. `02. Joins` (8 บทเรียน) — Keys, `INNER`, `LEFT`, `RIGHT & FULL OUTER`, `CROSS`, `Self join`, `LEFT JOIN` ที่พังเพราะ `WHERE`, `EXISTS` `[Observed]`
  3. `03. Aggregation` (8 บทเรียน) — Aggregates, dates, `GROUP BY`, row explosion, `WHERE vs HAVING`, `COUNT(*)` vs `COUNT(col)`, pivoting, ลำดับการทำงานของ query `[Observed]`
  4. `04. Subqueries, CTEs & Sets` (7 บทเรียน) — Subqueries, correlated, CTEs, recursive CTEs, views, `UNION`, `INTERSECT & EXCEPT` `[Observed]`
  5. `05. Window Functions` (6 บทเรียน) — Windows vs `GROUP BY`, `PARTITION BY`, ranking, Top N per group, running totals, `LAG & LEAD` `[Observed]`
  6. `06. Changing Data` (5 บทเรียน) — `INSERT/UPDATE/DELETE`, constraints, foreign keys & cascades, upserts, transactions `[Observed]`
  7. `07. Indexes & Performance` (5 บทเรียน) — Index basics, B-trees, composite indexes, index cost, query plan `[Observed]`
  8. `08. Databases in Real Apps` (5 บทเรียน) — SQL injection & parameters, N+1 queries, pagination, concurrency (`Two users at once`), live schema migration `[Observed]`
  9. `09. Designing Tables` (5 บทเรียน) — Normalization, 1:N & M:N, choosing keys, data types, denormalization `[Observed]`
- **แท็บเสริมที่ยังไม่เปิดใช้งาน (Coming Soon)**: เมนูบนมี `Learn` (ใช้งานจริง) ส่วน `Practice`, `Cheatsheets`, `Challenges` และ `Progress` มี attribute `data-soon` เมื่อคลิกจะแสดง Toast แจ้งเตือนแทนการสลับหน้า `[Observed]`

### 2. อัตลักษณ์ทางภาพ (Visual & Aesthetic Direction)
- **Architectural Blueprint / Paper Craft**: พื้นหลังสีครีมอบอุ่น (`--bg: #f3f0e9`, `--surface: #fbfaf6`) ตัดกับเส้นตารางกราฟ (`--grid`, `--grid-major`), กรอบการ์ดขอบคมหนาด้านล่างแบบ tactile card (`--edge: #1f1d1a`) และแถวข้อมูลที่ยกตัวขึ้น (elevation/3D-stepped shadow) เมื่อถูกเลือกหรือจับคู่ใน query (`Rows that find a partner rise up; rows that don't stay flat`) `[Observed]`
- **Color Coding เชิงความหมาย**: ใช้สีส้มคอรัล (`--a: #e8714f`) แทนตารางหลัก/โฟกัส, สีเขียวอมฟ้า (`--b: #2e9387`) แทนตารางที่ join/จับคู่, สีเหลืองอำพัน (`--c: #e0a030`) แทนชุดข้อมูลที่ 3, สีเขียว (`--ok: #3f9a62`) แทนสถานะสำเร็จ/matched key, และสีเทา (`--null: #9f998d`) แทน `NULL` หรือแถวที่ถูกคัดออก `[Observed]`
- **Dual Theme & Responsive**: รองรับ Light/Dark mode (`[data-theme="dark"]`) และปรับ layout บนมือถือ (`<= 860px`) โดยเรียง Canvas Stage ไว้บนสุด ตามด้วย Step Timeline และเนื้อหา/โค้ดด้านล่าง `[Observed]`

---

## B. Tech stack และสถาปัตยกรรม

### 1. Frontend Stack และ Build Tooling
- **Build & Bundler**: **Vite** (พบ `hasVite: true` และ `__vite__mapDeps` ใน main bundle) โดย compile ออกมาเป็น single entry JS (`index-CfNQlW8N.js`, ~393 KB uncompressed / ~130 KB transfer) และ CSS 1 ไฟล์ (`index-BppmqLjf.css`, ~59.5 KB uncompressed / ~14.4 KB transfer) `[Observed]`
- **UI Framework**: **Zero-Framework Vanilla JS/TS** — ไม่มี React, Vue, Svelte หรือ Solid (`hasReactRootKey: false`, ไม่พบ framework runtime ใน bundle) สร้าง DOM ผ่าน template string (`innerHTML`), `document.createElement` / `document.createElementNS`, และจัดการ event ด้วย delegated listeners บน container หลัก `[Observed]`
- **CSS Compiler**: **Lightning CSS** — พบ `--lightningcss-light` และ `--lightningcss-dark` ใน computed CSS variables และ media queries แบบ range syntax (`width<=1500px`, `width<=860px`) โดยไม่ได้ใช้ Tailwind CSS (`hasTailwindIndicators: false`) `[Observed]`
- **SQL Engine และ Code Editor**:
  - **ไม่มี SQL Engine ในเบราว์เซอร์ / ไม่มี WASM / ไม่มี Web Workers**: ตรวจไม่พบ `sql.js`, `PGlite`, `DuckDB`, `alasql`, `.wasm`, `WebAssembly` หรือ `Worker` ใน bundle และ network (`workersCaptured: []`) `[Observed]`
  - **ไม่มี CodeMirror หรือ Monaco**: ตรวจพบ `codemirrorCount: 0`, `monacoCount: 0` `[Observed]`
  - **วิธีทำงานจริง**: โค้ด SQL ของทุกบทเรียนถูก author ล่วงหน้าไว้ในโครงสร้างบทเรียน แล้วใช้ **Lightweight Keyword Tokenizer** (อิง `Set` ของ SQL keywords เช่น `SELECT`, `FROM`, `INNER`, `JOIN` ฯลฯ) แปลงเป็น HTML `<span>` พร้อมเลขบรรทัดและแถบไฮไลต์ `.hl-band` แบบ read-only `[Observed]`
- **Visualization & Animation Engine**:
  - **Custom Declarative Scene Graph & Keyframe Diffing Renderer**: ผสม **HTML/CSS DOM nodes** (`<div class="n">`) สำหรับตาราง, แถว 3D, การ์ดแอป และ B-tree nodes เข้ากับ **SVG overlay layer** (`svg.sc-links` ขนาด `1060×775` ในตัวอย่างที่ตรวจ) สำหรับเส้นโค้ง Bezier, ลูกศร, และจุดเชื่อมต่อ `[Observed]`
  - **Animation Primitives**: ใช้ **Web Animations API (`element.animate`)** (6 จุด), **`requestAnimationFrame`** (15 จุด สำหรับ pan/zoom camera interpolation และ timeline playback), และ **CSS `@keyframes`** 9 ชุด (`rr-flash`, `lk-flow`, `pop-in`, `fill-in`, `gh-shake`, `row-tug`, `visit-a`, `visit-b`, `bar-grow`) `[Observed]`
  - **Accessibility & Motion**: มี CSS `@media (prefers-reduced-motion: reduce)` 2 rules สำหรับปิด/ลด animation `[Observed]`

### 2. Routing, Persistence และ i18n
- **Client-Side Routing**: ใช้ **History API** (`history.pushState` / `replaceState`, ฟัง `popstate` และ `hashchange`) รูปแบบ URL `/:lessonId/:step` (1-indexed บน URL, 0-indexed ใน internal state) `[Observed]`
- **Client-Side Persistence**: ใช้ `localStorage` prefix `vsql:*` เก็บสถานะธีม, ภาษา และความก้าวหน้าของผู้เรียน `[Observed]`
- **i18n Dynamic Chunks**: รองรับ **21 ภาษา** (`EN` เป็นค่าเริ่มต้นใน main bundle + 20 ไฟล์ chunk ที่โหลดแบบ dynamic `import()` ได้แก่ `es`, `pt`, `fr`, `it`, `de`, `nl`, `pl`, `tr`, `id`, `vi`, `el`, `uk`, `ru`, `zh-Hans`, `zh-Hant`, `ja`, `ko`, `hi`, `ar`, `he`) ร่วมกับ `patterns-BWNGy5xS.js` สำหรับ regex template substitution ของข้อความ UI `[Observed]`
- **Hosting**: Static SPA บน **Vercel** (ไม่มี custom COOP/COEP headers เนื่องจากไม่ใช้ `SharedArrayBuffer` หรือ WASM) `[Observed]`

---

## C. รายการ UI element (Element Inventory)

| element | หน้าที่ | ตำแหน่ง/หน้าที่พบ | ทำงานอย่างไร (event/state) | ทำซ้ำได้ยากแค่ไหน (ง่าย/กลาง/ยาก) |
|---|---|---|---|---|
| **Brand Logo & Top Nav Tabs** | แสดงโลโก้กลับหน้าแรก + สลับโหมด (`Learn`, `Practice`, `Cheatsheets`, `Challenges`, `Progress`) | Top Header บนทุกหน้า (`desktop` แถวเดียว, `mobile` พับปุ่ม `Practice..Progress` ซ่อน/ย่อ) `[Observed]` | `Learn` นำทางไปบทเรียน; แท็บที่มี `data-soon` คลิกแล้วเรียก Toast แจ้งฟีเจอร์กำลังพัฒนา `[Observed]` | ง่าย |
| **Command Search Button & Modal (`⌘ K` / `/`)** | เปิดหน้าต่างค้นหาบทเรียน, SQL clauses และคำสำคัญ | Top Header ขวา (`role="dialog"`) `[Observed]` | คลิกหรือกด `Cmd/Ctrl+K` หรือ `/` เปิด dialog, พิมพ์ filter ใน `<input>`, กด `↑`/`↓`/`PageDown`/`Enter`/`Escape` เลือกและนำทาง `[Observed]` | กลาง |
| **Language Selector Dropdown** | สลับภาษา UI 21 ภาษา (รวม RTL `AR`/`HE`) | Top Header ขวา (`EN ⌄`) `[Observed]` | คลิกเปิดเมนู `menuitemradio` 21 รายการ, เลือกแล้ว dynamic `import()` chunk ภาษา + `patterns` แล้ว re-render และบันทึกลง `localStorage` `[Observed]` | กลาง |
| **Theme Toggle Button** | สลับ Light / Dark mode | Top Header ขวา (ไอคอนพระจันทร์/พระอาทิตย์) `[Observed]` | คลิกสลับ `data-theme="dark"` บน `<html>`, อัปเดตไอคอน และบันทึกใน `localStorage` (`vsql:theme`) `[Observed]` | ง่าย |
| **Course Pill & Curriculum Drawer** | แสดงหมวด+ชื่อบทเรียนปัจจุบัน (`02 Joins › INNER JOIN`) และเปิด/ปิดสารบัญ 9 หมวด 57 บทเรียน | มุมซ้ายบนของ Stage + Overlay Drawer ด้านซ้าย `[Observed]` | คลิก `#course-pill` หรือกด `[` เปิด/ปิด Drawer, คลิกหมวด (`data-chap`) เพื่อพับ/กาง accordion และคลิกลิงก์บทเรียนเพื่อ `pushState` `[Observed]` | กลาง |
| **Interactive Pan & Zoom Canvas** | พื้นที่แสดงไดอะแกรม 3 โซน (`DATABASE`, `QUERY RESULT`, `APP`) พร้อมลาก-ซูม | พื้นที่ Stage หลักซ้าย-กลาง `[Observed]` | ฟัง `pointerdown`/`pointermove`/`pointerup` เพื่อ pan, `wheel` เพื่อ zoom, `dblclick` หรือปุ่ม `F` เพื่อ fit-to-view ผ่าน rAF `[Observed]` | กลาง–ยาก |
| **Stage Floating Control Bar** | ควบคุมการเล่นอัตโนมัติ, เล่นซ้ำขั้นเดิม, follow camera และซูม (`Play`, `Replay`, `Follow`, `-`, `Fit`, `+`) | มุมขวาล่างของ Stage (`data-z="play/replay/follow/out/fit/in"`) `[Observed]` | กด `P` toggle autoplay timer ข้าม step; กด `R` replay animation ของ step ปัจจุบัน; `in/out/fit` ปรับ zoom matrix `[Observed]` | กลาง |
| **Bottom Step Timeline Strip** | แสดงลำดับขั้นตอนทั้งหมดในบทเรียน (`1 ... 5`) พร้อมปุ่มเลื่อนซ้าย/ขวา | ขอบล่างของ Stage `[Observed]` | คลิก `[data-step]` หรือกดลูกศร `←`/`→` เพื่อเปลี่ยน `Z.step`, อัปเดต URL และ trigger scene diff transition `[Observed]` | ง่าย |
| **Legend Chip Bar** | อธิบายความหมายสีตารางและสถานะแถวที่ถูกเลือก (เช่น `customers`, `orders`, `picked by query`) | มุมขวาบนของ Stage `[Observed]` | Render ตามรายชื่อตารางและโทนสีใน schema ของบทเรียนนั้น `[Observed]` | ง่าย |
| **Narrative & Step Navigation Card** | อธิบายแนวคิดของขั้นปัจจุบัน (`STEP 2 / 5`, badge, body, ปุ่ม `Back` / `Next`) | Sidebar ขวาบน `[Observed]` | อัปเดตข้อความจาก `lesson.steps[step]`; ปุ่ม `Back`/`Next` เรียกเปลี่ยน step `[Observed]` | ง่าย |
| **Live Result Set Card** | แสดงตารางผลลัพธ์จริงขนาดย่อ (`NAME CITY ITEM TOTAL`) พร้อม badge สถานะ (`no query`, `not run yet`, `1 row`) | Sidebar ขวากลาง `[Observed]` | เมื่อมีแถวผลลัพธ์ ฟัง `pointerover`/`pointerleave` บน `.rr[data-key]` เพื่อ cross-highlight แถวต้นทางใน Stage `[Observed]` | กลาง |
| **SQL Code & Execution Order Card** | แสดงโค้ด SQL ไฮไลต์สี + แถบไฮไลต์บรรทัด + สถานะ `Runs as` + แถบลำดับการทำงาน (`FROM JOIN ... LIMIT`) | Sidebar ขวาล่าง `[Observed]` | ไฮไลต์บรรทัดตามข้อมูล step, ระบุ dialect `postgres`, และไฮไลต์ clause ใน pipeline bar ตาม step ปัจจุบัน `[Observed]` | กลาง |

---

## D. รูปแบบ Visualization (Visualization Catalog)

จากการตรวจสอบ DOM, screenshots ของ 3 บทเรียน และโครงสร้าง scene node 45 ชนิด (`kind`) รวมถึง `uiLayout` 10 ชนิดใน bundle สามารถจัดหมวด Visualization ได้ดังนี้:

| ชื่อ | แนวคิดที่สื่อ | วิธี render (SVG/canvas/WebGL/DOM) | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
|---|---|---|---|---|---|---|---|
| **1. โครงสร้างตาราง & 3D Row Elevation** (`slab`, `row`, `cell`, `hcell`, `cut`) | โครงสร้างตาราง, การคัดกรอง (`WHERE`), และการแยกแถวที่เข้าเงื่อนไข vs ถูกทิ้ง | HTML/CSS DOM (`div.n`) ใช้ CSS shadow/offset จำลองความหนา 3D ของแถวที่ยกตัวขึ้น `[Observed]` | Schema ของตาราง (ชื่อคอลัมน์, ความกว้าง, โทนสี `--a`/`--b`) + row key และ active/matched state `[Observed]` | เปลี่ยน Step, Hover บนแถวหรือ Result Set เพื่อเน้นกลุ่ม row ที่สัมพันธ์กัน `[Observed]` | CSS transitions + keyframe `pop-in`, `row-tug`, `rr-flash` เมื่อเปลี่ยน step หรือกด Replay (`R`) `[Observed]` | เลือก Step / Play / Replay (ไม่เปิดให้แก้ค่าใน cell เอง) `[Observed]` | ใช้ CSS transform (`translateY`) + box-shadow/pseudo-border เพื่อสร้างความลึกแทน 3D WebGL ทำให้คมชัดและรองรับ responsive ง่าย |
| **2. Join & Relationship Bezier Links** (`sc-links`, `fk`, `match`, `wire`, `ptr`, `reach`) | การจับคู่คีย์ (`INNER`/`LEFT`/`FULL JOIN`), Foreign Key, Self Join, และ Correlated Subquery | Full-canvas SVG overlay (`svg.sc-links`) วาด `<path>` เส้นโค้ง Bezier + `<circle>` จุดปลายสาย และ `<g>` จัดกลุ่ม `[Observed]` | คู่ `sourceKey → targetKey` ที่คำนวณไว้ต่อ step พร้อมพิกัด bounding box ของแถวใน Stage `[Observed]` | Hover แถว/สายเชื่อมเพื่อเน้นคู่ที่ match (`_hover(groups)`), เปลี่ยน Step เพื่อดูสายโผล่/หาย `[Observed]` | CSS stroke-dashoffset / `@keyframes lk-flow` + Web Animations API (`element.animate`) `[Observed]` | เลือก Step, Zoom/Pan เข้าไปดูสายเชื่อม, Replay `[Observed]` | คำนวณ anchor `(x, y)` จากพิกัด logical layout ของ scene graph แทนการอ่าน DOM rect ตลอดเวลาเพื่อลด layout thrashing |
| **3. B-Tree Index & Leaf Walk** (`btnode`, `btedge`, `btsib`, `btpath`, `btwalk`) | โครงสร้าง B-tree (root, internal, leaf), การกระโดดค้นหา $O(\log N)$ และการเดินตาม leaf สำหรับ range scan | ผสม DOM nodes สำหรับกล่อง key ของ B-tree กับ SVG paths สำหรับกิ่งเชื่อม (`btedge`), เส้นทางค้นหาสีส้ม (`btpath`), และลูกศรเดินใบ (`btwalk`) `[Observed]` | โครงสร้างต้นไม้ `orders_pkey` (18 keys), path nodes ที่ถูกเยี่ยมชม, และจำนวน hops `[Observed]` | เปลี่ยน Step เพื่อดูลำดับจาก root → internal → leaf (เช่น 3 hops ถึง key 114) หรือกด Replay `[Observed]` | ไฮไลต์ path สีส้มวิ่งตามลำดับ hop, `@keyframes visit-a`/`visit-b` เน้น node ที่ถูกอ่าน `[Observed]` | เลือก Step / Autoplay / Replay `[Observed]` | แยก layer ของ node boxes (HTML) และ edges (SVG) โดยใช้ระบบพิกัดเดียวกันบน zoomable viewport |
| **4. Simulated Live App Frame** (`uiLayout`: `chips`, `kpi`, `columns`, `bars`, `table`, `grid`, `tree`, `line`, `form`, `lanes`) | ผลลัพธ์ของ SQL เมื่อถูกนำไป render จริงในแอปพลิเคชัน (เช่น loading state, admin list, order lookup, bank balance KPI) | HTML/CSS DOM จำลองหน้าต่างเบราว์เซอร์ (`shop.app/...`) พร้อม traffic lights, URL bar, filter chips, skeleton rows, หรือ mini-chart `[Observed]` | Callback `app({ rows, ready, opts })` ของแต่ละบทเรียนที่รับผลลัพธ์ query ในขั้นนั้นมาสร้าง UI config `[Observed]` | สังเกตการเปลี่ยนจาก skeleton (`waiting for data…`) เป็นข้อมูลจริงเมื่อ query ทำงาน; hover item ซิงก์กับแถวตาราง `[Inferred]` | `fill-in`, `pop-in`, `bar-grow` และแถบ status bubble เหนือหน้าต่างแอป (`nothing loaded yet`, `1 order`) `[Observed]` | เปลี่ยนผ่าน Step เพื่อดูวงจร request → query → UI update `[Observed]` | ออกแบบ Component Registry ของ UI template 10 แบบที่รับ `rows` ชุดเดียวกัน ช่วยลดการเขียน UI ซ้ำใน 57 บทเรียน |
| **5. Query Execution & Diagnostic Slabs** (`scan`, `lookup`, `probe`, `pband`, `buckets`, `range`, `wframe`, `packet`, `query`, `trace`) | ขั้นตอนภายใน engine: Sequential Scan, Partition/Window frame, Hash Buckets, Locking/Concurrency (`Two users at once`), และ Execution Plan (`pnode`) | DOM containers (`slab`, `zone`, `band`, `buckets`) + SVG connector wires + badges (`cnt`, `pill`, `dot`) `[Observed]` | Metadata ของแต่ละ step เช่น จำนวน rows scanned, window frame bounds, หรือ lock timeline `[Observed]` | เปลี่ยน Step, Hover ตรวจกลุ่มที่เกี่ยวข้อง, Pan/Zoom `[Observed]` | `gh-shake` (เตือน error/conflict), `cursor`/`probe` เคลื่อนที่ผ่านแถว, `packet` วิ่งตาม `wire` `[Observed]` | เลือก Step / Play / Replay `[Observed]` | สร้าง scene diff engine ที่ระบุ stable `data-key` ให้ทุก node เพื่อให้เปลี่ยนสถานะระหว่าง step ได้ลื่นไหล |
| **6. SQL Execution Order & Clause Highlighter** (Sidebar SQL Panel + Pipeline Strip) | ความต่างระหว่างลำดับการเขียน SQL กับลำดับการทำงานจริง (`FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`) | HTML/CSS code block พร้อม regex/keyword highlighter + `.hl-band` overlay + pill strip ด้านล่างสุด `[Observed]` | Code string ของ query, เลขบรรทัดที่ active, และสถานะ pipeline phase ของ step `[Observed]` | อ่านประกอบ Stage, เปลี่ยน Step เพื่อดู highlight บรรทัดและ phase เปลี่ยนตาม `[Observed]` | Transition ของแถบ `.hl-band` และสี pill บน execution order strip `[Observed]` | เลือก Step เท่านั้น (แก้ไขโค้ดไม่ได้) `[Observed]` | ใช้ CSS absolute positioning `.hl-band` ย้ายตำแหน่ง `top`/`height` แทนการ re-render DOM โค้ดใหม่ทั้งหมด |

---

## E. ทรัพยากรที่ต้องเตรียม (Resource Requirements)

### 1. Assets, Fonts, Icons และ Datasets
- **Fonts**: `Inter Variable` (48.6 KB WOFF2) และ `JetBrains Mono Variable` (40.7 KB WOFF2) โหลดแบบ self-hosted จาก `/assets/` `[Observed]`
- **Icons**: Inline SVG icons (`class="ico"`, ขนาด 11–16px) จำนวน ~150 SVGs ในหน้าเดียว สร้างผ่าน helper function ใน JS ไม่ได้พึ่งไอคอน library ภายนอก `[Observed]`
- **Images / 3D Models / Audio / WASM**: ไม่พบไฟล์รูปภาพประกอบบทเรียน (มีเพียง `favicon.svg` 602 B, `icon-192.png` 6.4 KB และ `og/well-structured-queries.jpg` ใน meta tags), ไม่มีโมเดล 3D (`.glb`/`.gltf`), ไม่มี Audio/WebAudio (`audioConstructed: false`), และไม่มี WASM `[Observed]`
- **Datasets & Content**: ข้อมูลจำลองทั้งหมด (เช่น `products`, `customers`, `orders`, `accounts`, `orders_pkey`) และบทเรียนทั้ง 57 เรื่อง (278 steps) ฝังอยู่ใน JS bundle ไม่ได้ดึงจาก dataset ภายนอก `[Observed]`
- **วิธีสร้างทดแทนเมื่อไม่มีของจริง**:
  - **Fonts**: ใช้ Google Fonts (`Inter` + `JetBrains Mono`) หรือ system UI/monospace stack แทนได้ทันที `[Inferred]`
  - **Icons**: ใช้ชุดไอคอน Open Source เช่น `Lucide` หรือ `Heroicons` (MIT License) แทน custom inline SVG `[Inferred]`
  - **Lesson Data & Datasets**: ออกแบบเป็น JSON/TS schema แยกไฟล์ตามบทเรียน (schema tables + sample rows + step states) แทนการ hardcode รวมในไฟล์เดียวเพื่อให้แก้ไขและแปลภาษาง่ายขึ้น `[Inferred]`
  - **หากต้องการต่อยอดให้รัน SQL จริงในโหมด Practice**: สามารถเพิ่ม `PGlite` (Postgres in WASM) หรือ `sql.js` (SQLite WASM) เฉพาะหน้า Practice ด้วย lazy-load เพื่อไม่ให้กระทบขนาด bundle หน้าแรก `[Inferred]`

### 2. ข้อกำหนดของ Browser และ Network
- **API keys / Env vars**: ไม่ต้องใช้ (เป็น static client-side app ล้วน) `[Observed]`
- **Browser Requirements**: เบราว์เซอร์สมัยใหม่ที่รองรับ ES Modules, History API, CSS Custom Properties, SVG, `ResizeObserver`, และ Web Animations API; **ไม่ต้องการ** WebGL2, WebAudio, หรือ `COOP`/`COEP` headers `[Observed]`
- **ขนาด Bundle และ Performance**:
  - Initial load บนหน้าแรกมีเพียง 7 requests รวม transfer size ประมาณ **~245 KB** (`133.3 KB` JS + `14.7 KB` CSS + `89.3 KB` fonts + อื่นๆ) โหลดเสร็จเร็วมาก (~80–136 ms per asset) `[Observed]`
  - เนื่องจากเป็น static DOM + SVG (ไม่มี WebGL/Canvas 60fps loop ตลอดเวลา และไม่มี WASM compilation) ทำให้กิน CPU/RAM ต่ำและลื่นไหลแม้บนอุปกรณ์มือถือ `[Inferred]`

---

## F. ข้อมูลสำหรับสร้างซ้ำ

### 1. โครงสร้างโปรเจกต์ขั้นต่ำที่แนะนำ
```text
well-structured-queries-clone/
├── index.html                 # Shell + theme preload script (prevent FOUC)
├── src/
│   ├── styles/
│   │   ├── tokens.css         # CSS variables (Light/Dark, --a/--b/--c, grid)
│   │   ├── layout.css         # Topbar, Split Stage/Sidebar, Mobile responsive
│   │   └── scene.css          # 3D row elevation, SVG links, keyframes
│   ├── engine/
│   │   ├── scene-graph.ts     # Declarative node kinds (slab, row, btnode, app)
│   │   ├── keyframe-diff.ts   # Diff state ระหว่าง step + Web Animations API
│   │   ├── pan-zoom.ts        # Pointer drag, wheel zoom, fit-to-view (rAF)
│   │   └── sql-highlight.ts   # Lightweight SQL keyword tokenizer + .hl-band
│   ├── data/
│   │   ├── chapters.ts        # โครงสร้าง 9 chapters / 57 lessons
│   │   └── lessons/*.ts       # Schema, sample rows, app renderer, steps[]
│   ├── ui/
│   │   ├── topbar.ts          # Nav, Search modal (Cmd+K), Lang menu, Theme
│   │   ├── drawer.ts          # Accordion syllabus + progress badge
│   │   ├── sidebar.ts         # Narrative card, Result set (hover sync), SQL card
│   │   └── app-templates.ts   # 10 simulated app UI layouts (table, kpi, etc.)
│   └── main.ts                # History API router (/:id/:step) + localStorage
```
*(โครงสร้างแนะนำเพื่อการสร้างซ้ำจากสถาปัตยกรรมที่ตรวจพบ)* `[Inferred]`

### 2. ลำดับการสร้างที่แนะนำ
1. **Design Tokens & Split Layout**: ตั้งค่าสีกระดาษ/dark mode, grid background, top bar, stage และ right sidebar พร้อม History routing (`/:lesson/:step`)
2. **Pan/Zoom Viewport & SQL Highlighter**: สร้าง viewport wrapper ที่รองรับ drag/wheel/fit และแผง SQL read-only ที่มี line highlight + execution order bar
3. **Core Scene Primitives (Tables + 3D Rows + SVG Bezier Links)**: สร้างตัว render ตาราง, แถวแบบยกตัวได้, และ SVG overlay ที่ลากเส้นเชื่อมระหว่าง key ของสองตารางได้แม่นยำ
4. **Simulated App Panel Registry**: สร้าง UI templates พื้นฐาน (loading skeleton, cards, table, lookup input, KPI) ที่รับ rows มาแสดงผลอัตโนมัติ
5. **Step Diff Engine & Hover Sync**: ทำระบบเทียบ state ระหว่าง step (เข้า/ออก/ย้าย/ยกตัว) และการ hover ข้ามแผงระหว่าง Result Set กับ Stage
6. **Specialized Visualizers**: ต่อยอด B-tree renderer, Query Plan tree, Hash buckets และ Concurrency lanes ตามความจำเป็นของบทเรียนขั้นสูง
7. **Curriculum Drawer, Search (`⌘ K`), และ i18n**: เพิ่มสารบัญ, modal ค้นหา และระบบแปลภาษาแบบ lazy-load

### 3. ความเสี่ยงและจุดที่ซับซ้อนที่สุด
- **การคำนวณพิกัด SVG Links ให้ตรงกับ HTML Nodes เมื่อ Pan/Zoom และเปลี่ยน Step**: เพราะตัวตารางเป็น HTML DOM (`div`) ส่วนเส้นเชื่อม/B-tree edges เป็น `svg.sc-links` ต้องคำนวณพิกัดบน logical coordinate system เดียวกันก่อนคูณ transform matrix ไม่เช่นนั้นเส้นจะเบี้ยวเมื่อย่อ/ขยายหรือเปลี่ยนขนาดหน้าจอ `[Inferred]`
- **Scene Diffing Animation ระหว่าง Step ที่โครงสร้างเปลี่ยนมาก**: เช่น จากตาราง 2 ใบ กลายเป็นตารางผลลัพธ์รวม หรือแถวที่ถูก filter หายไป/แยกกลุ่ม ต้องจัดการ lifecycle ของ node ที่เข้าใหม่ (`enter`), คงอยู่ (morph/move), และออก (`exit`) ให้สัมพันธ์กับ `prefers-reduced-motion` `[Inferred]`
- **การ Author เนื้อหา 57 บทเรียน (278 ขั้นตอน) ให้ตรงกับพฤติกรรม SQL จริง**: เนื่องจากเว็บไม่ได้รัน SQL engine จริงในโหมด Learn ผู้สร้างต้องรับประกันความถูกต้องของผลลัพธ์, จำนวน row, และ edge cases (เช่น `NULL`, row explosion, B-tree split) ในข้อมูลของทุก step ด้วยตนเอง `[Inferred]`

### 4. ระดับความยากรวม
- **ระดับความยาก: กลาง–สูง (Medium–Hard)** — ส่วน UI shell, SQL highlighter, และ routing ทำได้ไม่ยาก แต่หัวใจของความประณีตคือ **Custom Scene Graph + Keyframe Diff Engine** และ **Curated Visual Choreography** ทั้ง 278 ขั้นตอนที่ทำให้ Database, Result Set, App UI และ Code เคลื่อนไหวสอดคล้องกันอย่างลื่นไหล `[Inferred]`

---

## G. ภาคผนวก

### 1. URLs ที่เปิดตรวจสอบ
- `https://well-structured-queries.vercel.app/` (redirect/resolve เป็น `/app-db/1` — Chapter 01, Lesson 1, Step 1/5) `[Observed]`
- `https://well-structured-queries.vercel.app/inner-join/2` (Chapter 02, `INNER JOIN`, Step 2/5) `[Observed]`
- `https://well-structured-queries.vercel.app/btrees/2` (Chapter 07, `B-trees`, Step 2/4) `[Observed]`

### 2. Screenshots และ Telemetry ใน `interactive-learning-skills/analysis/evidence/well-structured-queries/`
- `desktop-home.png` (1440×900, `/app-db/1`)
- `mobile-home.png` (390×844 DPR 2, `/app-db/1`)
- `lesson-desktop-home.png` (1440×900, `/inner-join/2`)
- `lesson2-desktop-home.png` (1440×900, `/btrees/2`)
- `telemetry.json`, `network-resources.json`, `lesson-telemetry.json`, `lesson-network-resources.json`, `lesson2-telemetry.json`, `lesson2-network-resources.json`

### 3. Network Resources สำคัญ (หน้าแรก `/app-db/1`)
- `https://well-structured-queries.vercel.app/assets/index-CfNQlW8N.js` (`application/javascript`, transfer `133,316 B`, decoded `402,097 B`) `[Observed]`
- `https://well-structured-queries.vercel.app/assets/index-BppmqLjf.css` (`text/css`, transfer `14,723 B`, decoded `60,941 B`) `[Observed]`
- `https://well-structured-queries.vercel.app/assets/inter-latin-wght-normal-Dx4kXJAl.woff2` (`font/woff2`, transfer `48,556 B`) `[Observed]`
- `https://well-structured-queries.vercel.app/assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2` (`font/woff2`, transfer `40,704 B`) `[Observed]`
- Dynamic chunks ที่อ้างอิงใน `__vite__mapDeps` (ไม่โหลดจนกว่าจะสลับภาษา): 20 ไฟล์ภาษา (`es`, `pt`, `fr`, `it`, `de`, `nl`, `pl`, `tr`, `id`, `vi`, `el`, `uk`, `ru`, `zh-Hans`, `zh-Hant`, `ja`, `ko`, `hi`, `ar`, `he`) + `assets/patterns-BWNGy5xS.js` `[Observed]`

### 4. ข้อจำกัด / Unknowns
- **พอร์ต CDP ระหว่างเก็บหลักฐาน**: พอร์ต `9222` ถูก Google Chrome ที่รันอยู่ก่อนหน้า (PID 2579) ใช้งานอยู่ จึงรัน `inspect-site.mjs` บนพอร์ต `9228` แทน `[Observed]`
- **การทดสอบ Interactive Runtime ครบทุกบทเรียน**: เปิดตรวจแบบ rendered จริง 3 หน้า (`/app-db/1`, `/inner-join/2`, `/btrees/2`) และตรวจโครงสร้าง `kind`/`uiLayout` จาก bundle โดยยังไม่ได้คลิกเปิดดูทุกบทเรียนจากทั้งหมด 57 เรื่อง `[Unknown]`
- **เนื้อหาของฟีเจอร์ `Practice`, `Cheatsheets`, `Challenges`, `Progress`**: ในเวอร์ชันปัจจุบันแท็บเหล่านี้ติด `data-soon` จึงยังไม่สามารถประเมินสถาปัตยกรรมจริงในอนาคตได้ (เช่น จะเพิ่ม WASM SQL engine หรือไม่) `[Unknown]`
