# รายงานวิเคราะห์เว็บ Interactive Learning: Spark to Wheels (`spark-to-wheels`)

- **URL เป้าหมาย**: `https://spark-to-wheels.vercel.app/` `[Observed]`
- **ชื่อเรื่อง / ผู้สร้าง**: *Spark to Wheels* โดย Dilum Sanjaya (`@DilumSanjaya`) `[Observed]` (จาก `<meta name="author">` และลิงก์ส่วนหัว)
- **วันที่ตรวจสอบ**: 2026-12-04

---

## A. ภาพรวมและแนวทางการสอน

- **วัตถุประสงค์และขอบเขตเนื้อหา**: สอนกลไกการทำงานของรถยนต์แบบแยกทีละระบบตั้งแต่ระบบจุดระเบิด เครื่องยนต์ ระบบเชื้อเพลิง ระบบส่งกำลัง ระบบขับเคลื่อน พวงมาลัย เบรก และช่วงล่าง รวม **32 บทเรียนใน 8 หมวด (chapters)** `[Observed]` (จาก `og:description` และโครงสร้าง registry `Lo.chapters` ใน `index-t0WY3mWo.js`: *The engine* 8 บท, *Air and fuel* 3 บท, *Ignition* 3 บท, *Transmission* 5 บท, *Driveline* 4 บท, *Steering* 3 บท, *Brakes* 3 บท, *Suspension* 3 บท)
- **รูปแบบการสอน (Pedagogical Pattern)**:
  1. **Dual-Pane Spatial + Editorial Layout**: ฝั่งซ้าย (หรือด้านบนบนจอแคบ) เป็นเวที 3D (`#stage`) ที่ทำงานแบบ real-time animation พร้อมป้ายชี้ชิ้นส่วน (callout labels) และฝั่งขวาเป็นแผงเนื้อหาแบบ 3+1 แท็บ (`OVERVIEW`, `KEY PARTS`, `STEPS`, และ `Controls` ที่เปิดอัตโนมัติเมื่อบทเรียนนั้นมีตัวควบคุมเฉพาะ) `[Observed]`
  2. **Multi-modal Scaffolding**:
     - *Overview*: เล่าเรื่องเป็นลำดับเหตุ-ผลด้วยภาษาง่ายๆ สลับกับการ์ดแผนภาพ SVG เชิงแนวคิด (schematic diagrams) ที่มีปุ่มขยายดูเต็มหน้าจอ (lightbox) `[Observed]`
     - *Key Parts*: แยกรายการชิ้นส่วนสำคัญ (เช่น 10 ชิ้นส่วนใน *The four-stroke cycle* หรือ 9 ชิ้นส่วนใน *The differential*) เป็นปุ่มกดที่มีภาพประกอบย่อ + คำอธิบายหน้าที่ และเชื่อมโยงกับการเลือก/โฟกัสชิ้นส่วนในฉาก 3D `[Observed]` / `[Inferred]` (จากโครงสร้าง `parts` ที่มี `anchor` และ `insp-focus` ใน bundle)
     - *Steps*: ซิงโครไนซ์คำอธิบายทีละขั้นกับสถานะ animation ของฉาก 3D ผ่าน `data-phase` และ callback `onPhase` `[Observed]`
     - *Inspector & Live Controls*: ผู้เรียนสามารถคลิกชิ้นส่วนใน 3D เพื่อเปิดการ์ด `Inspector` พร้อมเส้น leader SVG (`insp-leader`) และปุ่ม `Zoom to it` / `Run to see it` รวมถึงปรับพารามิเตอร์เฉพาะบทเรียน (เช่น คันเกียร์ H-gate, PRNDL quadrant, shift paddles, toggle, slider) เมื่อบทเรียนนั้นรองรับ `[Observed]`
  3. **การติดตามความก้าวหน้าและหลายภาษา**: มีตัวเก็บสถานะบทเรียนที่ดูแล้วใน `localStorage` (พร้อมปุ่ม `Reset progress`) และรองรับ **21 ภาษา** (อังกฤษ + 20 ภาษาแปลแบบ dynamic import รวมถึงภาษา RTL เช่น อาหรับและฮีบรู) `[Observed]` (จากรายการภาษาและ `i18n/*/lessons/*.js` ใน bundle)
  4. **Graceful Degradation เมื่อไม่มี WebGL**: หากเบราว์เซอร์ปิดหรือใช้ WebGL ไม่ได้ แอปจะซ่อน canvas แล้วแสดงการ์ดแจ้งเตือน `3D VIEW UNAVAILABLE` ใน `#stage` ขณะที่บทเรียนข้อความ แผนภาพ SVG 2D และรายการชิ้นส่วนยังคงใช้งานได้ครบ `[Observed]` (เห็นจริงใน `desktop-home.png`, `mobile-home.png`, `lesson-desktop-home.png` และฟังก์ชัน `Ks()` ใน bundle)

---

## B. Tech stack และสถาปัตยกรรม

| เลเยอร์ | เทคโนโลยีที่ตรวจพบ | หลักฐาน & ความมั่นใจ |
| :--- | :--- | :--- |
| **Build & Bundling** | Vite (ES modules + code-splitting chunks + `__vite__mapDeps`) และ Lightning CSS (พบ `--lightningcss-light`/`--lightningcss-dark` ใน computed CSS vars) | `[Observed]` จาก `telemetry.json` (`hasVite: true`, `cssVars`) และหัวไฟล์ `index-t0WY3mWo.js` |
| **UI Framework** | **Vanilla TypeScript / JavaScript DOM** (ไม่มี React, Vue, Svelte, Tailwind) สร้าง DOM ด้วย template literal, `document.createElement`, `document.createElementNS` และ state management แบบ imperative object (`Q`) | `[Observed]` จาก `telemetry.json` (`hasReactRootKey/hasVueApp/hasSvelteClass: false`) และ `index-t0WY3mWo.js` |
| **3D Engine** | **Three.js** (เรนเดอร์ผ่าน WebGL2 context บน `<canvas id="board-canvas">`) ใช้ `ShaderMaterial`, `MeshStandardMaterial`, `InstancedMesh`, `Raycaster`, `PerspectiveCamera`, `OrthographicCamera`, `PMREMGenerator`/environment และ geometry แบบ procedural (`ExtrudeGeometry`, `LatheGeometry`, `TubeGeometry`, `CatmullRomCurve3`, primitives) **ไม่พบการโหลดไฟล์ `.glb`/`.gltf` จาก network** | `[Observed]` จาก `kit-C3f__pYY.js`, `network-resources.json`, `canvasContextsCaptured` (`webgl2`) และข้อความแจ้งเตือน WebGL |
| **2D Graphics & Icons** | **Inline SVG** สำหรับแผนภาพบทเรียน (`407×214px` ฯลฯ), เส้น leader ของ inspector (`insp-lines` / `insp-leader`), ไอคอน UI, และรูปย่อประกอบชิ้นส่วน/การควบคุม | `[Observed]` จาก `svgSummary` (56 SVGs ในหน้าแรก, 44 SVGs ใน `#differential`) และ CSS classes ใน bundle |
| **Styling & Typography** | CSS variables แบบ warm blueprint/manual (`--bg: #faf0da`, `--red: #b3281f`, `--ink: #24211d`) + ฟอนต์ **Barlow**, **Barlow Condensed**, **Barlow Semi Condensed**, **JetBrains Mono** แบบ self-hosted `.woff2` (รูปแบบชื่อไฟล์แบบ `@fontsource`) | `[Observed]` จาก `telemetry.json` (`loadedFonts`, `cssVars`) และ `network-resources.json` |
| **Routing & Persistence** | Hash-based SPA routing (`#<lesson-id>` เช่น `#differential`, `#distributor`) + `localStorage` (`spark-to-wheels:settings` และคีย์ความก้าวหน้า) | `[Observed]` จาก `location.hash` และ `localStorage` calls ใน `index-t0WY3mWo.js` |
| **Hosting & Delivery** | Static SPA บน **Vercel** (`cache-control: public, max-age=31536000, immutable` สำหรับ `/assets/*` และ `max-age=0, must-revalidate` สำหรับ HTML/manifest/favicon) | `[Observed]` จาก `network-resources.json` |

### สถาปัตยกรรมโมดูล (Code-Splitting)
1. **Shell & Lesson Content (`index-t0WY3mWo.js`)**: คุม layout, hash routing, registry ของ 8 chapters / 32 lessons, คำอธิบายบทเรียนภาษาอังกฤษ (source), inline SVG schematics, tab panel, modal/flyout, และ keyboard shortcuts (`R`/`Home` reset, `[`/`]` เปลี่ยนบทเรียน, `Space` play/pause, `C` toggle labels, `Esc` ปิด/ยกเลิกเลือก) `[Observed]`
2. **3D Kit (`kit-C3f__pYY.js`)**: รวม Three.js core และ helper สำหรับสร้างเรขาคณิตเครื่องกล/materials/shaders/raycasting `[Observed]` / `[Inferred]` (จากขนาด 935 KB uncompressed และ symbols ของ Three.js ที่ export ออกไปให้ `index`, `stage`, `cycle`, `thumbs`)
3. **3D Stage & Cycle Modules (`stage-MrpyxiA8.js`, `cycle-vOyQeQmk.js`)**: โหลดแบบ async ระหว่างบูต (`BoardStage`) เพื่อสร้าง `<canvas>` scene, จัดการ camera rig, lighting, loop animation, และส่งค่าสถานะ (`isHome()`, `selectionScreen()`, `onPhase`, `controls`) กลับมาอัปเดต DOM UI `[Observed]`
4. **Dynamic 3D Thumbnails (`thumbs-4o5D4UfF.js`)**: โหลดภายหลังเมื่อ WebGL พร้อม (`renderThumbnails`) เพื่อใช้ `renderer` และ `scene.environment` ของ stage สร้างภาพ preview ของการ์ดบทเรียนใน tray ด้านล่าง `[Observed]`
5. **Lazy i18n Modules (`./i18n/<lang>/lessons/<slug>.js`)**: แยก chunk รายภาษา × รายบทเรียน (รวม dynamic import map กว่า 692 รายการ) โหลดเฉพาะภาษาและบทเรียนที่ผู้ใช้เลือก `[Observed]`

---

## C. รายการ UI element (Element Inventory)

| element | หน้าที่ | ตำแหน่ง/หน้าที่พบ | ทำงานอย่างไร (event/state) | ทำซ้ำได้ยากแค่ไหน (ง่าย/กลาง/ยาก) |
| :--- | :--- | :--- | :--- | :--- |
| **Top Brand & Attribution Bar** | แสดงโลโก้ + ชื่อ `SPARK TO WHEELS` (ลิงก์ `#distributor`), เครดิตผู้สร้าง (`x.com/DilumSanjaya`), ตัวเลือกภาษา (`EN`), ปุ่ม `Settings` | Header ด้านบนสุดทุกหน้า `[Observed]` | คลิกปุ่มภาษา/Settings เปิด flyout menu (`ms` manager) และอัปเดต `Q.settings` ใน `localStorage` `[Observed]` | **ง่าย** |
| **Language Flyout Menu** | เปลี่ยนภาษา 21 ภาษา พร้อม badge รหัสภาษาและรองรับ `rtl: true` (AR/HE) | Flyout ใต้ปุ่ม `EN` `[Observed]` | คลิก `[data-lang]` เรียก `setSetting('lang', ...)`, dynamic import chunk ภาษา, และสั่ง re-render เนื้อหา `[Observed]` | **กลาง** (จัดการ lazy i18n + RTL layout) |
| **Settings Flyout Menu** | เปิด/ปิด Callout labels (`C`), Grid, Auto-rotate เมื่อ idle, Reduce motion, และปุ่ม `Reset progress` | Flyout ใต้ไอคอนฟันเฟือง `[Observed]` | Checkbox `data-setting` sync ทั้ง `Q.settings`, `localStorage`, และ setter ของ `BoardStage` (`setGrid`, `autoRotate`, `setReducedMotion`) `[Observed]` | **ง่าย** |
| **3D Viewport (`#stage` + `#board-canvas`)** | พื้นที่หลักสำหรับแสดงและหมุน/ซูม/คลิกชิ้นส่วนโมเดล 3D หรือแสดง fallback card เมื่อไม่มี WebGL | ฝั่งซ้ายบน desktop / ด้านบนบน mobile `[Observed]` | Pointer events + wheel บน canvas สำหรับ orbit/pan/zoom และ `Raycaster` สำหรับเลือกชิ้นส่วน; ถ้า WebGL init ล้มเหลวใส่ class `.no-webgl` `[Observed]` | **ยาก** |
| **Floating Stage Control Pill** | ปุ่มลอย 6 ปุ่ม: Labels toggle, Play/Pause, Zoom in (`+`), Zoom out (`-`), Quarter turn, Reset view (`Home`) | มุมล่างขวาของ `#stage` `[Observed]` (หมายเหตุ: ใน screenshot เห็น 4 ปุ่มบน canvas fallback คือ `+`, `-`, quarter turn, reset และเมื่อ 3D รันปกติจะแสดงปุ่ม Labels/Pause เพิ่ม `[Inferred]` จาก `telemetry.json` ที่พบปุ่มทั้งหมดใน DOM) | Click หรือ hotkey (`Space`, `C`, `R`, `Home`) สั่งเมธอดของ `$` (`BoardStage`) และอัปเดต `aria-pressed` `[Observed]` | **ง่าย–กลาง** |
| **3D Callout Pins & Part Inspector (`#tip` + `.insp-lines`)** | แสดงป้ายชื่อชิ้นส่วนรอบโมเดล และการ์ด Inspector พร้อมเส้น leader SVG ชี้จุด 3D เมื่อคลิกชิ้นส่วน | ซ้อนทับบน `#stage` `[Observed]` | `onFrame` ฉายพิกัด 3D → 2D (`selectionScreen()`) อัปเดต `<path>` + `<circle class="dot-end">` ของ `.insp-leader` ทุกเฟรม; ในการ์ดมีปุ่ม `Zoom to it`, `Run to see it`, และ inline `insp-switch` `[Observed]` | **ยาก** (ต้องคำนวณ 3D-to-2D projection และป้องกันป้ายซ้อนทับ) |
| **Chapter Selector Badge & Tray** | ปุ่มมุมล่างซ้ายของ `#stage` (เช่น `THE ENGINE`, `DRIVELINE`) สำหรับสลับหมวดบทเรียน | มุมล่างซ้ายเหนือการ์ดบทเรียน `[Observed]` | คลิกเปิด flyout รายการ 8 หมวด (`[data-chapter]`), เลือกแล้วเปลี่ยน `Q.chapter` และรีเฟรช carousel `[Observed]` | **ง่าย** |
| **Lesson Carousel Tray** | แถบการ์ดบทเรียนแนวนอนของหมวดปัจจุบัน แสดงเลขข้อ ชื่อ จำนวน parts สถานะเล่น/ดูแล้ว และปุ่มลูกศรซ้าย/ขวา (`Earlier lessons` / `More lessons`) | ด้านล่างของ `#stage` `[Observed]` | คลิกการ์ดเปลี่ยน `location.hash` และโหลดบทเรียนใหม่; ปุ่มลูกศรเลื่อน scroll แนวนอน; thumbnails 3D ถูกเรนเดอร์ใส่เมื่อ WebGL พร้อม `[Observed]` | **กลาง** |
| **Lesson Tab Panel (`OVERVIEW` / `KEY PARTS` / `STEPS` / `Controls`)** | แผงเนื้อหาการสอนฝั่งขวา พร้อม breadcrumb footer (`CHAPTER > LESSON X OF Y`) และปุ่ม Previous/Next lesson | คอลัมน์ขวาบน desktop / ด้านล่างบน mobile `[Observed]` | `role="tab"` สลับ tab pane; `Controls` tab ถูกซ่อน (`hidden`) ถ้าบทเรียนไม่มี input controls; ปุ่ม `<` / `>` หรือคีย์ `[` / `]` ไปบทเรียนก่อน/ถัดไป `[Observed]` | **ง่าย–กลาง** |
| **Schematic Diagram Card & Lightbox Modal** | การ์ดแผนภาพ SVG 2D ประกอบคำอธิบายในแท็บ `OVERVIEW` พร้อมปุ่มขยาย (`Enlarge the diagram: ...`) | แทรกในบทความ `OVERVIEW` `[Observed]` | คลิกปุ่มมุมขวาบนของการ์ดเปิด modal (`role="dialog"`, `.schem-big`) สำหรับดูแผนภาพขนาดใหญ่พร้อมคำอธิบายและปุ่มปิด (`Esc` / `.schem-close`) `[Observed]` | **ง่าย** |
| **Interactive Mechanical Controls (`.controls`)** | ชุดควบคุมจำลองเฉพาะบทเรียน: `gate` (H-pattern gear shifter), `quadrant` (PRNDL lever), `paddles`, `toggle`, `range` slider, `ctl-auto`, และ `ctl-readout` | แท็บ `Controls` ในแผงขวา (เมื่อฉากมี `controls`) `[Observed]` | Input event อัปเดต state ของซีน 3D แบบ real-time และอัปเดตตัวเลขผลลัพธ์ใน `<output>` / `.ctl-readout` `[Observed]` | **กลาง–ยาก** (ขึ้นกับตรรกะฟิสิกส์/เกียร์ของแต่ละบทเรียน) |

---

## D. รูปแบบ Visualization (Visualization Catalog)

*(จัดเป็น 3 หมวดกลางตามลักษณะการแสดงผลและการโต้ตอบ)*

### หมวด 1: 3D Procedural Mechanical Assemblies (WebGL2 / Three.js)
> **หมายเหตุหลักฐาน**: ใน environment ของ `inspect-site.mjs` ตัว WebGL context ไม่สามารถทำงานได้ จึงเห็นสถานะ fallback ในภาพนิ่ง (`desktop-home.png`, `lesson-desktop-home.png`) รายละเอียดการ render ต่อไปนี้มาจากการตรวจสอบ `kit-C3f__pYY.js` และ `index-t0WY3mWo.js` `[Observed]` ร่วมกับ `[Inferred]` สำหรับลักษณะภาพขณะทำงานจริงบน WebGL

| ชื่อ | แนวคิดที่สื่อ | วิธี render (SVG/canvas/WebGL/DOM) | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Interactive 3D Mechanical Cutaway Stage** (`#board-canvas`) | โครงสร้างภายในและการเคลื่อนที่สัมพันธ์ของชิ้นส่วนรถยนต์ทั้ง 32 ระบบ (เช่น ลูกสูบ-วาล์ว-เพลาข้อเหวี่ยงใน *Four-stroke cycle*, เฟืองดอกจอกใน *Differential*) | **WebGL2 / Three.js** สร้างเรขาคณิตแบบ **Procedural** (`ExtrudeGeometry`, `LatheGeometry`, `TubeGeometry`, `InstancedMesh`, `ShaderMaterial`, `MeshStandardMaterial`) ไม่ใช้ `.glb` ภายนอก `[Observed]` | Lesson state + ฟังก์ชันคณิตศาสตร์/จลนศาสตร์ (kinematics) ของแต่ละระบบ และรายการ `parts` ที่มี `anchor` `[Observed]` | Orbit/pan/zoom ด้วยเมาส์/สัมผัส, ปุ่ม Quarter turn & Reset view, คลิกเลือกชิ้นส่วนผ่าน `Raycaster` เพื่อเปิด Inspector `[Observed]` | `requestAnimationFrame` ลูปต่อเนื่อง, Play/Pause, Auto-rotate เมื่อ idle, รองรับ `prefers-reduced-motion` (`Near-instant transitions`) `[Observed]` | Play/Pause, Callout labels (on/off), Grid (on/off), Auto-rotate, Reduce motion, และตัวแปรเฉพาะบทเรียนจากแท็บ `Controls` `[Observed]` | แยก `StageEngine` (camera, lighting, raycast, loop) ออกจาก `LessonRig` ที่นิยาม procedural meshes + `update(t, params)` เพื่อไม่ต้องโหลดโมเดล 3D หนักๆ `[Inferred]` |
| **3D-to-2D Callout Pins & Leader Inspector** (`#tip`, `.insp-lines`) | ชี้ตำแหน่งชิ้นส่วนจริงในโมเดล 3 มิติพร้อมคำอธิบายและปุ่มสั่งดูใกล้/เล่นให้ดู | **Hybrid WebGL + SVG/DOM Overlay** (projection พิกัด 3D → 2D อัปเดต `<svg class="insp-lines">` และ DOM label ทุกเฟรมใน `onFrame`) `[Observed]` | Metadata `parts` (`anchor`, `name`, `desc`) ของบทเรียนปัจจุบัน + ตำแหน่ง world matrix ของ mesh `[Observed]` | Hover/click ที่ปุ่มหรือชิ้นส่วน 3D, กด `Zoom to it` (โฟกัสกล้อง), `Run to see it` (เล่นแอนิเมชัน), หรือสลับโหมด `insp-switch` `[Observed]` | อัปเดตเส้น leader และพิกัด 2D แบบ frame-synchronized 60fps; camera transition นุ่มนวล (หรือเกือบทันทีเมื่อเปิด reduce motion) `[Observed]` | Toggle เปิด/ปิดป้ายทั้งหมด (`C`), เลือกชิ้นส่วนเฉพาะ `[Observed]` | ใช้ `Vector3.project(camera)` ใน `onFrame` และดึงเฉพาะ active selection เพื่อลด DOM reflow ระหว่างหมุนกล้อง `[Inferred]` |

### หมวด 2: Interactive Mechanical Input Widgets (DOM / SVG Controls)

| ชื่อ | แนวคิดที่สื่อ | วิธี render (SVG/canvas/WebGL/DOM) | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Gearbox Gate / Quadrant / Paddle & Slider Controls** (`.controls`) | ให้ผู้เรียนทดลองเปลี่ยนเกียร์ (H-gate, PRNDL, paddles) หรือปรับค่าตัวแปรของระบบแล้วดูผลลัพธ์เชิงกล/อัตราทดแบบทันที | **DOM + Inline SVG** (`.ctl-gate`, `.ctl-quad`, `.ctl-paddles`, `<input type="range">`, `.ctl-toggle`, `.ctl-readout`) `[Observed]` | โครงสร้าง `controls.inputs` ที่ส่งมาจากฉาก 3D และอัปเดต readout `<dl>` / `.ctl-big` `[Observed]` | คลิก/ลากตำแหน่งเกียร์, กด paddle +/-, ลาก range slider, กด toggle หรือปุ่ม `ctl-auto` `[Observed]` | ตอบสนองทันที (event-driven) และซิงค์ต่อเนื่องกับ animation ใน 3D stage `[Observed]` | ตำแหน่งเกียร์, โหมดอัตโนมัติ (`ctl-auto`), ค่าสวิตช์และตัวแปรต่อเนื่องในแต่ละบทเรียน `[Observed]` | สร้าง control schema กลาง (`gate`, `quadrant`, `paddles`, `toggle`, `range`) ที่ map key → uniform/state ของซีน 3D `[Inferred]` |

### หมวด 3: Conceptual 2D Schematic Diagrams (Inline SVG + Lightbox)

| ชื่อ | แนวคิดที่สื่อ | วิธี render (SVG/canvas/WebGL/DOM) | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Four-Stroke / Phase Cycle Schematics** (เช่น *The four strokes*, *One cycle, two turns*) | สรุปภาพตัดขวาง 4 จังหวะ (0°–720°) และกราฟเวลาการเปิด-ปิดวาล์วเทียบมุมเพลาข้อเหวี่ยง | **Inline SVG** (`407×214px`, 162 nodes, 110 paths; และ `407×182px`, 25 nodes) + ตาราง HTML ประกอบ `[Observed]` | ข้อมูลนิยามไดอะแกรมแบบ declarative ในบทเรียน + โทนสี semantic (ฟ้า = air/fuel, ส้ม = burning, แดง = burned gas) `[Observed]` | อ่านประกอบเนื้อหา + กดปุ่มมุมขวาบนเพื่อขยายเป็น Lightbox dialog ขนาดใหญ่ `[Observed]` | ภาพนิ่งเชิงโครงสร้าง (ไม่มี animation loop บน SVG ใน DOM ที่จับได้) `[Observed]` | ขยาย/ย่อ (Lightbox modal open/close) `[Observed]` | วาดด้วย SVG viewBox คงที่ ใช้ CSS variables สีชุดเดียวกับ 3D stage เพื่อให้โทนสีตรงกันทั้ง 2D และ 3D `[Inferred]` |
| **Kinematic & Ratio Schematics** (เช่น *Half the crank's speed*, *Two wheels, two circles*) | สื่อสารอัตราทดฟันเฟือง (12 vs 24 ฟัน) และระยะทาง/ความเร็วล้อในโค้ง (8.2 m vs 10.6 m, ต่าง 29%) | **Inline SVG** (`407×166px` – `407×182px`, ใช้ paths, arcs, circles, text annotations) `[Observed]` | พารามิเตอร์เรขาคณิตคงที่ของแผนภาพแต่ละบทเรียน `[Observed]` | กดขยาย Lightbox เพื่ออ่านตัวเลข/คำอธิบายละเอียด `[Observed]` | ภาพนิ่ง (มี transition ตอนเปิด/ปิด dialog) `[Observed]` | ขยาย/ย่อ Lightbox `[Observed]` | ใช้ helper สร้าง SVG arc/arrow/dimension line ที่อ้างอิง `--ink`, `--red`, `--line` จาก theme tokens `[Inferred]` |
| **Offscreen 3D Thumbnail Renderer** (`thumbs-4o5D4UfF.js`) | ภาพย่อ 3 มิติของแต่ละบทเรียนในแถบ carousel ด้านล่าง | **WebGL offscreen rendering** ใช้ `renderer` และ `scene.environment` จาก stage หลัก `[Observed]` | รายการบทเรียนใน chapter ที่ยังไม่ถูกแคชภาพ `[Observed]` | แสดงผลอัตโนมัติในการ์ด carousel เมื่อ WebGL ใช้งานได้ `[Observed]` | เรนเดอร์แบบ batch/async ครั้งเดียวหลัง stage พร้อม `[Observed]` | ไม่มี (automatic) `[Observed]` | เรนเดอร์เป็น data URL / canvas snapshot ของมุมกล้องตั้งต้นแต่ละซีนแทนการทำไฟล์ PNG แยก 32 ไฟล์ `[Inferred]` |

---

## E. ทรัพยากรที่ต้องเตรียม (Resource Requirements)

- **3D Models & Textures**: **ไม่ใช้ไฟล์ `.glb`/`.gltf` หรือ image textures ภายนอกเลย** (`network-resources.json` ไม่มีการโหลดไฟล์โมเดลหรือ texture ใดๆ) — โมเดลทั้งหมดสร้างแบบ procedural ด้วย Three.js (`ExtrudeGeometry`, `LatheGeometry`, `TubeGeometry`, `DataTexture`/`CanvasTexture`, `ShaderMaterial`) `[Observed]`
- **Fonts**: ฟอนต์ 4 ตระกูลแบบ self-hosted `.woff2` (`Barlow` 400/600, `Barlow Semi Condensed` 500/600/700, `Barlow Condensed` 700/800, `JetBrains Mono` 400/500 — รวมไฟล์ฟอนต์ที่โหลดจริง 7 ไฟล์ในหน้าแรก) `[Observed]`
  - *License*: ตระกูล Barlow และ JetBrains Mono เป็น open-source fonts (SIL Open Font License 1.1) `[Inferred]` (จากชื่อฟอนต์มาตรฐานและโครงสร้างไฟล์ `@fontsource` Latin `.woff2`)
- **Icons & Graphics**: Inline SVG สำหรับไอคอนทั้งหมด, `favicon.svg` (485 B), `og-image.png` (สำหรับ social share), `site.webmanifest` `[Observed]`
- **Audio / WASM / External Datasets**: ไม่พบ Web Audio (`audioConstructed: false`), ไม่พบไฟล์ `.wasm` หรือ Web Workers (`workersCaptured: []`), และไม่พบ API call ภายนอก — ข้อมูลบทเรียนทั้งหมดฝังเป็น static JS chunks (`i18n` chunks) `[Observed]`
- **API / Env Keys**: ไม่ต้องใช้ API key หรือ backend server (เป็น static site ล้วนบน Vercel) `[Observed]`
- **Browser Requirements**:
  - ต้องรองรับ **WebGL2** และ Hardware Acceleration สำหรับฉาก 3D และ offscreen thumbnails (มีหน้า fallback `3D VIEW UNAVAILABLE` หากปิด/ไม่รองรับ WebGL) `[Observed]`
  - ไม่ต้องการ `COOP`/`COEP` headers (ไม่มี `SharedArrayBuffer` / WASM threads) `[Observed]`
- **ขนาด Bundle และ Performance**:
  - Initial load (หน้าแรกใน `telemetry.json` / `perfResources`): JS 4 ไฟล์ (`index` ~184 KB transfer / 613 KB decoded, `kit` ~317 KB transfer / 935 KB decoded, `stage` ~109 KB transfer / 412 KB decoded, `cycle` ~21 KB transfer / 47 KB decoded) + CSS 1 ไฟล์ (~19 KB transfer / 83 KB decoded) + 7 ฟอนต์ `.woff2` (~160 KB transfer) รวมโหลดเริ่มต้นประมาณ **~810 KB transfer (~2.2 MB decoded)** โหลดแต่ละ resource เสร็จใน ~52–141 ms `[Observed]`
  - เมื่อเปลี่ยนภาษาหรือเปิดบทเรียนอื่น จะโหลด chunk เฉพาะบทเรียนและ `thumbs` เพิ่มแบบ on-demand `[Observed]`
- **วิธีสร้างทดแทนเมื่อไม่มีของจริง**:
  - *3D Procedural Mechanical Assets*: หากสร้างโปรเจกต์ใหม่โดยไม่เขียน procedural mesh generator เองทั้งหมด สามารถสร้างโมเดลชิ้นส่วนเครื่องกลแบบ low-poly/cutaway ใน Blender แล้ว export เป็น `.glb` ที่บีบอัดด้วย Draco/Meshopt หรือใช้ Three.js primitive/Extrude/Lathe helpers สำหรับชิ้นส่วนสมมาตร (เพลา, เฟือง, ลูกสูบ, สปริง) `[Inferred]`
  - *2D Schematics & Icons*: ใช้ระบบ theme CSS variables เดียวกัน (`#faf0da`, `#24211d`, `#b3281f`) วาด Inline SVG เวกเตอร์ใหม่ด้วยโค้ด/Figma โดยแยกเลเยอร์ตามสีสื่อความหมาย `[Inferred]`
  - *Fonts*: ใช้ Google Fonts หรือ `@fontsource/barlow`, `@fontsource/barlow-condensed`, `@fontsource/barlow-semi-condensed`, `@fontsource/jetbrains-mono` ได้ทันที `[Observed]` / `[Inferred]`

---

## F. ข้อมูลสำหรับสร้างซ้ำ

### 1. โครงสร้างโปรเจกต์ขั้นต่ำ (Recommended Minimal Structure)
```text
src/
  main.ts                  # Bootstrap, hash router (#lesson-id), keyboard shortcuts, state Q
  styles/tokens.css        # Warm blueprint CSS variables (--bg, --ink, --red, typography, layout)
  data/
    chapters.ts            # 8 chapters & 32 lesson metadata (id, title, parts, diagrams, steps)
    i18n/                  # Lazy-loaded locale dictionaries & translated lesson text
  ui/
    header.ts              # Brand bar, language flyout, settings flyout
    stage-controls.ts      # Floating pill (+, -, quarter turn, reset, labels, play/pause)
    inspector.ts           # 3D-to-2D projected callout pins, SVG leader lines, part card
    lesson-panel.ts        # OVERVIEW / KEY PARTS / STEPS / Controls tabs + breadcrumb footer
    schematic-modal.ts     # Lightbox dialog สำหรับขยาย SVG diagrams
    carousel.ts            # Chapter selector + horizontal lesson cards
  three/
    stage.ts               # WebGL2 renderer, camera rig, lighting, OrbitControls/custom rig, raycaster, fallback check
    kit.ts                 # Procedural gear/extrude/lathe/tube/spring builders & cutaway materials/shaders
    thumbs.ts              # Offscreen snapshot renderer สำหรับ lesson thumbnails
    scenes/<lesson-id>.ts  # นิยาม 3D rig, phase sync (onPhase), part anchors, และ interactive controls ของแต่ละบทเรียน
```

### 2. ลำดับการสร้างที่แนะนำ
1. **Design Tokens & Dual-Pane Responsive Shell**: วาง layout ฝั่งซ้าย/ขวา, ระบบ tab, hash routing, และ state store + `localStorage` persistence `[Inferred]`
2. **Core 3D Stage & WebGL Fallback**: สร้าง `BoardStage` พร้อมกล้อง, ไฟ, animation loop, `ResizeObserver`, `Raycaster`, และตรวจจับกรณี WebGL ล้มเหลวเพื่อแสดง fallback UI `[Inferred]`
3. **3D-to-2D Projection & Inspector**: ทำระบบฉายพิกัด `anchor` จาก 3D ไปยัง SVG leader line + DOM callout card และฟังก์ชัน `Zoom to it` `[Inferred]`
4. **Procedural Geometry Kit & Lesson Contract**: กำหนด interface มาตรฐานของซีน (`build()`, `update(phase, inputs)`, `parts[]`, `steps[]`, `controls`) แล้วเริ่มสร้างบทเรียนแรกเป็นต้นแบบ (เช่น *Four-stroke cycle*) `[Inferred]`
5. **Custom Controls & Conceptual SVGs**: เพิ่ม schema ของ `Controls` (`range`, `toggle`, `gate`, `quadrant`, `paddles`) และ inline SVG diagrams + Lightbox `[Inferred]`
6. **Offscreen Thumbnails & Lazy i18n**: เพิ่มระบบแคชภาพย่อ 3D และแยกไฟล์แปลภาษาเป็น dynamic chunks `[Inferred]`

### 3. ความเสี่ยงและจุดที่ซับซ้อนที่สุด
1. **ความซับซ้อนของการสร้างโมเดล 3D และ Kinematics แบบ Procedural 32 ระบบ**: เนื่องจากเว็บไม่ใช้ไฟล์ `.glb` การปั้นเฟือง เพลาข้อเหวี่ยง ลูกเบี้ยว หน้าตัดเสื้อสูบ ช่องทางน้ำหล่อเย็น และท่อโค้งทั้งหมดด้วยคณิตศาสตร์/Three.js geometry + shader cutaways มีความซับซ้อนสูงมากและใช้เวลาพัฒนาเยอะที่สุด `[Inferred]`
2. **การ Sync State ระหว่าง 3D Scene, Steps Tab, Controls Tab และ 2D Callout Labels**: ต้องควบคุม timing ระหว่าง camera focus, animation phase, เส้น leader SVG ที่อัปเดตทุกเฟรม, และโหมด `prefers-reduced-motion` ไม่ให้เกิด jitter หรือ layout thrashing `[Inferred]`
3. **Cross-device WebGL Stability**: บนอุปกรณ์/เบราว์เซอร์ที่ปิด hardware acceleration หรือรองรับ WebGL จำกัด จำเป็นต้องมี error boundary และ fallback card ที่ยังคงเปิดให้อ่านเนื้อหาและดูแผนภาพ 2D ได้เหมือนต้นฉบับ `[Observed]`

### 4. ระดับความยากรวม
- **ยาก (High Complexity)** — ตัว UI shell, tab, modal และ SVG 2D อยู่ในระดับกลางค่อนข้างง่าย แต่แกนหลักคือ **32 procedural 3D mechanical simulations ที่ขยับสัมพันธ์กันทางจลนศาสตร์ (kinematics)** พร้อม cutaway shaders และ projected 3D callouts ทำให้ความยากโดยรวมอยู่ในระดับสูง `[Inferred]`

---

## G. ภาคผนวก

### 1. URLs ที่เปิดดู
- หน้าหลัก (default route → *The four-stroke cycle*): `https://spark-to-wheels.vercel.app/` `[Observed]`
- หน้าบทเรียนตัวอย่าง (*The differential*): `https://spark-to-wheels.vercel.app/#differential` `[Observed]`

### 2. Screenshots และไฟล์หลักฐานใน `interactive-learning-skills/analysis/evidence/spark-to-wheels/`
- [desktop-home.png](file:///Users/most-too/Desktop/most-agents-skill/interactive-learning-skills/analysis/evidence/spark-to-wheels/desktop-home.png) (Desktop viewport หน้าหลัก) `[Observed]`
- [mobile-home.png](file:///Users/most-too/Desktop/most-agents-skill/interactive-learning-skills/analysis/evidence/spark-to-wheels/mobile-home.png) (Mobile viewport หน้าหลัก) `[Observed]`
- [telemetry.json](file:///Users/most-too/Desktop/most-agents-skill/interactive-learning-skills/analysis/evidence/spark-to-wheels/telemetry.json) `[Observed]`
- [network-resources.json](file:///Users/most-too/Desktop/most-agents-skill/interactive-learning-skills/analysis/evidence/spark-to-wheels/network-resources.json) `[Observed]`
- [lesson-desktop-home.png](file:///Users/most-too/Desktop/most-agents-skill/interactive-learning-skills/analysis/evidence/spark-to-wheels/lesson-desktop-home.png) (Desktop viewport `#differential`) `[Observed]`
- [lesson-telemetry.json](file:///Users/most-too/Desktop/most-agents-skill/interactive-learning-skills/analysis/evidence/spark-to-wheels/lesson-telemetry.json) `[Observed]`
- [lesson-network-resources.json](file:///Users/most-too/Desktop/most-agents-skill/interactive-learning-skills/analysis/evidence/spark-to-wheels/lesson-network-resources.json) `[Observed]`

### 3. รายการ Network Resources สำคัญ (หน้าหลัก & `#differential`)
- `/assets/index-t0WY3mWo.js` (`application/javascript`, decoded ~613 KB) — main app shell, UI, routing, English lesson content & inline SVG schematics `[Observed]`
- `/assets/kit-C3f__pYY.js` (`application/javascript`, decoded ~935 KB) — Three.js + procedural 3D kit `[Observed]`
- `/assets/stage-MrpyxiA8.js` (`application/javascript`, decoded ~412 KB) — `BoardStage` 3D controller `[Observed]`
- `/assets/cycle-vOyQeQmk.js` (`application/javascript`, decoded ~47 KB) — cycle/scene data module `[Observed]`
- `/assets/index-Bd9DUHj4.css` (`text/css`, decoded ~83 KB) — compiled stylesheet `[Observed]`
- Self-hosted `.woff2` fonts (7 ไฟล์: `barlow`, `barlow-condensed`, `barlow-semi-condensed`, ~22 KB/ไฟล์), `site.webmanifest`, `favicon.svg` `[Observed]`

### 4. ข้อจำกัดและ Unknowns
1. **การเรนเดอร์ภาพ 3D จริงใน Screenshot `[Unknown]`**: ใน environment headless Chromium ที่รัน `inspect-site.mjs` ตัว WebGL ไม่สามารถ initialize `BoardStage` ได้ ทำให้ `#stage` แสดงหน้าจอ fallback (`3D VIEW UNAVAILABLE`) และซ่อน `#board-canvas` (`rectWidth: 0, rectHeight: 0`) แม้ `canvasContextsCaptured` จะจับการเรียก `getContext('webgl2')` ได้ 2 ครั้งก็ตาม จึงไม่สามารถประเมินคุณภาพแสง เงา ความละเอียดโพลิกอน และความลื่นไหลของภาพ 3D ที่เรนเดอร์จริงบน GPU จากภาพนิ่งได้ (รายละเอียด 3D จึงระบุโดยอ้างอิงจาก bundle JS แทน) `[Observed]`
2. **รายละเอียดภายในของ Chunks ที่ไม่ได้ดาวน์โหลด `[Unknown]`**: ตามข้อจำกัดการดาวน์โหลด bundle ไม่เกิน 2 ไฟล์ (`index-t0WY3mWo.js` และ `kit-C3f__pYY.js`) จึงไม่ได้ดาวน์โหลด `stage-MrpyxiA8.js`, `cycle-vOyQeQmk.js`, `thumbs-4o5D4UfF.js` และไฟล์ใน `i18n/*` มา inspect ภายในโดยตรง ทราบเพียง interface การเรียกใช้งานจาก `index-t0WY3mWo.js` `[Observed]`
