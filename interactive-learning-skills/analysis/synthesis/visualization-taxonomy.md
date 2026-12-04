# Visualization Taxonomy Across 10 Interactive Learning Sites

เอกสารสังเคราะห์รูปแบบการแสดงผลเชิงภาพ (Visualization Taxonomy) จากการวิเคราะห์รายงานเว็บสอนแบบ interactive ทั้ง 10 แห่งใน [`interactive-learning-skills/analysis/sites/`](file:///Users/most-too/Desktop/most-agents-skill/interactive-learning-skills/analysis/sites/) `[Observed]`

> [!NOTE]
> **เกณฑ์การติดป้ายหลักฐาน**
> - `[Observed]` พบโดยตรงในรายงานทั้ง 10 ไฟล์ (จาก DOM telemetry, screenshots, network logs หรือ JS/CSS bundles)
> - `[Inferred]` สรุปเชิงสถาปัตยกรรมหรือข้อเสนอแนะจากการสังเคราะห์หลักฐานหลายเว็บ
> - `[Unknown]` ส่วนที่รายงานต้นทางตรวจไม่พบหรือไม่สามารถยืนยันจากการเรนเดอร์จริงได้

---

## 1. ภาพรวมภูมิทัศน์ Visualization ข้ามทั้ง 10 เว็บ

1. **Zero-Framework + Pure Procedural Stack**: ทั้ง 10 เว็บสร้างด้วย **Vite + Vanilla TypeScript/JavaScript DOM** (ไม่ใช้ React, Vue, Svelte, D3 หรือ GSAP) และ **100% Procedural Graphics** — ไม่มีเว็บใดโหลดโมเดล `.glb`/`.gltf` หรือใช้ WASM simulation engine เลย `[Observed]`
2. **การแบ่งขั้วเทคโนโลยีการ Render ออกเป็น 2 ตระกูลใหญ่ + 1 ตระกูลผสม**:
   - **ตระกูล 2D Vector & DOM Scene Graph (4 เว็บ)**: `byte-sized-algorithms`, `designed-to-scale`, `protocol-explorer`, `well-structured-queries` เน้น `Inline SVG` + `DOM` + `rAF`/`WAAPI` ทำให้ payload เริ่มต้นเบา (~245–313 KB transfer) และไม่พึ่ง WebGL `[Observed]`
   - **ตระกูล 3D Procedural WebGL2 Workbench (6 เว็บ)**: `backcountry-101`, `electronics-101`, `fable-rover`, `how-its-wired`, `learn-arduino`, `spark-to-wheels` ใช้ `Three.js (WebGL2)` คู่กับ `SVG`/`DOM`/`Canvas2D` overlay เพื่อสอนระบบกายภาพ 3 มิติ `[Observed]`
3. **สไตล์ภาพร่วม (Shared Tactile / Blueprint Aesthetic)**: เกือบทั้งหมดใช้พื้นหลังโทนกระดาษอุ่นหรือกระดาษเขียนแบบ (`warm paper` / `drafting blueprint`) ร่วมกับลายเส้นขอบหมึกคม (`ink outline` ใน 3D หรือ `brutalist edge` ใน 2D) และฟอนต์ monospace (`JetBrains Mono`, `IBM Plex Mono`, `Noto Sans Mono`) `[Observed]`

---

## 2. ตารางเปรียบเทียบข้ามทั้ง 10 เว็บ (Cross-Site Matrix)

| เว็บ | Rendering Stack หลัก | ประเภท Visualization ที่ใช้ | โหมดการเรียน | Bundle เริ่มต้น (Transfer) | WebGL Fallback |
|---|---|---|---|---|---|
| **backcountry-101** | WebGL2 (Three.js + Ink/Toon Pass) + Canvas2D + SVG/DOM | Procedural 3D, Topographic Map Ground, Keyframe Props/Particles, 3D Subject Explorer, Callout Pins, WebP Atlas Thumbs | Step-by-step (14) + Explore Raycast (5) `[Observed]` | ~1.6–1.7 MB `[Observed]` | ข้อความบังคับเปิด hardware acceleration (`#boot`) `[Observed]` |
| **byte-sized-algorithms** | Custom 2.5D Isometric SVG + DOM | Step-Through Trace, 2.5D Isometric SVG (`prism`/`tray`/`graph`/`beads`), Pseudocode Highlight, State Readout | Curated Step-Through (86 บท) `[Observed]` | ~295 KB `[Observed]` | ไม่ต้องใช้ WebGL `[Observed]` |
| **designed-to-scale** | Custom 2.5D Isometric SVG (6 layers, 9 primitives) + DOM | Step-Through Diff, 2.5D Isometric Network & Packet Flow, Consistent Hashing Ring, Live KPI Strip | Curated Step-Through (40 บท) `[Observed]` | ~295 KB `[Observed]` | ไม่ต้องใช้ WebGL `[Observed]` |
| **electronics-101** | WebGL2 (Three.js Toon + Inverted-Hull + `InstancedMesh`) + SVG + WebAudio | Procedural 3D Circuit Bench, Current Particles, 3D Water-Tank Analogy, Synced SVG Schematic, Breadboard X-ray, Time/XY/Truth Charts, Callout Pins | Interactive Sandbox + Param Tuning (68 บท) `[Observed]` | ~533 KB `[Observed]` | `.no-webgl` ยังใช้ Schematic, Controls, Charts, Maths ได้ `[Observed]` |
| **fable-rover** | WebGL2 (2 Renderers: `#gl` + `#mini` 3-View Ortho) + Canvas2D + SVG | Procedural Rover (`Shaded`/`Line`/`X-Ray` + `Explode`), Procedural Terrain + LiDAR/Hazard A* Grid, Orthographic Tri-View, Canvas2D Kinematics & Wheel Loads, Dynamic Scalebar & Callouts | Single-Canvas Living Blueprint (9 Terrains) `[Observed]` | ~276 KB `[Observed]` | `#lost` dialog / error fallback เมื่อ WebGL หลุด `[Observed]` |
| **how-its-wired** | WebGL2 (Three.js Procedural + `CatmullRomCurve3`) + SVG + DOM | Procedural 3D Electrical Bench, Current Flow (8 styles), Fault/Thermal FX, Synced 2D Schematic, Log-Log Trip Curve / Thermal / XY Charts, Callouts | Interactive Cause-and-Effect Sandbox (37 บท) `[Observed]` | ~456 KB `[Observed]` | `.no-webgl` (`3D VIEW UNAVAILABLE`) ยังใช้ 2D Schematic & Charts ได้ `[Observed]` |
| **learn-arduino** | WebGL2 (Three.js 4x MSAA Normal+Depth Outline + `layers.set(1)`) + SVG + DOM + WebAudio | Procedural 3D Hardware, Current Beads & Sensor Shaders, Inline Param Code Tracer + Serial Monitor, 2D Schematic Drawer, Callouts | Guided Param Tinkering + Execution Trace (16 บท) `[Observed]` | ~405 KB `[Observed]` | Fallback state เมื่อไม่มี WebGL2 `[Inferred]` / `[Observed]` |
| **protocol-explorer** | Master Isometric SVG + Dynamic Sequence SVG + DOM + WAAPI + View Transitions | Step-Through Playback, 2.5D Isometric Network Topology, Time-Sloped Sequence Diagram, Packet Flow Table, Byte-Level Packet Inspector, OSI Bar | Step/Play Packet Simulation (39 โปรโตคอล) `[Observed]` | ~313 KB `[Observed]` | ไม่ต้องใช้ WebGL `[Observed]` |
| **spark-to-wheels** | WebGL2 (Three.js Procedural Cutaway) + SVG + DOM | Procedural 3D Mechanical Cutaway, 3D Callouts & Leaders, Mechanical Controls (`gate`/`quadrant`/`paddles`), Conceptual 2D SVG + Lightbox, Offscreen Thumbs | Dual-Pane Spatial + Phase Steps + Controls (32 บท) `[Observed]` | ~810 KB `[Observed]` | `.no-webgl` ยังอ่านเนื้อหาและดู 2D Schematics/Lightbox ได้ `[Observed]` |
| **well-structured-queries** | Hybrid DOM (`div.n` 3D elevation) + SVG Bezier (`sc-links`) + WAAPI | Step-Through Scene Diff, 3D-Elevated Table & Bezier Links, B-Tree Index Walk, Diagnostic Slabs, Simulated App Frame (10 layouts), SQL Execution Highlighter | Curated Step-Through (57 บท / 278 steps) `[Observed]` | ~245 KB `[Observed]` | ไม่ต้องใช้ WebGL `[Observed]` |

---

## 3. การจำแนกประเภท Visualization (Canonical Taxonomy — 10 ประเภท)

### ประเภทที่ 1: Step-Through Visual Trace & State Diffing
- **แนวคิดที่สื่อ**: เล่าเรื่องกลไกหรืออัลกอริทึมแบบแบ่งช่วงเวลา (discrete states) ให้เห็นความเชื่อมโยงระหว่าง **แผนภาพ ↔ โค้ด/สมการ ↔ การเปลี่ยนแปลงของสถานะ** ในแต่ละขั้น `[Observed]`
- **เว็บที่พบ**:
  - `byte-sized-algorithms`: Step `1..N` + Pseudocode active line highlight + Live State Readout (`Steps taken`, `Waiting their turn`) `[Observed]`
  - `designed-to-scale`: Step `1..N` + `WHAT CHANGED` diff list (`+`, `~`) + `YOU'LL LEARN` auto-checked milestones `[Observed]`
  - `well-structured-queries`: Step `1..N` + SQL Keyword Tokenizer + `.hl-band` overlay + Execution Order Pipeline (`FROM → JOIN → ... → LIMIT`) + Result Set cross-hover `[Observed]`
  - `learn-arduino`: Timeline execution tracer `I_` (`[[token, occ, durationMs]]`) ไฮไลต์บรรทัด C++ ขณะรัน loop ซิงค์กับ Serial Monitor `[Observed]`
  - `backcountry-101` & `spark-to-wheels`: Step timeline (`kn` tween engine) และ `STEPS` tab (`data-phase` / `onPhase`) ซิงค์กับฉาก 3D `[Observed]`
- **วิธี render ที่เหมาะสม**: **`DOM` + `CSS Transitions` / `WAAPI` (`element.animate`)** (สำหรับแผงโค้ด, `.hl-band`, diff list, readout cards) คู่กับตัวแปร state กลางที่ขับเคลื่อน SVG/WebGL stage พร้อมกัน `[Observed]` `[Inferred]`
- **พารามิเตอร์ที่ผู้เรียนปรับได้**: Step index (`Back`/`Next`/Timeline dots/คีย์ลัด `←`/`→`), ความเร็วเล่นซ้ำ (`1×`, `1.5×`, `2×` ใน `backcountry-101`; `0.5×–2×` ใน `protocol-explorer`), `Play/Pause/Replay`, และการคลิกแถวผลลัพธ์เพื่อ cross-highlight (`well-structured-queries`) `[Observed]`
- **ระดับความยาก**: **กลาง** (ส่วน UI trace/highlight ทำง่าย แต่การออกแบบ scene diffing `enter`/`move`/`exit` ที่รักษา identity ของ node ข้าม step ให้ลื่นต้องอาศัย state architecture ที่รัดกุม) `[Inferred]`
- **ข้อเสนอสำหรับการสร้างซ้ำ**:
  - ใช้โครงสร้าง `StepFrame` เชิงประกาศ (declarative) ที่แยก `activeLines`, `changedDiffs`, `readoutFacts`, และ `sceneTargetState` ออกจากกัน แทนการสั่ง DOM imperative กระจัดกระจาย `[Inferred]`
  - ใช้ `.hl-band` แบบ `position: absolute` เลื่อน `transform: translateY()` แทนการ re-render โค้ดทั้ง `<pre>` เพื่อลด layout thrashing `[Observed]` `[Inferred]`

```ts
// Conceptual Schema (เขียนใหม่สำหรับ Step-Through Trace)
interface StepTraceFrame<TSceneState> {
  stepIndex: number;
  roleBadge: 'CONCEPT' | 'PROBLEM' | 'TECHNIQUE' | 'QUERY' | 'EXECUTION';
  narrative: string;
  activeCodeLines?: number[];        // บรรทัดที่ไฮไลต์ใน Code/SQL/Pseudocode
  executionPhaseToken?: string;      // เช่น 'WHERE' หรือ 'digitalWrite_HIGH'
  stateDiff?: Array<{ op: 'add' | 'update' | 'remove'; label: string }>;
  readouts?: Array<{ key: string; value: string; tone?: 'neutral' | 'good' | 'warn' }>;
  sceneState: TSceneState;           // payload ส่งต่อให้ SVG/DOM/3D Stage diff
}
```

---

### ประเภทที่ 2: 2.5D Isometric SVG & Packet/Bead Flow
- **แนวคิดที่สื่อ**: จำลองโครงสร้างข้อมูล (Arrays, Stacks, Graphs, Trees) และสถาปัตยกรรมเครือข่าย/ระบบกระจายศูนย์ในมุมมอง 2.5 มิติที่อ่านง่าย มีความลึกทางสายตา พร้อมจุด/แพ็กเก็ตวิ่งตามเส้นทางเพื่อสื่อลำดับและปริมาณโหลด `[Observed]`
- **เว็บที่พบ**:
  - `byte-sized-algorithms`: Isometric projection `cos(25°)/sin(25°)` วาด `prism`, `plate`, `tray`, `edge`, แถบแรเงา diagonal `<pattern>`, และ `beads` วิ่งตาม polyline 3D พร้อม arc trajectory + auto `viewBox` framing `[Observed]`
  - `designed-to-scale`: Unified Isometric SVG (6 layers: `floor`, `links`, `packets`, `ents`, `over`, `hud`; 9 primitives รวม `ring` สำหรับ Consistent Hashing) + `rAF` packet loop + collision solver (`cardClear`, `layoutOf`) `[Observed]`
  - `protocol-explorer`: Master Isometric SVG (`svg.network`, 929 DOM nodes) เปิด/ปิด node subset ตามโปรโตคอล, zoom focus ตาม step, รองรับ packet loss (`lost` flag) ด้วย `rAF` + WAAPI `[Observed]`
- **วิธี render ที่เหมาะสม**: **`Inline SVG` + `rAF` + `WAAPI`** — เพราะจำนวน node อยู่ในหลัก 100–1,000 nodes ทำให้ SVG ให้เส้นคมชัดระดับเวกเตอร์บนทุก DPI, รองรับ CSS theme tokens (`light-dark()`) และข้อความบนหน้ากล่อง (`matrix()` transform) ได้คมกว่า Canvas 2D `[Observed]` `[Inferred]`
- **พารามิเตอร์ที่ผู้เรียนปรับได้**: Step index, `Play/Pause/Replay`, Speed (`0.5×–2×`), Zoom/Pan/Pinch/Fit (`designed-to-scale`), Diagram-only mode (`protocol-explorer`) — *หมายเหตุ*: ในทั้ง 3 เว็บไม่เปิดให้ผู้เรียนลากเปลี่ยนโครงสร้างกราฟหรือแก้ตัวเลข array โดยตรง `[Observed]`
- **ระดับความยาก**: **กลาง–สูง** (การวาดกล่อง isometric ทำไม่ยาก แต่ **Painter's algorithm Z-sorting** เมื่อวัตถุเคลื่อนที่ข้ามกัน, **Auto-framing `viewBox` blend**, และ **Label/HUD collision avoidance** เป็นจุดที่ซับซ้อน) `[Observed]` `[Inferred]`
- **ข้อเสนอสำหรับการสร้างซ้ำ**:
  - แยก SVG เป็น `<g>` 6 เลเยอร์ตายตัว (`floor` → `links` → `packets` → `entities` → `overlays` → `hud`) เพื่อให้แพ็กเก็ตวิ่งบนเส้นเชื่อมได้โดยไม่ถูกกล่องทับผิดจังหวะ `[Observed]`
  - ใช้ `getPointAtLength()` หรือ polyline distance interpolation `t ∈ [0, 1]` ใน `rAF` เพื่อคุมความเร็วแพ็กเก็ตให้สม่ำเสมอไม่ว่าความยาวเส้นจะต่างกัน `[Inferred]`

---

### ประเภทที่ 3: Time-Sloped Sequence Diagram & Telemetry Flow Log
- **แนวคิดที่สื่อ**: แสดงลำดับเหตุการณ์ตามแกนเวลา (vertical time axis) ระหว่าง actors พร้อมความหน่วงในการเดินทางของสัญญาณ (propagation delay ด้วยลูกศรเอียงลง), state milestones และ log เชิงตารางแบบ Wireshark `[Observed]`
- **เว็บที่พบ**: `protocol-explorer` (`SEQUENCE` view `svg.seq-svg` + `PACKET FLOW` table) `[Observed]`
- **วิธี render ที่เหมาะสม**: **`Dynamic Inline SVG`** สำหรับ Sequence Diagram (เส้นประ lifelines, diagonal `<line>`/`<path>`, pill milestone badges, lock icons) + **`DOM Table`** (`<table>` หรือ grid rows พร้อม `data-shown`) สำหรับตาราง packet `[Observed]` `[Inferred]`
- **พารามิเตอร์ที่ผู้เรียนปรับได้**: มุมมอง `NETWORK` ↔ `SEQUENCE` (`V`), `Play/Pause`, `Step`, `Prev/Next`, `Reset`, Speed (`0.5×–2×`), คลิกแถว/ลูกศรเพื่อเปิด Packet Inspector `[Observed]`
- **ระดับความยาก**: **กลาง** (layout ของ sequence diagram คำนวณเชิงคณิตศาสตร์จาก column X และ row Y ได้ตรงไปตรงมากว่า isometric topology) `[Observed]` `[Inferred]`
- **ข้อเสนอสำหรับการสร้างซ้ำ**:
  - สร้าง pure SVG generator ที่รับ `participants[]` (แบ่งคอลัมน์ X เท่ากัน) และ `events[]` (คำนวณ `yStart` และ `yEnd = yStart + delayOffset` เพื่อวาดเส้นเอียง) แล้วผูก `data-packet-id` ตรงกับตาราง log เพื่อให้คลิก/hover sync กันได้ 2 ทาง `[Inferred]`

---

### ประเภทที่ 4: DOM + SVG Hybrid Scene Graph & Simulated Live App Frame
- **แนวคิดที่สื่อ**: แสดงข้อมูลเชิงโครงสร้างที่มีข้อความจำนวนมาก (ตารางฐานข้อมูล, แถวข้อมูล, B-tree nodes, UI ของแอปจริง) ที่ต้องการการยกตัวแบบ 3 มิติเบาๆ (elevation), การลากเส้นเชื่อมความสัมพันธ์ (Foreign Keys / Joins), และการเห็นผลกระทบต่อหน้าจอผู้ใช้ปลายทางพร้อมกัน `[Observed]`
- **เว็บที่พบ**: `well-structured-queries` (45 node `kind`s เช่น `slab`, `row`, `btnode`, `wframe`, `buckets` + `svg.sc-links` + 10 `uiLayout` templates จำลอง `shop.app` / `bank.app`) `[Observed]`
- **วิธี render ที่เหมาะสม**: **`HTML/CSS DOM`** สำหรับตาราง, แถว 3D-stepped shadow, B-tree boxes และ Simulated App Frame (เพื่อใช้ flexbox/grid ตัดคำและแสดงผลตัวอักษรคมชัด) + **`SVG Overlay` (`svg.sc-links`)** สำหรับเส้นโค้ง Bezier, ลูกศร leaf-walk และตัวชี้ตำแหน่ง + **`WAAPI` / CSS `@keyframes`** `[Observed]` `[Inferred]`
- **พารามิเตอร์ที่ผู้เรียนปรับได้**: Step index, `Play/Pause/Replay`, `Follow` camera, Pan/Zoom/Fit, Hover บน Result Set เพื่อ cross-highlight แถวต้นทาง (ไม่เปิดให้แก้ไข SQL query หรือแก้ไขค่าใน cell เอง) `[Observed]`
- **ระดับความยาก**: **กลาง–สูง** (ความท้าทายหลักคือการคำนวณพิกัดจุดเกาะของ SVG Bezier links ให้ตรงกับ DOM nodes บนระบบพิกัด logical เดียวกันขณะ pan/zoom เพื่อไม่ให้เกิด layout thrashing) `[Observed]` `[Inferred]`
- **ข้อเสนอสำหรับการสร้างซ้ำ**:
  - คำนวณ layout `(x, y, w, h)` ของทุก node ใน logical coordinate space ก่อน แล้วค่อย render DOM nodes ด้วย `transform: translate(x, y)` และวาด SVG `<path>` จาก logical anchor เดียวกัน แทนการอ่าน `getBoundingClientRect()` ซ้ำๆ ระหว่าง zoom `[Observed]` `[Inferred]`
  - สร้าง Component Registry ของ Mock App UI (เช่น `table`, `cards`, `kpi`, `bars`, `loading-skeleton`) ที่รับชุด `rows` เดียวกันไป render อัตโนมัติ `[Observed]`

---

### ประเภทที่ 5: Byte-Level Protocol Frame Dissector & Structural Breakdown
- **แนวคิดที่สื่อ**: สอนโครงสร้างการห่อหุ้มข้อมูล (Encapsulation) ของ packet จริงในระดับไบต์ (เช่น Ethernet II → IPv4 → TCP → TLS) โดยเชื่อมโยงสัดส่วนขนาด header, โครงสร้าง field tree, คำอธิบายเชิงแนวคิด, และ Hex/ASCII dump เข้าด้วยกัน `[Observed]`
- **เว็บที่พบ**: `protocol-explorer` (`Packet Inspector`: `.ins-bar` stacked proportional bar + `.ins-tree` + `.ins-hex`) `[Observed]`
- **วิธี render ที่เหมาะสม**: **`DOM` + `CSS Grid/Flex`** (ไม่ต้องใช้ SVG/Canvas เพราะเน้นการจัดเรียงตารางไบต์ สีแบ่ง layer และการเลือก/hover ข้อความ) `[Observed]` `[Inferred]`
- **พารามิเตอร์ที่ผู้เรียนปรับได้**: เลือก packet จาก flow log เพื่อเปิด inspect, เลื่อน `<` / `>` ข้าม packet ใน session, hover/เลือก layer หรือ field เพื่อเน้นช่วงไบต์ใน Hex dump `[Observed]` `[Inferred]`
- **ระดับความยาก**: **กลาง** (UI ไม่ซับซ้อน แต่การจัดทำข้อมูล schema ให้ `sum(layer.byteLength) === frame.bytes.length` และแยกค่าตัวอย่าง `E.G.` กับ byte เข้ารหัส `··` อย่างถูกต้องทุกโปรโตคอลใช้ความละเอียดสูง) `[Observed]` `[Inferred]`
- **ข้อเสนอสำหรับการสร้างซ้ำ**:
  - นิยาม schema ให้แต่ละ layer เก็บ `{ name, colorToken, byteOffset, byteLength, fields: [{ name, bitOffset, bitLength, value, isExample, isOpaque }] }` และเขียน unit test ตรวจ byte parity อัตโนมัติ `[Inferred]`

---

### ประเภทที่ 6: Procedural 3D Mechanical / Cutaway / Exploded Stage
- **แนวคิดที่สื่อ**: แสดงโครงสร้างกายภาพ 3 มิติของเครื่องจักร อุปกรณ์ฮาร์ดแวร์ หรือฉากภาคสนามที่หมุนสำรวจได้ทุกมุม เห็นการทำงานภายใน (cutaway / `X-RAY`), การแยกชิ้นส่วน (`EXPLODE`), การขยับตามจลนศาสตร์ (kinematics), หรือการสำรวจวัตถุด้วย 3D Raycasting `[Observed]`
- **เว็บที่พบ**:
  - `spark-to-wheels`: Procedural mechanical cutaways 32 ระบบรถยนต์ (`ExtrudeGeometry`, `LatheGeometry`, `TubeGeometry`, `onPhase` kinematics) + `Raycaster` picking `[Observed]`
  - `fable-rover`: Procedural ER-6 Rover 3 render modes (`SHADED` / `LINE` / `X-RAY` พร้อม `depthTest: false` สำหรับ `interior`) + `EXPLODE` lerp + `InstancedMesh` boulders `[Observed]`
  - `backcountry-101`: Procedural 3D props & survival scenes + Custom Normal+Depth Ink-Outline Post-Processing (`uId` + `inkSubId`) + `Explore` mode Raycast picking + Auto-camera framing หลบ UI `[Observed]`
  - `learn-arduino` & `how-its-wired` & `electronics-101`: Procedural 3D hardware boards/components + Toon/Ink outlines (Inverted-Hull ใน `electronics-101`, Normal+Depth 4x MSAA ใน `learn-arduino`) `[Observed]`
- **วิธี render ที่เหมาะสม**: **`WebGL2 (Three.js)`** (ร่วมกับ custom `ShaderMaterial` / `onBeforeCompile` สำหรับ ink outlines, cutaway, และ X-ray depth sorting; *หมายเหตุ*: หากไม่สร้าง procedural geometry 100% สามารถใช้ `.glb` low-poly + `EdgesGeometry` แทนได้) `[Observed]` `[Inferred]`
- **พารามิเตอร์ที่ผู้เรียนปรับได้**: มุมกล้อง (Orbit/Pan/Zoom/Quarter-turn/Preset views/Top-down/Reset), Render mode (`SHADED`/`LINE`/`X-RAY` ใน `fable-rover`), `EXPLODE` (`fable-rover`), Auto-turntable, Floor grid, และตัวแปรเชิงกลเฉพาะบทเรียน (เช่น เกียร์ H-gate/PRNDL/paddles ใน `spark-to-wheels`, Point Turn 360° ใน `fable-rover`, ความเร็ว `1×–2×` ใน `backcountry-101`) `[Observed]`
- **ระดับความยาก**: **ยาก** (ต้องอาศัยความรู้ Three.js shaders, Normal/Depth หรือ Inverted-Hull outline, Time-sliced scene building/shader warm-up เพื่อกันจอกระตุก, และกลไก `.no-webgl` fallback) `[Observed]` `[Inferred]`
- **ข้อเสนอสำหรับการสร้างซ้ำ**:
  - ใช้ **Time-sliced generator loader** (แบบ `backcountry-101` ที่แบ่งงบ `6–12ms`/frame) หรือ **`compileAsync` shader warm-up** (แบบ `fable-rover`) เพื่อไม่ให้ main thread ค้างตอนบูต `[Observed]`
  - วาง **Graceful `.no-webgl` fallback** (แบบ `electronics-101`, `how-its-wired`, `spark-to-wheels`) เพื่อให้เนื้อหาและแผนภาพ 2D ยังใช้งานได้เมื่อ GPU ถูกปิด `[Observed]`

---

### ประเภทที่ 7: Circuit + Current-Flow Animation, Physical Analogy & 2D Schematic/Breadboard Sync
- **แนวคิดที่สื่อ**: เชื่อมโยงระบบไฟฟ้า/อิเล็กทรอนิกส์ที่มองไม่เห็น (การไหลของกระแส, แรงดัน, ความจุ, สัญญาณ PWM, การลัดวงจร/ความร้อน) ผ่าน 3 มุมมองที่ซิงค์กันทันที: โมเดล 3 มิติ (หรืออุปมาแท็งก์น้ำ) ↔ ผังวงจร 2D Schematic ↔ Breadboard X-ray และเสียงจริง `[Observed]`
- **เว็บที่พบ**:
  - `electronics-101`: 3D Circuit Bench + `InstancedMesh` current particles + **3D Water-Tank Analogy** (`#cap-tank`) + Clickable 2D SVG Schematic (`g[role="button"]`) + Breadboard Modal (`.bv-glow` + `See through the parts` X-ray) + Web Audio 555 tone `[Observed]`
  - `how-its-wired`: 3D Domestic Electrical Bench + `CatmullRomCurve3` current flow (8 styles via `?flow=`) + Fault/Thermal FX (`glow`/`heat`/`spark`/`flash`/`smoke`/`arc`) + Clickable 2D SVG Schematic + Modal zoom + Mains V/Hz localization `[Observed]`
  - `learn-arduino`: 3D Uno & Breadboard + `layers.set(1)` Current Flow Beads (`W_`) + **Sensor/Wave Shaders** (`k_` ultrasonic arcs, light, heat, moisture, force) + 2D Schematic Drawer + Web Audio buzzer/piano `[Observed]`
- **วิธี render ที่เหมาะสม**: **`WebGL2 (Three.js)`** (ใช้ `InstancedMesh` หรือ UV-scrolling `ShaderMaterial` บน `TubeGeometry`/`CatmullRomCurve3` และแยก `layers.set(1)` สำหรับเอฟเฟกต์โปร่งใสไม่ให้โดน ink outline pass) + **`Inline SVG`** (Schematic & Breadboard) + **`Web Audio API`** (`OscillatorNode` + `GainNode` + `visibilitychange` auto-mute) `[Observed]` `[Inferred]`
- **พารามิเตอร์ที่ผู้เรียนปรับได้**: Power On/Off, ค่าอุปกรณ์ (`R`, `C`, `V`, MCB rating `6A–32A` & curve `B/C/D`, สี LED, `delay`), สวิตช์/ปุ่มกดค้าง, ลัดวงจร/เพิ่มโหลด, Mains `100–240V` & `50/60Hz`, เปิด/ปิด current flow & labels `[Observed]`
- **ระดับความยาก**: **ยาก** (ต้องออกแบบ ID ชิ้นส่วนให้ซิงค์แบบ 2 ทางระหว่าง 3D Raycast, SVG Schematic, Breadboard grid `Oc(col, row)` และ Inspector/Code parameters รวมถึงการคุม `dt` clamping ใน transient solver) `[Observed]` `[Inferred]`
- **ข้อเสนอสำหรับการสร้างซ้ำ**:
  - สร้าง **Shared Component Registry** ที่ผูก `partId` เดียวเข้ากับ (1) 3D Mesh + anchor, (2) SVG Schematic `<g data-part>`, (3) Breadboard pin coordinates และ (4) Solver parameter key `[Inferred]`
  - ออกแบบ 2D Interactive SVG Schematic ให้ทำงานได้โดยตรงจาก `solve()` ก่อน แล้วค่อยต่อ 3D Bench ทับเป็น progressive layer เพื่อการันตี fallback ที่สมบูรณ์ `[Observed]` `[Inferred]`

---

### ประเภทที่ 8: Terrain / Multi-Viewport Engineering Telemetry & 2D Kinematics Canvas
- **แนวคิดที่สื่อ**: จำลองระบบวิศวกรรมภาคสนามที่มีภูมิประเทศและฟิสิกส์พลวัต (heightfield, contact kinematics, path planning) โดยผสาน 3D scene หลักเข้ากับหน้าต่างฉายภาพ 3 มุมมองแบบเขียนแบบ (Front/Side/Top) และแผนภาพกลศาสตร์/โหลดแบบ real-time 60fps `[Observed]`
- **เว็บที่พบ**:
  - `fable-rover`:
    - Procedural Heightfield Terrain + Contour lines (`onBeforeCompile` vertex displacement + `fwidth()`) + LiDAR sweep & Hazard/A* grid (73×73) + Wheel tracks ribbon & dust sprites `[Observed]`
    - **Orthographic Tri-View (`#mini`)**: Secondary `WebGLRenderer` แบ่ง 3 ช่อง (`setViewport`/`setScissor`) เรนเดอร์ Front/Side/Top ใน `LINE` mode `[Observed]`
    - **2D Kinematics & Load Canvas (`#susp`, `#loads`)**: Canvas 2D วาดภาพตัดขวาง Rocker-Bogie (ซ้ายทึบ/ขวาประ) เหนือโปรไฟล์พื้น + กราฟแท่งแรงกด 6 ล้อ (`kN`) `[Observed]`
    - **Dynamic Scalebar (`#scalebar`)**: SVG คำนวณ 1-2-5 sequence ตามระยะกล้อง `[Observed]`
  - `backcountry-101`: **Topographic Map Ground (`2048×1009` Canvas2D)** + 3D `mapSymbols` + spatial `clear` radius filter รอบจุดฝึก `[Observed]`
- **วิธี render ที่เหมาะสม**: **`WebGL2`** (Heightfield shader + secondary orthographic renderer) + **`HTML5 Canvas 2D`** (สำหรับกราฟิก 2 มิติที่อัปเดตทุกเฟรม 60fps เช่น `#susp`, `#loads`, หรือ texture map ความละเอียดสูง) + **`Inline SVG`** (สำหรับเส้นบอกขนาด Dims & Scalebar ที่ต้องการตัวเลขคมชัด) `[Observed]` `[Inferred]`
- **พารามิเตอร์ที่ผู้เรียนปรับได้**: Terrain Profile (9 แบบ รวมถึง Mars vs Lunar 1/6g), Autonomous Mode / Manual Drive (`W/S/A/D`, Throttle `-100..100`, ดับเบิลคลิกวาง waypoint), Time of Day (`SOL` -1H/+1H), 7 ระบบย่อยของรถ (Reactor, Radiator, Solar, LiDAR, Soil, Scout, Floodlights), Camera `VIEW 1–5` `[Observed]`
- **ระดับความยาก**: **ยาก** (ต้องรักษา **CPU–GPU Heightfield Parity** ให้สมการความสูงใน JS กับ GLSL ตรงกัน 100% มิฉะนั้นล้อจะลอยหรือจมดิน, รวมถึงตัวแก้ Rocker-Bogie kinematics และ Adaptive DPR Governor) `[Observed]` `[Inferred]`
- **ข้อเสนอสำหรับการสร้างซ้ำ**:
  - ถ้าต้องการลดความเสี่ยง CPU–GPU parity ให้สร้าง heightfield บน CPU เป็น `Float32Array` grid แล้วส่งขึ้น GPU เป็น `DataTexture` (`RGBAFormat`/`RedFormat`) ให้ vertex shader อ่านค่าเดียวกันโดยตรง `[Inferred]`
  - ครอบ secondary viewports (`#mini`) และ 2D telemetry canvases ด้วย viewport-height/width guards เพื่อซ่อนอัตโนมัติบนจอเตี้ยหรือมือถือ `[Observed]`

---

### ประเภทที่ 9: 2D Quantitative Charts & Live Truth Tables
- **แนวคิดที่สื่อ**: แสดงพฤติกรรมเชิงปริมาณของระบบที่กำลังจำลองแบบเรียลไทม์ (เช่น การประจุตัวเก็บประจุ RC, คลื่น 555 timer, เส้นโค้งทริปของเบรกเกอร์ Type B/C/D, การสะสมความร้อนของสายไฟ, กราฟความสัมพันธ์ X-Y, และตารางความจริงลอจิก) `[Observed]`
- **เว็บที่พบ**:
  - `electronics-101`: Live Time-Series (`hc`: circular buffer ~10 วินาที + threshold markers `1/3`–`2/3` Vcc, `63% · after one τ`), X-Y Transfer Curve (`gc`), Live Truth Table (`_c`) ใน `.chart-card` ที่พับเก็บ/ลากปรับขนาดได้ `[Observed]`
  - `how-its-wired`: Log-Log Trip Characteristic Curve (Type B/C/D + จุดกระแสจริง), Thermal & Environmental Time-Series (`PVC 70 °C` threshold), XY Relationship Chart (`kind: 'xy'`) ใน `#chart-card` `[Observed]`
- **วิธี render ที่เหมาะสม**: **`Dynamic Inline SVG`** (เพียงพอและคมชัดมากสำหรับเส้นโค้ง 1–3 เส้น, threshold dashed lines, log-log grid และ truth table ที่อัปเดตบน circular buffer) `[Observed]` `[Inferred]`
- **พารามิเตอร์ที่ผู้เรียนปรับได้**: การปรับขนาดการ์ดกราฟ (`Resize` / double-click reset), พับเก็บ (`Fold`), และพารามิเตอร์ของวงจรที่ส่งผลต่อจุดทำงาน/ความชันของกราฟทันที (`R`, `C`, MCB rating/type, โหลด, อินพุตลอจิก) `[Observed]`
- **ระดับความยาก**: **กลาง** (ตัววาด SVG chart ทำได้ง่าย–กลาง แต่ต้องระวังการ clamp `dt` ของ simulation และรองรับสเกล log-log ให้แม่นยำ) `[Observed]` `[Inferred]`
- **ข้อเสนอสำหรับการสร้างซ้ำ**:
  - สร้าง Chart Widget เดียวที่รับ config แบบ declarative (`kind: 'time' | 'xy' | 'loglog' | 'truth'`) คู่กับ `RingBuffer` เก็บประวัติจุด `(t, v)` เพื่อลด GC pressure `[Observed]` `[Inferred]`

---

### ประเภทที่ 10: 3D-to-2D Projected Callout Pins, Leader Lines & Thumbnail Pipelines
- **แนวคิดที่สื่อ**:
  1. เชื่อมโยงคำศัพท์/ค่าที่อ่านได้สด (`300 mA`, `FUEL WOOD`, `PIN 13`) เข้ากับตำแหน่งจริงบนโมเดล 3 มิติแม้ผู้ใช้จะหมุนหรือซูมกล้อง `[Observed]`
  2. แสดงภาพตัวอย่างบทเรียนในเมนู/carousel ด้วยภาพจากโมเดล 3 มิติจริงโดยไม่เพิ่มภาระ network หลายสิบ request `[Observed]`
- **เว็บที่พบ**:
  - Callout Pins & Leaders: `backcountry-101`, `electronics-101` (`svg.leaders` + `blockers()`), `fable-rover` (`#overlay` + `.occluded` dashed state), `how-its-wired` (`#side-lines` + `#side-labels`), `learn-arduino` (`svg.leaders` + `svg.insp-lines`), `spark-to-wheels` (`#tip` + `.insp-lines`) `[Observed]`
  - Thumbnail Pipelines: `backcountry-101` (Sprite-Atlas `/thumbs/{id}.webp` ตัดด้วย Canvas2D เป็น `blob:` PNG + fallback `?thumbs=live`), `electronics-101` & `learn-arduino` & `spark-to-wheels` (Runtime Offscreen WebGL snapshot เป็น `blob:` URLs) `[Observed]`
- **วิธี render ที่เหมาะสม**:
  - Callout Pins: **`WebGL2 projection (`Vector3.project(camera)`)` -> `SVG <path>` (leader lines) + `HTML/DOM` (pills/text)** `[Observed]`
  - Thumbnails: **Build-time Pre-baked WebP Sprite Atlas + Canvas2D Slicer** (แนะนำเหนือกว่า runtime WebGL pre-render เพราะใน `electronics-101` และ `learn-arduino` การ render 16–68 ภาพตอนบูตทำให้เกิด startup blocking บน software WebGL) `[Observed]` `[Inferred]`
- **พารามิเตอร์ที่ผู้เรียนปรับได้**: Toggle แสดง/ซ่อน Labels (`K`, `C`, Settings), คลิกป้ายเพื่อโฟกัสกล้องไปยังชิ้นส่วนนั้น, `?thumbs=live` (dev mode ใน `backcountry-101`) `[Observed]`
- **ระดับความยาก**: **กลาง–ยาก** (การ project 3D→2D ง่าย แต่ **2D Screen-space Collision Avoidance** ไม่ให้ป้ายทับกันเอง, ทับ HUD, และสลับเส้นประเมื่อถูกบัง `.occluded` ต้องจูนละเอียด) `[Observed]` `[Inferred]`

---

## 4. เกณฑ์การเลือกวิธี Render (Rendering Decision Matrix)

| เกณฑ์การพิจารณา | `DOM + CSS / WAAPI` | `Inline SVG + rAF` | `HTML5 Canvas 2D` | `WebGL2 (Three.js)` |
|---|---|---|---|---|
| **เหมาะกับโดเมนใด** | Code tracer, Packet Inspector, ตารางข้อมูล, Simulated App UI `[Observed]` | Isometric architecture/algo, Sequence diagrams, 2D Schematics, Live Charts, Leader lines `[Observed]` | กราฟิก 2D อัปเดต 60fps หนักๆ (Kinematics, Wheel loads), Map/Noise texture generation `[Observed]` | วัตถุ 3D หมุนสำรวจได้, Cutaway/X-Ray, Terrain heightfield, Current particles `[Observed]` |
| **ความคมชัดของตัวอักษร** | ดีที่สุด (Native font subpixel) `[Inferred]` | ดีมาก (Vector sharp ทุก zoom) `[Inferred]` | ปานกลาง (ต้องคูณ DPR และจัดการเอง) `[Inferred]` | ต่ำกว่าเมื่อเอียง (มักใช้ CanvasTexture หรือ DOM overlay ช่วย) `[Observed]` |
| **ขีดจำกัดจำนวน Elements** | ~หลักร้อย–พัน nodes `[Inferred]` | ~100–1,000 nodes (เกิน 2,000+ อาจเริ่มหน่วง DOM) `[Observed]` `[Inferred]` | หลายพัน–หมื่น shapes ต่อเฟรม `[Inferred]` | หลายแสน triangles (ใช้ `InstancedMesh` ลด draw calls) `[Observed]` |
| **Bundle & Boot Overhead** | เบาสุด (~130–250 KB) `[Observed]` | เบา (~170–250 KB) `[Observed]` | เบา ไม่ต้องโหลด engine ใหญ่ `[Inferred]` | หนัก (+150–317 KB Three.js + shader warm-up 1–5 วิ) `[Observed]` |
| **Accessibility & Text Selection** | ดีที่สุด (`role`, `aria-*`, screen reader) `[Observed]` | ดี (`<g role="button">`, `aria-label`) `[Observed]` | ต่ำ (เป็น bitmap เดียว ต้องทำ DOM mirror หากต้องการ a11y) `[Inferred]` | ต่ำ (ต้องพึ่ง DOM overlay callouts & keyboard controls) `[Observed]` `[Inferred]` |

---

## 5. ความขัดแย้ง ช่องว่าง และข้อจำกัดของหลักฐาน (`[Unknown]`)

1. **ความไม่สอดคล้องของภาพถ่าย 3D ในสภาพแวดล้อม Headless**:
   - ใน `how-its-wired.md` และ `spark-to-wheels.md` ตัว WebGLRenderer ล้มเหลวใน headless Chromium ทำให้ screenshot แสดงการ์ด fallback `3D VIEW UNAVAILABLE` (`[Observed]`) ดังนั้นรายละเอียด visual ของ 3D scene จริงจึงสังเคราะห์จาก JS bundles (`[Observed]`) และ `[Inferred]` ไม่ใช่จากภาพเรนเดอร์ GPU จริง (`[Unknown]`)
   - ใน `electronics-101.md` และ `learn-arduino.md` การ pre-render thumbnails ตอนบูต (68 ภาพ และ 16 ภาพตามลำดับ) ทำให้หน้าจอ desktop ใน headless Chromium ติด preloader เกินเวลาที่ script รอ (หรือชน timeout 20s ใน `electronics-101`) `[Observed]`
   - ใน `backcountry-101.md` ภาพตัวอย่าง `forage` ยังค้างสถานะ `is-revealing` จึงไม่เห็นโมเดลพืช 3 มิติใน screenshot นั้น `[Observed]`
2. **บทเรียนที่ยังไม่ถูกเปิดดูครบทั้งหมด (`[Unknown]`)**: เว็บที่มีบทเรียนจำนวนมาก (`byte-sized-algorithms` 86 บท, `electronics-101` 68 บท, `well-structured-queries` 57 บท, `designed-to-scale` 40 บท, `protocol-explorer` 39 บท, `how-its-wired` 37 บท, `spark-to-wheels` 32 บท, `backcountry-101` 19 บท, `learn-arduino` 16 บท) ถูกเปิดตรวจสอบแบบ rendered จริงเว็บละ 1–3 บท และตรวจโครงสร้างที่เหลือจาก JS bundle จึงอาจมี micro-visualization เฉพาะบทที่ไม่ได้เปิดเห็นด้วยตา `[Unknown]`
3. **ฟีเจอร์ที่ปิดไว้หรือสถานะ `Coming Soon`**:
   - `byte-sized-algorithms`, `designed-to-scale`, `well-structured-queries` มีเมนู `Practice`, `Cheatsheets`, `Challenges`, `Progress`, `Design Lab` ที่ยังไม่เปิดใช้งานจริง `[Observed]`
   - `fable-rover` มี `#nav-card` (`#nav`) และ `#power-card` (`#power`) ที่ถูก comment ปิดใน HTML แม้มีโค้ด Canvas2D ใน bundle `[Observed]`
   - `designed-to-scale` มีโมดูล `speechSynthesis` (`readAloud: !1`) ปิดไว้ `[Observed]`
