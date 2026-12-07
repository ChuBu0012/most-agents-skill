---
name: viz-algorithm-and-data
description: >-
  สร้าง Interactive Learning Visualizer สำหรับอัลกอริทึม โครงสร้างข้อมูล และการประมวลผล SQL แบบ Step-Through Trace (2.5D Isometric SVG, Hybrid DOM+SVG Scene Graph, Keyframe Diff, Pseudocode/SQL Highlighter และ State Readout) ใช้เมื่อผู้ใช้ต้องการทำ sorting algorithm, data structure, SQL execution, B-tree index, step-through trace, dry-run visualizer หรือบทเรียนแสดงการทำงานของโค้ดและข้อมูลทีละขั้น
---

# Viz Algorithm and Data

Skill สำหรับออกแบบและสร้างสื่อการเรียนรู้เชิงภาพแบบ **Step-Through Trace & State Diffing** เพื่ออธิบายกลไกของอัลกอริทึม โครงสร้างข้อมูล และลำดับการทำงานของ SQL ทีละขั้น โดยซิงค์ **Visual Stage ↔ Pseudocode/SQL Highlighter ↔ Live State Readout** เข้าด้วยกันด้วย Vanilla TypeScript, Inline SVG และ Web Animations API (ไม่ต้องพึ่ง WebGL, Monaco หรือ WASM SQL engine ในโหมดสอน) `[Observed]`

---

## เมื่อไหร่ควรใช้ / ไม่ควรใช้

### ควรใช้เมื่อ
- ต้องการสร้าง **sorting algorithm** / **data structure** visualizer (Arrays, Linked Lists, Stacks, Queues, Trees, Heaps, Graphs, Big-O growth blocks) ที่เห็นการเคลื่อนย้าย node, pointer หรือลูกปัดวิ่งตามเส้นทางทีละขั้น `[Observed]`
- ต้องการสร้าง **SQL execution** / **B-tree index** / **query plan** visualizer ที่เชื่อมโยงตารางต้นทาง (`DATABASE`) → ผลลัพธ์ (`QUERY RESULT`) → ผลกระทบบนหน้าจอจริง (`APP`) `[Observed]`
- ต้องการ **step-through trace** หรือ **dry-run visualizer** ที่มีปุ่ม `Play` / `Pause` / `Prev` / `Next` / `Jump` / `Replay` พร้อมไฮไลต์บรรทัดโค้ดและตัวเลขสถานะในแต่ละ step `[Observed]` `[Inferred]`

### ไม่ควรใช้เมื่อ
- ต้องการจำลองฟิสิกส์ 3 มิติอิสระ, หมุนกล้อง 360° รอบวัตถุเครื่องจักรกล/วงจรอิเล็กทรอนิกส์ หรือทำ WebGL2 Cutaway/Terrain — งานกลุ่มนั้นใช้ Three.js (WebGL2) `[Observed]`
- ต้องการ IDE/SQL Sandbox เต็มรูปแบบที่ให้ผู้ใช้เขียนโค้ดหรือรัน query อิสระบนฐานข้อมูลจริงตั้งแต่หน้าแรก (กรณีนั้นค่อยเสริม WASM เช่น `PGlite` หรือ `sql.js` แบบ lazy-load เฉพาะโหมด Practice) `[Inferred]`

---

## ขั้นตอนทำงาน

1. **จำแนกโดเมนและเลือก Render Mode**
   - **กลุ่ม Algorithm & Data Structures** → เลือก **2.5D Isometric SVG Engine** (`cos(25°)/sin(25°)` projection, `plate`/`tray`/`prism`/`beads`, painter's algorithm z-sort, auto `viewBox`) แบบ [`byte-sized-algorithms`](../../../docs/interactive-learning-analysis/sites/byte-sized-algorithms.md) `[Observed]`
   - **กลุ่ม SQL & Tabular Data** → เลือก **Hybrid DOM + SVG Overlay (`svg.sc-links`) + WAAPI** (ตาราง DOM ยกแถว 3D ด้วย CSS shadow + เส้นโค้ง Bezier เชื่อม foreign/join keys + Simulated App Frame) แบบ [`well-structured-queries`](../../../docs/interactive-learning-analysis/sites/well-structured-queries.md) `[Observed]`
   - ดูรายละเอียดสถาปัตยกรรมและคณิตศาสตร์ใน [references/step-trace-and-svg-patterns.md](references/step-trace-and-svg-patterns.md)

2. **ออกแบบ Declarative `StepSnapshot` และ Trace Precomputation**
   - วาง schema กลางแยกข้อมูลเป็น `narrative`, `activeLines`, `executionPhase`, `entities[]` (ต้องมี stable `id`), `links[]`, และ `readouts[]` `[Inferred]`
   - ใช้ [templates/step-trace-engine.ts](templates/step-trace-engine.ts) (`TraceRecorder` + `StepTraceEngine`) บันทึก execution snapshots ล่วงหน้า (ไม่ว่าจะคำนวณจาก dry-run ของอัลกอริทึมหรือ author เป็น curated steps) เพื่อหลีกเลี่ยงการรัน heavy runtime/WASM ในเบราว์เซอร์ `[Observed]` `[Inferred]`

3. **สร้าง Scene Diff Renderer & Motion Layer**
   - คำนวณ diff ระหว่าง step ก่อนหน้ากับปัจจุบัน (`entered`, `movedOrUpdated`, `exited`) โดยยึด stable `id` (`data-key`) เพื่อให้ element เดิมขยับตำแหน่งอย่างนุ่มนวล `[Observed]` `[Inferred]`
   - ใน Isometric SVG: แยก `<g>` เป็น layer (`floor` → `links` → `beads` → `entities` → `hud`) และ tween `viewBox` เฉพาะวัตถุที่ `opacity >= 0.5` `[Observed]`
   - ใน Hybrid DOM+SVG: คำนวณพิกัดบน logical coordinate system เดียวกันก่อนวาด `svg.sc-links` และใช้ WAAPI (`element.animate`) หรือ CSS transitions `[Observed]` `[Inferred]`

4. **เชื่อมต่อ Pseudocode / SQL Highlighter และ Cross-Hover Sync**
   - ใช้ Lightweight Keyword Tokenizer (`Set` ของ keywords → `<span>`) ร่วมกับแถบ `.hl-band` ที่เลื่อนด้วย `transform: translateY()` แทนการ re-render `<pre>` ทั้งก้อน `[Observed]` `[Inferred]`
   - เพิ่ม Execution Order Strip (`FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`) สำหรับบทเรียน SQL และผูก `pointerover` บน Result Set กับแถวต้นทางผ่าน `data-key` `[Observed]`

5. **ผูก Navigation, Persistence และ Accessibility**
   - รองรับคีย์ลัด `←`/`→` (Prev/Next), `Space` หรือ `P` (Play/Pause), `R` (Replay), Timeline Dots สำหรับ Jump, และซิงค์ URL (`#/:lesson/:step` หรือ `/:lesson/:step`) `[Observed]` `[Inferred]`
   - ตรวจ `matchMedia('(prefers-reduced-motion: reduce)')` เพื่อข้าม/ลดระยะเวลา tweening และลด animation ที่ไม่จำเป็น `[Observed]`

---

## สิ่งที่ต้องเตรียม

- **Core Runtime**: TypeScript + Vite (ไม่ต้องลง React, D3, GSAP, Three.js, Monaco หรือ WASM SQL engine สำหรับโหมด Step-Through) `[Observed]`
- **Starter Engine**: คัดลอกหรือต่อยอดจาก [templates/step-trace-engine.ts](templates/step-trace-engine.ts) สำหรับ `TraceRecorder`, `diffEntities` และ `StepTraceEngine`
- **Fonts & Icons (ทดแทนได้)**: ฟอนต์ UI + Monospace (`Inter` + `JetBrains Mono` จาก self-hosted WOFF2 หรือ Google Fonts) และ Inline SVG 24×24 / Lucide icons `[Observed]` `[Inferred]`
- **Paper/Blueprint Surface (ทดแทนได้)**: CSS tokens โทนกระดาษอุ่น + dark theme พร้อม Inline SVG `<feTurbulence type="fractalNoise">` data URI สำหรับพื้นผิวกระดาษ (0 external image requests) `[Observed]`
- ดูรายการทรัพยากรฉบับเต็มใน [README.md](README.md)

---

## ข้อผิดพลาดที่พบบ่อย

- **ทำลาย Node Identity ข้าม Step (`innerHTML` ทั้ง stage)**: ทำให้ browser มองเป็น DOM/SVG ใหม่ทั้งหมดจนอนิเมชันย้ายตำแหน่ง (move/swap/merge) หายไป — ต้องอ้างอิง stable `id` / `data-key` และ diff เฉพาะส่วนที่เปลี่ยน `[Observed]` `[Inferred]`
- **Z-Sorting ผิดพลาดใน Isometric 2.5D**: บล็อกที่กำลังยกตัว (`dz`) หรือลูกปัด (`beads`) วิ่งทะลุหรือโดนวัตถุด้านหลังบัง — ต้องเรียงลำดับตาม painter's algorithm (`x + y`, `z`) และแยก layer `beads`/`links` ให้ชัดเจน `[Observed]`
- **อ่าน `getBoundingClientRect()` ระหว่าง Pan/Zoom เพื่อลากเส้น SVG**: เกิด layout thrashing และเส้นเชื่อมเบี้ยวบนจอแคบ — ให้คำนวณ anchor `(x, y)` จาก logical coordinates เดียวกันทั้ง HTML และ SVG `[Observed]` `[Inferred]`
- **Clone Snapshot แบบ Shallow Copy ตอน Dry-Run**: ทำให้ array/object ใน step ก่อนหน้าถูก mutate ทับเมื่ออัลกอริทึมเดินต่อ — `TraceRecorder` ต้องทำ deep snapshot ของ entity state ทุกครั้งที่บันทึก step `[Inferred]`
- **ละเลย `prefers-reduced-motion` และขอบจอมือถือ**: ลืมหยุด `rAF` tween หรือวางคอลัมน์ Inspector ทับ Stage — ต้องจัดวาง responsive stack (Stage บน + Timeline + Narrative/Code ล่าง) และมี reduced-motion guard `[Observed]`

---

## เกณฑ์ตรวจว่างานเสร็จ

- [ ] กด `Play` / `Pause` / `Prev` / `Next` / คลิก Step Timeline (`Jump`) / `Replay` และคีย์ลัด `←` `→` ทำงานครบโดยไม่มี timer ค้างหรือ memory leak
- [ ] เมื่อเปลี่ยน step ทั้ง **Visual Stage**, **Pseudocode/SQL Highlight (`.hl-band` + Execution Order)** และ **Live State Readout** อัปเดตตรงกันทุกขั้น
- [ ] Transition ระหว่าง step รักษา identity ของ item/row เดิมได้ (`enter` / `move` / `exit` ลื่นไหล) และเมื่อเปิด `prefers-reduced-motion: reduce` ระบบแสดงผลทันทีโดยไม่กระตุก
- [ ] ไม่มี dependency หนักเกินจำเป็น (ไม่โหลด Monaco, CodeMirror, Three.js หรือ WASM โดยไม่จำเป็น) และใช้งานได้ทั้ง Desktop กับ Mobile viewport (<= 860px) `[Observed]` `[Inferred]`
- [ ] อ่านข้อมูลภาพรวมใน [README.md](README.md) และอ้างอิงรูปแบบเชิงลึกใน [references/step-trace-and-svg-patterns.md](references/step-trace-and-svg-patterns.md) ตรงตามสถาปัตยกรรมที่สร้างจริง
