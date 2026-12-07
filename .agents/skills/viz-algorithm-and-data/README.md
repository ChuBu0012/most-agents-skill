# `viz-algorithm-and-data`

> ชุดคำแนะนำและ starter engine สำหรับสร้างสื่อการเรียนรู้อัลกอริทึม โครงสร้างข้อมูล และการประมวลผล SQL แบบ Step-Through Trace โดยอ้างอิงแนวทางจาก [`byte-sized-algorithms`](https://byte-sized-algorithms.vercel.app/) และ [`well-structured-queries`](https://well-structured-queries.vercel.app/) `[Observed]`

---

## 1. มันคืออะไร

`viz-algorithm-and-data` คือ Skill สำหรับสร้าง **Interactive Step-Through Visualizer** ที่เล่าการทำงานของอัลกอริทึม โครงสร้างข้อมูล และคำสั่ง SQL ทีละขั้นแบบซิงค์ 3 ส่วนพร้อมกัน (Visual Stage ↔ Code/SQL Highlighter ↔ Live State Readout) `[Observed]` ใช้เพียง Vanilla TypeScript, 2.5D Isometric SVG หรือ Hybrid DOM+SVG และ Web Animations API โดยไม่ต้องพึ่ง WebGL หรือ runtime หนัก `[Observed]` `[Inferred]`

---

## 2. เหมาะกับงานแบบไหน / ไม่เหมาะกับงานแบบไหน

### เหมาะกับงานแบบไหน
- **Algorithm & Data Structure Walkthroughs**: เช่น Merge Sort, Quick Sort, Binary Search, BFS/DFS, Linked Lists, Stacks/Queues, Trees, Heaps, Dynamic Programming และ Big-O growth comparison `[Observed]`
- **SQL Execution & Database Internals**: เช่น `INNER`/`LEFT` Join, `GROUP BY` vs `HAVING`, Window Functions, B-Tree Index Lookup, Query Execution Order (`FROM → ... → LIMIT`), Concurrency/Locking และผลลัพธ์บน Mock App UI `[Observed]`
- **Dry-Run & Step-Through Trace**: งานที่ต้องการให้ผู้เรียนกด `Play`/`Pause`/`Prev`/`Next`/`Jump` เพื่อไล่ดูการเปลี่ยนแปลงของ memory, pointers, rows และตัวแปรทีละขั้น `[Observed]` `[Inferred]`

### ไม่เหมาะกับงานแบบไหน
- **3D Physical / Mechanical / Hardware Simulators**: งานที่ต้องหมุนกล้อง 3 มิติรอบเครื่องจักร วงจรไฟฟ้า หรือภูมิประเทศ (ควรใช้ Three.js / WebGL2 แทน) `[Observed]`
- **Live Free-Form SQL/Code IDE Sandbox เต็มรูปแบบ**: งานที่ผู้ใช้พิมพ์ arbitrary SQL query แล้วต้องประมวลผลจริงบนฐานข้อมูลในเบราว์เซอร์ (สามารถต่อยอดเพิ่ม WASM engine ภายหลังได้ แต่ไม่ใช่แกนหลักของโหมด Step-Through) `[Observed]` `[Inferred]`

---

## 3. ตัวอย่างคำสั่งที่ใช้เรียก

คัดลอก prompt ตัวอย่างเหล่านี้ไปใช้งานได้ทันที:

1. **Sorting Algorithm (2.5D Isometric SVG + Dry-Run Trace)**
   > ใช้ skill `viz-algorithm-and-data` สร้าง interactive dry-run visualizer สำหรับ Merge Sort บน array 8 ช่อง แสดงผลแบบ 2.5D Isometric SVG trays & blocks ที่ยกตัวและลอยข้ามช่องเมื่อ merge พร้อม step-through trace, ไฮไลต์บรรทัด pseudocode และปุ่ม Play/Pause/Prev/Next

2. **SQL Execution & Join Visualizer (Hybrid DOM+SVG + Mock App)**
   > ใช้ skill `viz-algorithm-and-data` สร้างบทเรียนสอน SQL `INNER JOIN` และ `LEFT JOIN` แบบ 3 โซน (Database Tables → Query Result → Simulated Shop App) มีแถว 3D-elevated, เส้นเชื่อม Bezier SVG ระหว่าง foreign key, ตัวไฮไลต์ SQL keyword, แถบ Execution Order และ cross-hover sync

3. **Data Structure / B-Tree Index Step-Through**
   > ใช้ skill `viz-algorithm-and-data` สร้าง step-through trace visualizer สำหรับการค้นหาใน B-Tree Index (`orders_pkey`) แสดงเส้นทางกระโดดจาก Root → Internal → Leaf node พร้อมนับจำนวน nodes read ใน State Readout และรองรับคีย์ลัดลูกศรซ้าย/ขวา

---

## 4. ต้องเตรียมอะไรก่อน

### ไม่ต้องพึ่งเครื่องมือหนักในโหมด Step-Through
- **ไม่ต้องใช้ WASM SQL Engine (`PGlite`, `sql.js`, `DuckDB-WASM`)**: เพราะบทเรียนใช้ **trace precompute** (บันทึก snapshots จาก dry-run หรือนิยาม curated steps ล่วงหน้า) จึงไม่ต้องโหลดไฟล์ `.wasm`, Web Workers หรือตั้งค่า `COOP`/`COEP` headers `[Observed]` `[Inferred]`
- **ไม่ต้องใช้ Monaco Editor หรือ CodeMirror**: ใช้ **Custom Lightweight Keyword Highlighter** (Tokenize ด้วย `Set` ของ keywords เป็น `<span>` + แถบ `.hl-band` แบบ read-only) ซึ่งเบากว่ามากและคุมการซิงค์บรรทัดกับ step ได้แม่นยำ `[Observed]` `[Inferred]`
- *วิธีทดแทนหากต้องการโหมด Practice รัน SQL จริงในอนาคต*: แยก `PGlite` หรือ `sql.js` เป็น dynamic `import()` เฉพาะหน้า Practice เพื่อรักษา payload หน้าแรกให้เบา (~245–295 KB transfer ในเว็บต้นแบบ) `[Observed]` `[Inferred]`

### ทรัพยากรและข้อกำหนดขั้นต่ำ
| หมวด | สิ่งที่ใช้จริงในเว็บต้นแบบ `[Observed]` | วิธีทดแทนเมื่อไม่มีของจริง `[Inferred]` |
|---|---|---|
| **3D Models / Images / Audio** | ไม่มี `.glb`/`.gltf`, ไม่มีรูปประกอบบทเรียน, ไม่มี WebAudio | วาดรูปทรงเรขาคณิตทั้งหมดด้วยโค้ด (Isometric projection / CSS elevation) และใช้ SVG `<feTurbulence>` data URI ทำพื้นผิวกระดาษ |
| **Fonts** | `Inter Variable` + `JetBrains Mono Variable` (self-hosted WOFF2) | โหลดจาก Google Fonts หรือใช้ system sans/monospace stack |
| **UI Icons** | Inline SVG 24×24 (`icon`) / 11–16px (`ico`) | ใช้ Inline SVG ชุดเล็กหรือ `Lucide` (MIT License) |
| **Libraries** | Vanilla TypeScript + Vite (ไม่มี React/D3/GSAP/Three.js) | ใช้ TypeScript + Vite ตามโครงสร้าง [templates/step-trace-engine.ts](templates/step-trace-engine.ts) |
| **Browser Requirements** | ES Modules, SVG 1.1 (`getScreenCTM`), `ResizeObserver`, `requestAnimationFrame`, Web Animations API (`element.animate`), `prefers-reduced-motion` | ไม่ต้องใช้ WebGL2, WebGPU, WebAudio หรือ `SharedArrayBuffer` |

---

## 5. ผลลัพธ์ที่จะได้

เมื่อทำงานตามแนวทางของ skill นี้ จะได้ระบบ Interactive Visualizer ที่ประกอบด้วย:
1. **Step-Through Trace Engine** ([templates/step-trace-engine.ts](templates/step-trace-engine.ts)): ตัวบันทึก snapshots (`TraceRecorder`) และตัวเล่นลำดับขั้น (`StepTraceEngine`) รองรับ `Play` / `Pause` / `Prev` / `Next` / `Jump` / `Replay`, ปรับความเร็ว, และคำนวณ `entered` / `movedOrUpdated` / `exited` diff อัตโนมัติ
2. **2.5D Isometric SVG หรือ Hybrid DOM+SVG Stage**: แผนภาพที่รักษา identity ของแต่ละ item/row ข้าม step เพื่อให้เคลื่อนไหวและ auto-frame `viewBox` ได้นุ่มนวล (`[Observed]` `[Inferred]`)
3. **Synchronized Inspector Column**: Narrative Card + Custom Highlighted Pseudocode/SQL (`.hl-band` + Execution Order Strip) + Live State Readout / Cross-Hover Result Set (`[Observed]`)

---

## 6. Visualization และ Element ในหมวดนี้

| Visualization / Element | แนวคิดที่สื่อ | วิธี Render หลัก | แรงบันดาลใจต้นแบบ |
|---|---|---|---|
| **Step-Through Trace & Narrative/Readout** | เชื่อมโยงคำอธิบาย โค้ด และค่าตัวแปร/ต้นทุนทีละขั้น | DOM + CSS Transitions + Timeline Strip (`1..N`) `[Observed]` | [Algo Lab](https://byte-sized-algorithms.vercel.app/) & [Well-Structured Queries](https://well-structured-queries.vercel.app/) |
| **2.5D Isometric Growth / Array / Graph** | เปรียบเทียบ Big-O, แบ่ง/ผสาน Array, ไล่ Pointer, BFS Ripple | Isometric SVG (`cos(25°)/sin(25°)`), `prism`, `tray`, `beads`, auto `viewBox` `[Observed]` | [byte-sized-algorithms](https://byte-sized-algorithms.vercel.app/) |
| **3D-Elevated Tables & Bezier Join Links** | คัดกรอง `WHERE`, จับคู่ `JOIN`, Foreign Key links | HTML/CSS DOM (`translateY` + stepped shadow) + SVG overlay (`svg.sc-links`) + WAAPI `[Observed]` | [well-structured-queries](https://well-structured-queries.vercel.app/) |
| **B-Tree Index & Leaf Walk** | การกระโดด Root → Internal → Leaf และการไล่ช่วงข้อมูล | DOM key boxes + SVG paths (`btedge`, `btpath`, `btwalk`) `[Observed]` | [well-structured-queries](https://well-structured-queries.vercel.app/) |
| **Simulated Live App Frame** | แสดงผลกระทบของ query บน UI จริง (loading skeleton → list/KPI) | HTML/CSS Mock Browser Frame + Layout templates `[Observed]` | [well-structured-queries](https://well-structured-queries.vercel.app/) |
| **Pseudocode/SQL Keyword Sync & Pipeline** | ไฮไลต์บรรทัดทำงาน + ลำดับ clause (`FROM → ... → LIMIT`) | Lightweight Keyword Tokenizer + absolute `.hl-band` `[Observed]` | ทั้ง 2 เว็บต้นแบบ |

เอกสารวิเคราะห์อ้างอิงในคลัง:
- [รายงานวิเคราะห์ byte-sized-algorithms](../../../docs/interactive-learning-analysis/sites/byte-sized-algorithms.md)
- [รายงานวิเคราะห์ well-structured-queries](../../../docs/interactive-learning-analysis/sites/well-structured-queries.md)
- [เอกสารสังเคราะห์ Visualization Taxonomy](../../../docs/interactive-learning-analysis/synthesis/visualization-taxonomy.md)
- [คู่มือ Pattern เชิงเทคนิคของ Skill นี้](references/step-trace-and-svg-patterns.md)

---

## 7. ข้อจำกัดและความมั่นใจของข้อมูล

- **สิ่งที่ยืนยันจากหลักฐานจริง (`[Observed]`)**: โครงสร้าง Zero-Framework Vanilla JS/TS + Vite + LightningCSS, ไม่มี WebGL/WASM/Monaco, คณิตศาสตร์ Isometric SVG 25° + `beads` + `viewBox` tweening, Hybrid DOM + `svg.sc-links` + WAAPI, และรูปแบบ URL/Persistence/Accessibility (`prefers-reduced-motion`) จากการตรวจ DOM telemetry, network logs, screenshots และ bundles `[Observed]`
- **ส่วนที่อนุมานจากสถาปัตยกรรม (`[Inferred]`)**: รูปแบบการจัดโครงสร้างโปรเจกต์แยกไฟล์ `TraceRecorder` / `StepTraceEngine` / `diffEntities` สำหรับรองรับทั้ง curated steps และ algorithmic dry-run รวมถึงแนวทางเพิ่ม WASM engine แบบ lazy-load หากต้องทำโหมด Practice `[Inferred]`
- **ส่วนที่ยังไม่สามารถยืนยันครบถ้วน (`[Unknown]`)**:
  - ทั้ง 2 เว็บต้นแบบถูกเปิดดูผลเรนเดอร์จริงเว็บละ 3 บทเรียน (จากทั้งหมด 86 บทเรียนใน `byte-sized-algorithms` และ 57 บทเรียน / 278 ขั้นตอนใน `well-structured-queries`) จึงอาจมี micro-visualization เฉพาะบทเรียนที่ไม่ได้เปิดดูด้วยตา `[Unknown]`
  - เมนู `Practice`, `Cheatsheets`, `Challenges`, และ `Progress` ในเว็บต้นแบบทั้งสองยังอยู่ในสถานะ coming soon (`soon` / `data-soon`) จึงไม่ทราบสถาปัตยกรรมของโหมดฝึกปฏิบัติจริงในอนาคต `[Observed]` `[Unknown]`
  - ความพร้อมใช้งานของไฟล์แปลภาษาทั้ง 20 ภาษาใน chunk `i18n-*.js` ยังไม่ได้ดาวน์โหลดตรวจครบทุกไฟล์ `[Unknown]`
