# รายงานการวิเคราะห์เว็บ Interactive Learning: Algo Lab (`byte-sized-algorithms`)

- **URL เป้าหมาย**: `https://byte-sized-algorithms.vercel.app/` `[Observed]`
- **ชื่อผลิตภัณฑ์ / ผู้สร้าง**: Algo Lab โดย `@DilumSanjaya` `[Observed]`
- **วันที่วิเคราะห์**: 2026-12-04 `[Observed]`
- **ระดับความมั่นใจของหลักฐาน**:
  - `[Observed]` พบจริงจาก DOM telemetry, network log, screenshots และ JS/CSS bundle
  - `[Inferred]` สรุปจากหลักฐานทางอ้อมพร้อมระบุเหตุผล
  - `[Unknown]` ยังไม่เปิดดูหรือตรวจสอบไม่ได้ครบทุกกรณี

---

## A. ภาพรวมและแนวทางการสอน

### 1. แนวคิดและรูปแบบการเรียนการสอน
- **Courseware เชิงภาพแบบ Step-by-Step Walkthrough**: เว็บนำเสนอเนื้อหา Data Structures และ Algorithms จำนวน **86 บทเรียน** แบ่งเป็น **14 หมวด (Modules)** ตั้งแต่ Foundations, Arrays & Strings, Linked Lists, Stacks & Queues, Hashing, Trees, Heaps, Graphs, Sorting & Searching, Greedy, Backtracking, Dynamic Programming, Bit Manipulation ไปจนถึง Hard Problems `[Observed]`
- **Progressive Visual Storytelling (ไม่เน้น Free-Play Sandbox)**: ทุกบทเรียนถูกออกแบบเป็นลำดับขั้นตอนตายตัว (curated discrete steps เช่น 5–7 ขั้นต่อบทเรียน) โดยผู้เรียนกด `Next` / `Back`, คลิกจุดบน Step Timeline ด้านล่าง หรือกดปุ่มลูกศร `←` / `→` เพื่อขยับทีละขั้น แต่ละขั้นจะเปลี่ยนสถานะของไดอะแกรม Isometric SVG, ไฮไลต์บรรทัดใน Pseudocode, และอัปเดตการ์ดสรุปตัวเลข/สถานะ (State Readout Card) ไปพร้อมกัน `[Observed]`
- **โครงสร้างการอธิบายแบบ 3 ชั้นต่อ 1 ขั้น**:
  1. **Visual Stage (กลางจอ)**: ไดอะแกรม Isometric 2.5D บนพื้นตารางสี่เหลี่ยมขนมเปียกปูน แสดงโครงสร้างข้อมูลและอนุภาค/ลูกปัด (beads) วิ่งตามเส้นทาง `[Observed]`
  2. **Narrative & Callout Card (ขวาบน)**: แสดงเลขขั้น (`STEP 1 / 7`), ป้ายประเภทขั้น (`CONCEPT`, `PROBLEM`, `IDEA`, `GROW` ฯลฯ), ข้อความอธิบายสั้นกระชับ และกล่อง Notice/Rule of thumb/Cost `[Observed]`
  3. **Code & Live State Readout (ขวาล่าง)**: แผง `Pseudocode` พร้อมเลขบรรทัดและไฮไลต์เฉพาะบรรทัดที่สัมพันธ์กับขั้นนั้น (สังเกตจากโครงสร้าง `lines` ใน schema ของแต่ละ step) คู่กับการ์ดแสดงสถานะปัจจุบันของอัลกอริทึม เช่น `Steps taken`, `Waiting their turn` (Queue/Finished), หรือ `The work` (จำนวน item ที่ย้ายและระดับการแบ่ง) `[Observed]`
- **ฟีเจอร์เสริมและส่วนที่ยังไม่เปิดใช้งาน (Coming Soon)**:
  - เมนูด้านบนมี 5 รายการ (`Learn`, `Practice`, `Cheatsheets`, `Challenges`, `Progress`) โดยในเวอร์ชันที่ตรวจพบมีเพียง `Learn` ที่ใช้งานได้จริง ส่วน `Practice`, `Cheatsheets`, `Challenges`, และ `Progress` ถูกกำหนดค่าเป็น `soon` และแสดง toast แจ้งว่ากำลังจะมาเร็วๆ นี้เมื่อกด `[Observed]`
  - มี Progress Bar มุมซ้ายล่างที่นับจำนวนบทเรียนที่เปิดจบครบขั้นแล้ว (`algolab:done`) และจำบทเรียนล่าสุด (`algolab:recent`) ใน `localStorage` `[Observed]`

### 2. อัตลักษณ์ทางภาพ (Visual & Aesthetic Direction)
- **Tactile Paper & Architectural Blueprint**: ใช้โทนสีกระดาษอุ่น (`--page: #f7f4ee`, `--paper-raised: #f9f7f2`) ผสม SVG fractalNoise grain overlay (`data:image/svg+xml` + `--grain-blend: multiply`), เส้นกรอบบางคม (`#dfdbd2`), และสีเน้น Coral (`#e2705a`) สำหรับสถานะ active, ปุ่มหลัก, และลายแรเงาเส้นทแยงบนด้านข้างของบล็อก Isometric `[Observed]`
- **Dark / Light Theme + Responsive Viewport**: รองรับสลับโหมดสว่าง/มืด (`data-theme="dark"`, `algolab:theme`) และปรับ layout บนมือถือเป็นแนวตั้ง (Drawer sidebar + Stage + Narrative card + Sticky bottom bar Back/Next) `[Observed]`

---

## B. Tech stack และสถาปัตยกรรม

### 1. Frontend Stack และ Build Tooling
- **Build & Bundler**: **Vite + Rolldown** (พบ `__vite__mapDeps` อ้างอิง `assets/rolldown-runtime-DK3Fl9T5.js` และ `hasVite: true` ใน telemetry) `[Observed]`
- **UI Framework**: **Zero-Framework Vanilla TypeScript / JavaScript** — ไม่พบ React, Vue, Svelte หรือ Solid runtime ใน bundle ใช้การสร้าง DOM ด้วย template string (`innerHTML`), `document.createElementNS` สำหรับ SVG, และการจัดการ state/event โดยตรง `[Observed]`
- **CSS Compiler**: **LightningCSS** — พบตัวแปร `--lightningcss-light` และ `--lightningcss-dark` ใน `cssVars` ของ telemetry และไฟล์ CSS ขนาด ~55.5 KB ที่คอมไพล์แล้ว `[Observed]`
- **Isometric Visualization Engine**: **Custom Built-in 2.5D Isometric SVG Engine** (ไม่มี Three.js, D3, p5 หรือ GSAP) ทำงานด้วยฟังก์ชัน projection (`cos(25°)`, `sin(25°)`) แปลงพิกัด 3 มิติ `(x, y, z)` เป็น 2D SVG `<path>` พร้อมระบบ:
  - Depth-sorting ของวัตถุตามพิกัดเชิงลึก `[Observed]`
  - `requestAnimationFrame` tweening สำหรับการเคลื่อนที่ของวัตถุ, การเปลี่ยน `z` และ auto-framing `viewBox` แบบนุ่มนวล (duration 620–860ms พร้อม easing) `[Observed]`
  - ระบบ `beads` (ลูกปัด/โทเค็นวิ่งตาม polyline 3D พร้อม arc trajectory และ drop easing) `[Observed]`
  - `ResizeObserver` ปรับขนาด label บนหน้าจอแคบ และเช็ก `prefers-reduced-motion` (พบ 8 rules ใน CSS + `Te()` guard ใน JS) `[Observed]`
- **Routing & State Persistence**:
  - **Hash Routing**: `#/<lesson-id>/<step>` (เช่น `#/big-o/1`, `#/breadth-first-search/1`, `#/merge-sort/1`) ฟัง event `hashchange` `[Observed]`
  - **Client-side Persistence**: `localStorage` เก็บ `algolab:done` (Set ของบทเรียนที่เรียนจบ), `algolab:recent` (ประวัติล่าสุด 5 รายการพร้อมเลข step), `algolab:lang`, และ `algolab:theme` `[Observed]`

### 2. สถาปัตยกรรมโค้ดและ Data Splitting
- **Code Splitting เชิงบทเรียน (`main` vs `later`)**:
  - Bundle หลัก (`index-CIekwtG8.js`, ~254 KB uncompressed / ~89.5 KB transfer) บรรจุ core UI, isometric engine, search finder, i18n loader และบทเรียนชุดแรก **27 บทเรียน** (Modules 01–04) `[Observed]`
  - Bundle รอง (`later-CYdbctpq.js`, ~220 KB uncompressed / ~75.5 KB transfer) ถูก lazy-load เพื่อส่งมอบอีก **59 บทเรียน** (Modules 05–14) รวมเป็น 86 บทเรียน `[Observed]`
- **i18n Dynamic Chunks**: รองรับการประกาศภาษาใน list ทั้งหมด **21 ภาษา** (รวม RTL `ar`, `he`) โดยแยกไฟล์คำแปล (`i18n-{lang}.js` และ `i18n-{lang}-later.js`) โหลดแบบ dynamic เมื่อผู้ใช้เลือกภาษา และตรวจความพร้อมผ่าน `N.has(e.code)` (`ready` flag) `[Observed]`
- **รูปแบบการจัดเก็บเนื้อหาบทเรียน**: เป็น **Hardcoded Declarative JS Objects** ใน bundle (ไม่เรียก REST/GraphQL API จากภายนอก) โดยแต่ละบทเรียนประกอบด้วย `id`, `title`, `createScene` (scene builder ที่อิง helper กลาง), `cards` (config ของการ์ดโค้ดและ state readout), และ array ของ `steps` (`label`, `kind`, `body`, `note`, `state`, `facts`, `lines`) `[Observed]`

---

## C. รายการ UI element (Element Inventory)

| element | หน้าที่ | ตำแหน่ง/หน้าที่พบ | ทำงานอย่างไร (event/state) | ทำซ้ำได้ยากแค่ไหน (ง่าย/กลาง/ยาก) |
|---|---|---|---|---|
| **Brand Logo & Home Link (`Algo Lab`)** | กลับไปยังหน้าเริ่มต้น / บทเรียนแรก | Top Header ซ้าย (ทุกหน้า) | คลิก `<a href="#">` รีเซ็ต hash route และ re-render view | ง่าย |
| **Top Navigation Mode Pills (`Learn`, `Practice`, `Cheatsheets`, `Challenges`, `Progress`)** | สลับโหมดการเรียนรู้หลัก | Top Header กลาง (Desktop); `Learn` active, อื่นๆ เป็น placeholder | คลิกปุ่มในกลุ่ม nav; สำหรับ 4 ปุ่มที่ยังไม่เปิดจะ trigger toast notification (`toast-nudge`) แจ้งว่า "coming soon" | ง่าย |
| **Search / Finder Trigger & Modal (`Cmd/Ctrl+K`)** | ค้นหาหัวข้อ อัลกอริทึม และบทเรียนล่าสุด | Top Header ขวา (ปุ่มแว่นขยาย) + Modal overlay กลางจอ | คลิกปุ่มหรือกด `Cmd/Ctrl+K` เปิด modal ที่มี `<input type="search" role="combobox">`; พิมพ์เพื่อ filter รายการ, เลื่อนด้วย keyboard/hover, กด `Escape` หรือคลิกนอกกรอบเพื่อปิด | กลาง |
| **Language Switcher (`EN`)** | เลือกภาษาของ UI และเนื้อหาบทเรียน (รองรับสูงสุด 21 ภาษา รวมถึง RTL) | Top Header ขวา (Desktop & Mobile) | คลิกเปิด listbox (`aria-expanded`), เลือกภาษาที่ `ready` จะ dynamic-import chunk `i18n-{code}.js` แล้วอัปเดต `localStorage` (`algolab:lang`) และ dispatch `algolab:language` event | กลาง |
| **Theme Toggle (Light/Dark)** | สลับธีมสว่าง/มืด | Top Header ขวา (ปุ่มไอคอนพระจันทร์) | คลิกสลับ `document.documentElement.dataset.theme`, อัปเดต `meta[name="theme-color"]` (`#f7f4ee` / `#0b0c0e`), บันทึกลง `algolab:theme` | ง่าย |
| **Course Sidebar Tree (14 Modules, 86 Lessons)** | นำทางข้ามหมวดหมู่และบทเรียน พร้อมแสดงความคืบหน้าต่อหมวด (`0/4`) | Sidebar ซ้าย (Desktop) / Drawer พับได้บน Mobile | ปุ่ม `role="treeitem"` ขยาย/ยุบ accordion ของหมวด; ลิงก์ `<a href="#/{slug}">` เปลี่ยน hash route; แถบ Progress ด้านล่างอ่านค่าจาก `algolab:done` | กลาง |
| **Lesson Header & Isometric Mini-Stairs Indicator** | แสดงชื่อบทเรียน, เลขหมวด, ลำดับบทเรียน (`LESSON X OF Y`) และไอคอนบันไดบอกตำแหน่ง | ด้านบนของ Stage กลาง | วาดด้วย inline SVG `stairs` (isometric mini-prism) สะท้อน index ของบทเรียนในหมวดและสถานะ completed | ง่าย |
| **Isometric Interactive Diagram Stage (`.scene` + `.stage-grid`)** | แสดงแบบจำลอง Isometric 2.5D ของโครงสร้างข้อมูล/อัลกอริทึม | พื้นที่หลักกลางหน้าจอ | รับ `state` ของ step ปัจจุบันแล้วคำนวณตำแหน่ง/ความสูง/สี/beads ด้วย `requestAnimationFrame` พร้อม auto-pan/zoom `viewBox` (ไม่มี direct drag/click บนตัว node ในบทเรียนที่ตรวจพบ) | ยาก |
| **Bottom Step Timeline (`IN THIS LESSON`)** | แสดงภาพรวมทุกขั้นของบทเรียนและกระโดดข้ามขั้นได้ทันที | ด้านล่าง Stage (Desktop) | ปุ่มตัวเลข `1..N` แสดงสถานะ active/visited, คลิกเพื่อกระโดดไปยัง step นั้น พร้อมปุ่มลูกศร `Show earlier/later steps` เมื่อ step ยาวเกินพื้นที่ | กลาง |
| **Narrative Card & Callout (`STEP X / Y`, Badge, Notice)** | อธิบายแนวคิดของขั้นปัจจุบันพร้อมกล่องเน้นสำคัญ | คอลัมน์ขวาบน (Desktop) / ใต้ Stage (Mobile) | อัปเดตข้อความแบบ reactive ตาม step index; รองรับ HTML inline emphasis และกล่อง `note` (`NOTICE`, `Rule of thumb`, `Cost`) | ง่าย |
| **Step Navigation Buttons (`Back` / `Next: ...`)** | เลื่อนไปยังขั้นก่อนหน้าหรือถัดไป (แสดงชื่อขั้นถัดไปบนปุ่ม) | ใต้ Narrative Card (Desktop) / Sticky footer (Mobile) | คลิกหรือกด `ArrowLeft` / `ArrowRight` อัปเดต hash `#/{lesson}/{step}` และบันทึก `algolab:done` เมื่อถึงขั้นสุดท้าย | ง่าย |
| **Pseudocode Panel** | แสดง pseudocode พร้อมเลขบรรทัดและ syntax tinting | คอลัมน์ขวากลาง (Desktop) | แสดง token สี (`--code-kw`, `--code-str`, `--code-type`) และไฮไลต์บรรทัดที่ระบุใน `step.lines` (ตรวจจากโครงสร้าง schema) | กลาง |
| **Live State Readout Card (`Steps taken`, `Waiting their turn`, `The work`)** | สรุปค่าตัวแปรสำคัญ, คิว, หรือต้นทุนเชิงตัวเลขของ step ปัจจุบัน | คอลัมน์ขวาล่าง (Desktop) | Render แถวข้อมูล key-value, badge (`empty`, `none yet`), หรือ progress bar ย่อยจาก `step.facts` / `step.state` โดยเปลี่ยนเนื้อหาเฉพาะบทเรียน `[Observed]` | กลาง |

---

## D. รูปแบบ Visualization (Visualization Catalog)

เว็บนี้ใช้ **Engine การ Render เดียวกันทั้งหมด** (Isometric SVG 2.5D) แต่ประกอบชิ้นส่วนเรขาคณิต (primitives) ออกมาเป็นตระกูล Visualization หลายแบบตามโดเมนของบทเรียน:

| ชื่อ | แนวคิดที่สื่อ | วิธี render (SVG/canvas/WebGL/DOM) | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
|---|---|---|---|---|---|---|---|
| **หมวด 1: Asymptotic & Growth Blocks** | | | | | | | |
| **Isometric Step-Block Platforms** (พบใน `Big-O Notation`) | เปรียบเทียบจำนวนขั้นการทำงานของ $O(1)$, $O(\log n)$, $O(n)$, $O(n^2)$ เมื่อ $n$ เพิ่มขึ้น | SVG 2.5D Isometric (`prism` ซ้อนกัน + diagonal hatch pattern + callout tags) | `state.n` และฟังก์ชันคำนวณจำนวนบล็อกงานตามสูตร complexity ของแต่ละแท่น | Step-driven (กด Next/Timeline/Arrow keys) | `requestAnimationFrame` tween ความสูง/การปรากฏของบล็อกและข้อความ; `viewBox` pan/zoom อัตโนมัติ (620–860ms easeInOut) | ไม่มี slider ปรับ $n$ อิสระ — ค่า $n$ ถูกกำหนดเป็นขั้น (`n=2`, `n=4`, `n=8` ฯลฯ) `[Observed]` | สร้าง component `IsoPrism` ที่รับ `(x, y, z, w, d, h)` แล้ว map array ของแท่นตามค่า `n` พร้อม pattern ลายทแยง `<pattern>` ใน `<defs>` |
| **หมวด 2: Linear & Memory Structures** | | | | | | | |
| **Isometric Tray & Array Cells** (พบใน `Merge Sort` และกลุ่ม Arrays/Stacks/Queues) | แสดงช่อง index ของ array (`0..7`), การแบ่งครึ่ง (halving) และช่องปลายทางสำหรับ merge/copy | SVG 2.5D Isometric (`plate`/`tray` ฐานยาวมีขอบเลข index + บล็อกค่าตัวเลขวางซ้อนด้านบน) | Array ของค่าตัวเลข/อักขระ, ตำแหน่ง slot เป้าหมาย, และช่วงที่ถูกเน้น (active range) | Step-driven | Tween ตำแหน่ง `(x, y, z)` พร้อมยกตัวขึ้นลอย (`arc` / `dz`) แล้วย้ายข้าม tray เมื่อ merge หรือ swap (`dur ~760ms` / `drop ~300ms` ใน `later` constants) `[Observed]` | ไม่มี (ผู้เรียนควบคุมเฉพาะเลข step) `[Observed]` | แยกชั้น `TrayBase` (พื้น + index labels) กับ `CellCube` ที่อ้างอิง key เดิมข้าม step เพื่อให้ระบบ diff ทำ smooth position tweening ได้อัตโนมัติ |
| **Pointer & Linked Node Chain** (พบ reference ใน bundle: `next`, `head`, `memory`) `[Inferred]` | แสดงโหนดในหน่วยความจำและทิศทางการไล่ pointer (`head -> next`) ใน Linked List / LRU | SVG 2.5D Isometric (กลุ่มโหนด + เส้นเชื่อม + อนุภาค `beads`) | โครงสร้าง `state.row`, `state.next` mapping, ตำแหน่ง `head` และ `memory` layout | Step-driven | ลูกปัด (`beads`) วิ่งตามเส้นทาง pointer ด้วย polyline interpolation (`ke`) เพื่อแสดงลำดับการ traverse | ไม่มี `[Observed]` | ใช้ data model แบบ key-indexed node map แทน array ล้วน เพื่อรองรับการสลับลิงก์/ชี้ข้ามไปมาโดยไม่ทำลาย identity ของ DOM/SVG node |
| **หมวด 3: Graphs, Trees & Search Spaces** | | | | | | | |
| **Isometric Graph Network & Ripple Traversal** (พบใน `Breadth-First Search`) | แสดงกราฟ (Nodes A–F และ Edges), การขยายตัวเป็นวง (rings), และสถานะ visited/queued | SVG 2.5D Isometric (กล่องลูกบาศก์เป็น Node มีตัวอักษรบนหน้าซ้าย/บน + เส้นเชื่อม 2D/3D + Floating pill badge เช่น `start here`) | Graph topology (nodes, edges), node states (unseen / in-queue / visited), และการซิงค์กับ `Queue` readout card | Step-driven | เปลี่ยนสี/ลายแรเงาของ Node และเส้นทาง edge เมื่อถูกเยี่ยมชม พร้อมป้าย tag ลอยและ auto-frame `viewBox` ให้โฟกัสกลุ่มโหนดที่เกี่ยวข้อง | ไม่มี `[Observed]` | เก็บ node positions ในระนาบ `(x, y, z=0)` ผ่าน isometric projection เดียวกับบล็อก เพื่อให้วาดเส้นเชื่อมจาก `center` ของหน้าโหนดได้แม่นยำ |
| **Hierarchical Trees & Heaps / Grids** (อนุมานจากรายชื่อ 14 modules: Binary Trees, Heaps, N-Queens, Maze, Grid Paths) `[Inferred]` | สื่อโครงสร้างลำดับชั้นแบบ Tree/Heap และการสำรวจตาราง 2D/Backtracking | SVG 2.5D Isometric (ใช้เอนจิน `Ne` และ `createScene` เดียวกันทั้งหมด) `[Observed]` | Tree/Heap array หรือ 2D grid coordinates และสถานะ active path/cell `[Inferred]` | Step-driven (`addEventListener in later: 0`) `[Observed]` | ใช้ระบบ tweening, `beads` flow และ `viewBox` framing กลางชุดเดียวกันกับบทเรียนต้นทาง `[Observed]` | ไม่มี `[Observed]` | ออกแบบ Scene Engine ให้รองรับทั้ง coordinate 3D และ 2D grid ด้วย helper `plate` + `prism` + `edge` ชุดเดียว |

---

## E. ทรัพยากรที่ต้องเตรียม (Resource Requirements)

- **Fonts (Self-hosted Variable WOFF2)**:
  - `Inter Variable` (`inter-latin-BwkfbSeq.woff2`, ~73 KB transfer) สำหรับ UI และเนื้อหา `[Observed]`
  - `JetBrains Mono Variable` (`jetbrains-mono-latin-B9CIFXIH.woff2`, ~41 KB transfer) สำหรับตัวเลข step, pseudocode และค่าใน readout card `[Observed]`
  - *หมายเหตุ*: มี `--script-fonts` fallback สำหรับภาษา non-Latin (เช่น ไทย/ญี่ปุ่น/อาหรับ/จีน) `[Observed]`
- **Icons & Textures**:
  - **UI Icons**: Inline SVG 24×24 (`class="icon"`) ฝังอยู่ใน JS bundle ไม่ได้โหลด icon library ภายนอกอย่าง Lucide `[Observed]`
  - **Paper Grain Texture**: Inline SVG Data URI ใช้ `<feTurbulence type="fractalNoise">` + `<feColorMatrix>` (ขนาด 0 network bytes เพิ่มเติม) `[Observed]`
  - **OG Image**: `/og.png` (1200×630) สำหรับ meta tag แชร์ลิงก์ `[Observed]`
- **Audio / 3D Models / WASM / External Datasets**:
  - **Audio**: ไม่มีการใช้ Web Audio API หรือไฟล์เสียง (`audioConstructed: false`) `[Observed]`
  - **3D Models (`.glb`/`.gltf`)**: ไม่มี — งาน 3D ทั้งหมดวาดด้วยคณิตศาสตร์ Isometric projection ลงใน SVG `<path>` `[Observed]`
  - **WASM / Code Execution Sandbox**: ไม่มี (ในเวอร์ชันปัจจุบันโค้ดเป็น Pseudocode แบบ read-only และโหมด `Practice` ยังเป็น coming soon) `[Observed]`
  - **External Datasets**: ไม่มี — ข้อมูลบทเรียนทั้งหมดฝังเป็น JS objects ใน bundle `[Observed]`
- **API / Env Keys**: ไม่ต้องใช้ API keys หรือ backend runtime ใดๆ (เป็น Static SPA โฮสต์บน Vercel) `[Observed]`
- **Browser Requirements**:
  - เบราว์เซอร์สมัยใหม่ที่รองรับ ES Modules, SVG 1.1 (`createElementNS`, `getScreenCTM`), `ResizeObserver`, `requestAnimationFrame`, `matchMedia('(prefers-reduced-motion)')`, และ `localStorage` `[Observed]`
  - **ไม่ต้องใช้** WebGL2, WebGPU, WebAudio หรือ COOP/COEP headers `[Observed]`
- **ขนาด Bundle และ Performance**:
  - โหลดเริ่มต้นเพียง 7 requests: HTML (356 B), CSS (16 KB gz / 55.5 KB raw), Main JS (89.5 KB gz / 255 KB raw), Later JS (75.5 KB gz / 220 KB raw), Fonts 2 ไฟล์ (~114 KB), และ Data-URI texture `[Observed]`
  - รวม transfer size หน้าแรกประมาณ **~295 KB** โหลดไวมากและใช้ `cache-control: public, max-age=31536000, immutable` บน asset ทั้งหมด `[Observed]`
- **วิธีสร้างทดแทนเมื่อไม่มีของจริง**:
  - **Fonts**: ใช้ Google Fonts (`Inter` + `JetBrains Mono`) หรือ `fontsource` แทนไฟล์ self-hosted WOFF2 `[Inferred]`
  - **Paper Texture**: สร้าง `<svg>` data URI ด้วย `<feTurbulence>` เลียนแบบ noise filter ได้ทันทีโดยไม่ต้องพึ่งรูป PNG/WebP `[Observed]`
  - **Isometric Graphics**: ไม่ต้องจ้างศิลปินวาด Illustrator 86 รูป — เขียน Isometric Math Helper (~150–250 บรรทัด) เพื่อ generate SVG `<polygon>` / `<path>` จากข้อมูล `(x, y, z, w, d, h)` แบบ programmatic `[Observed]`

---

## F. ข้อมูลสำหรับสร้างซ้ำ

### 1. โครงสร้างโปรเจกต์ขั้นต่ำ (Minimal Project Structure)
```text
algo-lab-clone/
├── index.html
├── vite.config.ts                # Vite + LightningCSS (or PostCSS)
└── src/
    ├── main.ts                   # Entry, hash router, keyboard shortcuts, localStorage
    ├── styles/
    │   ├── tokens.css            # Palette (--paper, --coral, --ink), dark theme, shadows
    │   └── layout.css            # 3-column desktop grid + mobile sticky bar + animations
    ├── engine/
    │   ├── iso.ts                # 25° isometric projection, prism/plate/edge path builders
    │   ├── scene.ts              # Scene manager: entity diffing, rAF tweening, beads, auto-viewBox
    │   └── theme.ts              # Light/dark + prefers-reduced-motion helpers
    ├── ui/
    │   ├── header.ts             # Top nav, language modal, search finder modal (Cmd+K)
    │   ├── sidebar.ts            # 14-module accordion tree + progress bar
    │   ├── lessonView.ts         # Stage + Narrative card + Step timeline + Pseudocode + Facts card
    │   └── codeHighlight.ts      # Line-numbered pseudocode renderer + active line highlighting
    ├── data/
    │   ├── curriculum.ts         # Module/lesson index & metadata
    │   ├── lessons-core.ts       # Modules 01-04 (eager chunk)
    │   └── lessons-later.ts      # Modules 05-14 (lazy chunk via dynamic import)
    └── i18n/
        └── en.ts                 # UI strings + optional lazy translation maps
```

### 2. ลำดับการสร้างที่แนะนำ
1. **Design Tokens & 3-Column Responsive Shell**: วางระบบสีกระดาษ/หมึก/Coral, dark mode, grain overlay, และ layout 3 คอลัมน์ (Sidebar / Stage / Inspector column) + mobile drawer `[Inferred]`
2. **Isometric Math Primitives (`iso.ts`)**: สร้างฟังก์ชัน `project(x, y, z)`, `plate()`, `prism()` (คืน path หน้า top/left/right + edge + center anchors), และ `onFace` matrix transforms สำหรับวางตัวอักษรเอียงตามระนาบ Isometric `[Observed]`
3. **Stateful Scene Diffing & Animation Loop (`scene.ts`)**: สร้างตัวจัดการ entity ID ที่รับ `state` ใหม่ของแต่ละ step แล้ว tween ค่า `(x, y, z, opacity)` ด้วย `requestAnimationFrame`, จัดเรียง z-depth, รัน `beads` animation และคำนวณ `viewBox` bounding box อัตโนมัติ `[Observed]`
4. **Lesson Schema, Step Controller & Cards**: สร้างตัวอ่าน step (`label`, `kind`, `body`, `note`, `lines`, `facts`), ตัวคุม hash route `#/<lesson>/<step>`, keyboard `←`/`→`, และ `localStorage` tracking `[Observed]`
5. **Search Finder (`Cmd+K`) & Lazy Content Splitting**: เพิ่ม fuzzy search ข้ามชื่อบทเรียน/หมวด และแยก bundle บทเรียนช่วงหลังเป็น dynamic import เพื่อรักษา initial transfer size ให้ต่ำกว่า 300 KB `[Observed]`

### 3. ความเสี่ยงและจุดซับซ้อนที่สุด
- **Z-Sorting และ Overlap ใน Isometric 2.5D**: เมื่อบล็อกเคลื่อนที่ข้ามกันหรือลูกปัดวิ่งผ่านเส้นขอบ การคำนวณ `depth` (painter's algorithm) ที่ผิดพลาดจะทำให้วัตถุซ้อนทับกันผิดมิติ ต้องออกแบบระบบ layer/depth key และ `rides` (ผูกความสูงลูกปัดกับวัตถุที่รองรับ) อย่างรัดกุม `[Observed]`
- **Auto-Framing `viewBox` ให้พอดีทุก Aspect Ratio**: การใช้ `getScreenCTM()` ร่วมกับ `getBoundingClientRect()` เพื่อคำนวณขอบเขตจริงของวัตถุที่ `opacity >= 0.5` แล้ว tween `viewBox` โดยไม่ให้ภาพกระตุกเมื่อสลับขั้นหรือย่อหน้าจอบนมือถือเป็นจุดที่ต้องจูนละเอียด `[Observed]`
- **การเขียน Content & Visual Mapping 86 บทเรียน**: แม้ engine จะใช้ร่วมกัน แต่การออกแบบ state layout และลำดับ animation ให้สื่อความหมายชัดเจนในทุกบทเรียนต้องใช้ความประณีตด้าน pedagogical design สูงมาก `[Inferred]`

### 4. ระดับความยากรวม
- **ระดับความยาก: กลาง–สูง (Medium–Hard)** — ส่วน UI Shell และ Routing ทำได้ง่ายด้วยเว็บมาตรฐาน แต่ **Custom Isometric SVG Scene Engine** (tweening + depth sorting + face-aligned text matrix + auto-framing `viewBox` + 86 lesson choreographies) ต้องอาศัยความแม่นยำทางคณิตศาสตร์และวิศวกรรม DOM/SVG สูง `[Inferred]`

---

## G. ภาคผนวก

### 1. URLs ที่เปิดตรวจ
- `https://byte-sized-algorithms.vercel.app/` (redirect ไปยัง `#/big-o/1`) `[Observed]`
- `https://byte-sized-algorithms.vercel.app/#/breadth-first-search/1` `[Observed]`
- `https://byte-sized-algorithms.vercel.app/#/merge-sort/1` `[Observed]`

### 2. หลักฐาน Screenshots และ Telemetry ใน `interactive-learning-skills/analysis/evidence/byte-sized-algorithms/`
- หน้าแรก (`#/big-o/1`): `desktop-home.png`, `mobile-home.png`, `telemetry.json`, `network-resources.json` `[Observed]`
- บทเรียนตัวอย่างที่ 1 (`#/breadth-first-search/1`): `lesson-desktop-home.png`, `lesson-mobile-home.png`, `lesson-telemetry.json`, `lesson-network-resources.json` `[Observed]`
- บทเรียนตัวอย่างที่ 2 (`#/merge-sort/1`): `lesson2-desktop-home.png`, `lesson2-mobile-home.png`, `lesson2-telemetry.json`, `lesson2-network-resources.json` `[Observed]`

### 3. รายการ Network Resources สำคัญ (หน้าแรก)
- `https://byte-sized-algorithms.vercel.app/` (`text/html`, 356 B) `[Observed]`
- `https://byte-sized-algorithms.vercel.app/assets/index-DJl4KaEG.css` (`text/css`, 16,058 B transfer / 55,555 B decoded) `[Observed]`
- `https://byte-sized-algorithms.vercel.app/assets/index-CIekwtG8.js` (`application/javascript`, 89,532 B transfer / 255,128 B decoded) `[Observed]`
- `https://byte-sized-algorithms.vercel.app/assets/later-CYdbctpq.js` (`application/javascript`, 75,468 B transfer / 220,517 B decoded) `[Observed]`
- `https://byte-sized-algorithms.vercel.app/assets/inter-latin-BwkfbSeq.woff2` (`font/woff2`, 73,220 B transfer) `[Observed]`
- `https://byte-sized-algorithms.vercel.app/assets/jetbrains-mono-latin-B9CIFXIH.woff2` (`font/woff2`, 40,704 B transfer) `[Observed]`
- `data:image/svg+xml,...` (Inline SVG noise pattern สำหรับพื้นผิวกระดาษ) `[Observed]`

### 4. ข้อจำกัด / Unknowns
- **การตรวจครบทั้ง 86 บทเรียน**: เปิดดูภาพเรนเดอร์จริง 3 บทเรียน (`Big-O Notation`, `Breadth-First Search`, `Merge Sort`) และตรวจโครงสร้างของอีก 83 บทเรียนผ่านการสแกน bundle; ดังนั้นรายละเอียด visual เฉพาะตัวของบทเรียนในกลุ่ม Trees/DP/Bit Manipulation จัดเป็น `[Inferred]` จากการใช้ Scene Engine กลางร่วมกัน (ยืนยันจาก `addEventListener in later: 0`) `[Observed]` / `[Inferred]`
- **ความครบถ้วนของไฟล์แปลภาษาทั้ง 20 ภาษา**: พบชื่อไฟล์ chunk ของทั้ง 20 ภาษาใน `__vite__mapDeps` ของ Vite แต่ไม่ได้ดาวน์โหลดไฟล์ `i18n-*.js` มาเปิดเช็กว่าภาษาใดมี `ready === true` บ้างใน runtime `[Unknown]`
- **โหมด Practice / Cheatsheets / Challenges / Progress**: ยังไม่เปิดใช้งานจริงในเวอร์ชันปัจจุบัน (ระบุใน bundle ว่าเป็นสถานะ `soon`) จึงไม่สามารถวิเคราะห์โครงสร้าง interactive ของโหมดเหล่านั้นได้ `[Observed]`
