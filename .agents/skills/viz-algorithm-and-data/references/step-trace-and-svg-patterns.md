# Step-Through Trace & SVG Visualization Patterns

เอกสารอ้างอิงเชิงเทคนิคสำหรับ skill `viz-algorithm-and-data` สังเคราะห์จากหลักฐานของ [`byte-sized-algorithms`](../../../../docs/interactive-learning-analysis/sites/byte-sized-algorithms.md), [`well-structured-queries`](../../../../docs/interactive-learning-analysis/sites/well-structured-queries.md) และ [`visualization-taxonomy`](../../../../docs/interactive-learning-analysis/synthesis/visualization-taxonomy.md)

> **เกณฑ์ป้ายความมั่นใจ**
> - `[Observed]` พฤติกรรมหรือโครงสร้างที่พบโดยตรงใน DOM telemetry, network logs, screenshots หรือ bundle ของเว็บต้นแบบ
> - `[Inferred]` รูปแบบการออกแบบหรือข้อเสนอทางสถาปัตยกรรมที่สรุปจากหลักฐานทางอ้อม
> - `[Unknown]` ส่วนที่ยังไม่ได้เปิดตรวจสอบครบทุกกรณี

---

## 1. Step-Through Trace Engine (Snapshot & Diff Architecture)

### 1.1 Declarative Snapshots แทน Imperative Mutation
ทั้ง `byte-sized-algorithms` (86 บทเรียน) และ `well-structured-queries` (57 บทเรียน, 278 ขั้นตอน) แยกข้อมูลบทเรียนออกเป็นลำดับ `steps[]` เชิงประกาศ แทนการเขียนโค้ดสั่งแก้ไข DOM แบบกระจัดกระจาย `[Observed]` การออกแบบในลักษณะนี้ทำให้ทุกขั้นสามารถเดินหน้า (`Next`), ถอยหลัง (`Back`), กระโดดข้ามขั้น (`Jump`), และเล่นซ้ำ (`Replay`) ได้อย่างสมบูรณ์โดยไม่ต้องคำนวณย้อนกลับ `[Inferred]`

แนวทางการสร้างมี 2 แบบที่ใช้ engine ตัวเดียวกัน ([`../templates/step-trace-engine.ts`](../templates/step-trace-engine.ts)):
- **Curated Steps**: Author สถานะของแต่ละขั้นโดยตรง (เหมาะกับบทเรียนแนวคิด, Big-O, SQL Joins, B-Tree splits) `[Observed]`
- **Algorithmic Dry-Run Recording**: รันอัลกอริทึมจริง 1 รอบบน input ขนาดเล็ก แล้วเรียก `recorder.capture(...)` เพื่อ snapshot สถานะลง array ก่อนเริ่มแสดงผล `[Inferred]`

### 1.2 Entity Identity & Lifecycle Diffing (`enter` / `move` / `exit`)
หัวใจของความลื่นไหลคือการกำหนด **stable `id` (`data-key`)** ให้ทุกวัตถุ (เช่น element ของ array, graph node, table row, หรือ B-tree node) ข้ามทุก step `[Observed]` `[Inferred]`

เมื่อเปลี่ยนจาก step $t-1$ ไป step $t$ ให้คำนวณ diff ตาม key:
- **`entered`**: `id` ที่ไม่มีใน step ก่อนหน้า → สร้าง node ใหม่แล้วเล่น entrance animation (`pop-in`, fade-in) `[Observed]` `[Inferred]`
- **`movedOrUpdated`**: `id` ที่มีทั้งสอง step → ใช้ DOM/SVG element เดิม แล้ว tween ตำแหน่ง/ความสูง/สี/สถานะ (ห้ามล้าง `innerHTML` ทั้ง container) `[Observed]` `[Inferred]`
- **`exited`**: `id` ที่หายไปใน step ใหม่ → เล่น exit animation (fade-out/collapse) แล้วค่อย remove ออกจาก DOM หลังจบ transition `[Inferred]`

### 1.3 Playback Controls, URL Sync และ Reduced Motion
- **Controls มาตรฐาน**: `Play` / `Pause` (`P` หรือ `Space`), `Prev` (`←`), `Next` (`→`), `Jump` (คลิกเลขบน Timeline strip 1..N), `Replay` (`R`) และ Speed multiplier (`0.5×–2×`) `[Observed]` `[Inferred]`
- **URL & Persistence**: ซิงค์เลขขั้นแบบ 1-indexed กับ URL (`#/:lesson/:step` ใน hash routing หรือ `/:lesson/:step` ใน History API) และเก็บความก้าวหน้าใน `localStorage` `[Observed]`
- **Reduced Motion**: ตรวจ `window.matchMedia('(prefers-reduced-motion: reduce)')` และตั้งค่าให้ `StepTraceEngine` ข้ามช่วง tweening/delay เพื่อให้เห็นผลลัพธ์ขั้นใหม่ทันที `[Observed]` `[Inferred]`

---

## 2. 2.5D Isometric SVG & `viewBox` Auto-Framing

รูปแบบหลักสำหรับ Algorithms & Data Structures (แรงบันดาลใจจาก `byte-sized-algorithms`) `[Observed]`

### 2.1 คณิตศาสตร์ Isometric Projection (25°)
ใน `byte-sized-algorithms` วัตถุทั้งหมดวางอยู่ในระบบพิกัด 3 มิติ $(x, y, z)$ แล้วฉายลงบนระนาบ 2D SVG ด้วยมุม $\theta = 25^\circ$ (`cos(25°)`, `sin(25°)`) `[Observed]`

สูตรฉายภาพมาตรฐาน (เขียนใหม่เพื่อใช้งานในโปรเจกต์):
```ts
const ISO_ANGLE = (25 * Math.PI) / 180;
const COS = Math.cos(ISO_ANGLE);
const SIN = Math.sin(ISO_ANGLE);

export function projectIso(x: number, y: number, z: number, scale = 1) {
  const sx = (x - y) * COS * scale;
  const sy = (x + y) * SIN * scale - z * scale;
  return { sx, sy };
}
```
- **Primitives หลักที่พบ**: `plate` (แผ่นฐาน), `tray` (ถาดวาง array มีป้าย index), `prism` (กล่อง 3 หน้า Top/Left/Right พร้อม diagonal `<pattern>` hatching), `edge` (เส้นเชื่อมกราฟ), และ `beads` (ลูกปัดวิ่งตาม 3D polyline พร้อม arc trajectory และ drop easing) `[Observed]`
- **Face-Aligned Text**: ข้อความบนหน้าของกล่อง Isometric (เช่น ค่าตัวเลขบนลูกบาศก์หรือชื่อ node) ใช้ SVG `matrix(...)` transform เพื่อเอียงตัวอักษรให้ขนานกับระนาบด้านบนหรือด้านข้าง `[Observed]`

### 2.2 Layer Separation & Painter's Algorithm Z-Sorting
SVG ไม่มี hardware depth buffer (`z-buffer`) เหมือน WebGL ลำดับการวาดจึงขึ้นกับลำดับ element ใน DOM `[Observed]` `[Inferred]`
- แยก `<g>` เป็นเลเยอร์ตายตัว: `floor` → `links` → `beads` → `entities` → `overlays` → `hud` `[Observed]` `[Inferred]`
- ภายใน `entities` ให้เรียงลำดับวัตถุตาม `depth = x + y` (และ `z` สำหรับวัตถุที่ซ้อนบนแกนตั้ง) ก่อนจัดเรียง DOM children เพื่อให้วัตถุด้านหน้าบังวัตถุด้านหลังได้ถูกต้อง `[Observed]` `[Inferred]`
- เมื่อลูกปัด (`beads`) เคลื่อนที่ข้ามวัตถุ ควรผูกค่าความสูงอ้างอิง (`rides`) ให้ลอยเหนือผิวบนของวัตถุรองรับ `[Observed]`

### 2.3 Auto-Framing `viewBox`
เมื่อข้อมูลขยายตัว (เช่น Big-O ขยายจาก $n=2$ เป็น $n=8$ หรือกราฟขยายวงค้นหา) เว็บต้นแบบจะคำนวณกรอบ `viewBox` ใหม่อัตโนมัติเฉพาะวัตถุที่มองเห็นชัด (`opacity >= 0.5`) แล้ว interpolate ค่า `viewBox` (`x`, `y`, `w`, `h`) ผ่าน `requestAnimationFrame` ประมาณ 620–860ms พร้อม easing `[Observed]`
- ใช้ `getScreenCTM()` / `getBoundingClientRect()` ร่วมกับ padding margin รอบกรอบ หรือคำนวณ bounding box จาก projected coordinates โดยตรงเพื่อลด layout reflow `[Observed]` `[Inferred]`
- บนจอแคบ (`ResizeObserver`) ควรปรับขนาด font/label และสัดส่วน padding ไม่ให้ badge ถูกตัดขอบ `[Observed]`

---

## 3. DOM + SVG Hybrid Scene Graph Diffing & WAAPI

รูปแบบหลักสำหรับ SQL Execution, Tables, B-Trees และ Simulated App UI (แรงบันดาลใจจาก `well-structured-queries`) `[Observed]`

### 3.1 เมื่อไหร่ควรใช้ Hybrid DOM + SVG
ตารางข้อมูลฐานข้อมูลที่มีข้อความหลายคอลัมน์, B-tree nodes, และ Mock Browser UI (`shop.app`) ต้องการการตัดคำ การจัด grid และความคมชัดของตัวอักษรระดับ native font จึงเหมาะกับการใช้ **HTML/CSS DOM** เป็นตัวโหนดหลัก และใช้ **Full-Canvas SVG Overlay (`svg.sc-links`)** สำหรับเส้นโค้ง Bezier, ลูกศร leaf-walk และตัวชี้ตำแหน่ง `[Observed]` `[Inferred]`

### 3.2 เทคนิค 3D Row Elevation & Semantic Color Coding
- **3D Stepped Elevation**: แถวที่ถูกเลือกหรือจับคู่ใน `JOIN`/`WHERE` ยกตัวขึ้นด้วย `transform: translateY(-4px)` ร่วมกับขอบล่างทึบหรือ `box-shadow` แบบคม (`--edge`) โดยไม่ต้องใช้ WebGL `[Observed]` `[Inferred]`
- **Semantic Color Coding**: แยกสีตามบทบาทของตารางและสถานะ เช่น สีส้มคอรัล (`--a`) สำหรับตารางหลัก, สีเขียวอมฟ้า (`--b`) สำหรับตารางที่ join, สีเขียว (`--ok`) สำหรับ key ที่ match, และสีเทา (`--null`) สำหรับ `NULL` หรือแถวที่ถูกคัดออก `[Observed]`

### 3.3 Logical Coordinate Anchors สำหรับ Pan/Zoom & Bezier Links
ปัญหาสำคัญของ Hybrid DOM+SVG คือเส้นเชื่อม SVG เบี้ยวจากขอบแถว DOM เมื่อผู้ใช้ pan/zoom หรือเปลี่ยน step `[Inferred]`
- **ทางแก้**: คำนวณตำแหน่ง `(x, y, w, h)` ของทุกตารางและแถวบน **logical coordinate space** เดียวกันก่อน แล้วจึงวาง DOM nodes ด้วย `transform: translate(x, y)` และคำนวณจุดยึดเส้นโค้ง Bezier `<path d="M x1 y1 C ...">` จาก logical anchors เดียวกัน ภายใน pan/zoom container (`transform: translate(px, py) scale(zoom)`) `[Observed]` `[Inferred]`
- วิธีนี้หลีกเลี่ยงการอ่าน `getBoundingClientRect()` ซ้ำทุกเฟรม ช่วยลด layout thrashing และทำให้ `Follow` camera (`rAF` pan/zoom ไปยังจุดโฟกัสของ step) ทำงานลื่นที่ 60fps `[Observed]` `[Inferred]`

### 3.4 Choreography ด้วย WAAPI และ CSS `@keyframes`
- **Web Animations API (`element.animate`)**: ใช้ควบคุม transition ที่มีจังหวะเฉพาะตัว เช่น การยกแถว, flash เมื่อผลลัพธ์อัปเดต, หรือเคลื่อนตัวชี้ `probe`/`cursor` และ `packet` ข้ามตาราง `[Observed]`
- **CSS `@keyframes`**: กำหนด preset สั้นๆ เช่น `pop-in` (node เข้าใหม่), `row-tug` (ดึงแถวจับคู่), `lk-flow` (`stroke-dashoffset` ไหลตามเส้นเชื่อม), `gh-shake` (เตือน error/conflict เช่น locking หรือ invalid query), และ `bar-grow` (ขยายแท่งกราฟใน Simulated App) `[Observed]`
- **Cross-Panel Hover Sync**: เมื่อเอาเมาส์ชี้แถวใน `Result Set` (`.rr[data-key]`) หรือสายเชื่อมใน Canvas ให้เติม class เน้นสีไปยังทุก node ที่มี `data-key` / group เดียวกันทั้งใน Database Table และ Mock App UI `[Observed]`

---

## 4. Pseudocode / SQL Keyword Sync & Live State Readout

### 4.1 Custom Lightweight Keyword Highlighter + `.hl-band`
เว็บต้นแบบทั้งสองไม่โหลด Monaco หรือ CodeMirror (`codemirrorCount: 0`, `monacoCount: 0`) แต่ใช้ **Lightweight Keyword Tokenizer** `[Observed]`
1. แยกข้อความโค้ดเป็นบรรทัด แล้ว tokenize เฉพาะคำหลักด้วย `Set` (เช่น `SELECT`, `FROM`, `INNER`, `JOIN`, `WHERE` สำหรับ SQL หรือ `function`, `while`, `if`, `return` สำหรับ Pseudocode) เพื่อครอบด้วย `<span class="tok-kw">`, `<span class="tok-str">`, `<span class="tok-num">` `[Observed]` `[Inferred]`
2. วางแถบไฮไลต์ `.hl-band` เป็น `position: absolute` ซ้อนใต้บรรทัดโค้ด แล้วเปลี่ยนค่า `transform: translateY(...)` และ `height` ตาม `step.activeLines` ด้วย CSS transition แทนการ re-render HTML โค้ดใหม่ทุกครั้งที่กด Next `[Observed]` `[Inferred]`

### 4.2 SQL Execution Order Pipeline & State Readout
- **Execution Order Strip**: แสดงแถบ pill ลำดับการทำงานจริงของ SQL (`FROM` → `JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`) และไฮไลต์ phase ที่ตรงกับ `step.executionPhase` เพื่อแก้ความเข้าใจผิดเรื่องลำดับการเขียน vs ลำดับการทำงาน `[Observed]`
- **Live State Readout Card**: แสดงตัวชี้วัดสดของ step นั้น เช่น `Steps taken`, `Waiting their turn` (Queue), `The work` (Merge Sort depth), หรือ `work per lookup` (`index nodes read: 3`) พร้อม diff badge (`+`, `~`, `-`) ให้เห็นการเปลี่ยนแปลงเชิงปริมาณชัดเจน `[Observed]`

---

## 5. สรุปขอบเขตหลักฐาน (`[Observed]` / `[Inferred]` / `[Unknown]`)

| ประเด็น | ระดับความมั่นใจ | หมายเหตุ |
|---|---|---|
| Zero-Framework Vanilla TS + Vite + LightningCSS, ไม่มี WebGL/WASM/Monaco | `[Observed]` | ยืนยันจาก bundle scan, network logs และ telemetry |
| 25° Isometric projection, `beads`, `viewBox` tweening, Hybrid DOM+`svg.sc-links`+WAAPI | `[Observed]` | พบใน DOM/SVG และโค้ดของบทเรียนตัวอย่าง |
| รูปแบบ `TraceRecorder`, `diffEntities`, `StepTraceEngine` ใน template | `[Inferred]` | ออกแบบขึ้นใหม่เพื่อให้รองรับทั้ง curated steps และ algorithmic dry-run |
| Visual เฉพาะของอีก ~83 บทเรียนใน `byte-sized-algorithms` และ ~54 บทเรียนใน `well-structured-queries` | `[Unknown]` | เปิดดู rendered จริงเว็บละ 3 บทเรียน ส่วนที่เหลือตรวจผ่านโครงสร้าง scene engine ใน bundle |
| โหมด `Practice`, `Cheatsheets`, `Challenges`, `Progress` | `[Unknown]` | ในเว็บต้นแบบยังเป็นสถานะ coming soon (`soon` / `data-soon`) |
