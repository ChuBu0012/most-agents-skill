# รายงานวิเคราะห์เว็บ Interactive Learning: Learn Arduino (`learn-arduino`)

- **URL เป้าหมาย**: `https://learn-arduino-red.vercel.app/` `[Observed]`
- **ชื่อเรื่อง / ผู้สร้าง**: *Learn Arduino — interactive 3D lessons for beginners* โดย Dilum Sanjaya (`@DilumSanjaya`) `[Observed]` (จาก `<meta name="author">` และลิงก์ `x.com/DilumSanjaya` ใน `telemetry.json`)
- **วันที่ตรวจสอบ**: 2026-12-04

---

## A. ภาพรวมและแนวทางการสอน

- **วัตถุประสงค์และขอบเขตเนื้อหา**: สอนพื้นฐานอิเล็กทรอนิกส์และการเขียนโปรแกรม Arduino Uno (ATmega328P) สำหรับผู้เริ่มต้นผ่านฉากจำลองบอร์ดและ breadboard 3 มิติแบบโต้ตอบได้ ครอบคลุม **16 บทเรียน** ตั้งแต่การรู้จักส่วนประกอบบนบอร์ด, LED, ปุ่มกด, potentiometer, RGB LED, เซนเซอร์แสง/อัลตราโซนิก/อุณหภูมิ/แรงกด/ความชื้นดิน, Buzzer/Mini Piano, DC Motor, Servo, Stepper Motor ไปจนถึงโปรเจกต์รวมระบบ (Parking Sensor) `[Observed]` (จาก `description` meta tag และอาร์เรย์บทเรียนทั้ง 16 รายการใน `main-3CRPKzgL.js` และ `telemetry.json`)
- **รูปแบบการสอน (Pedagogical Pattern)**:
  1. **Spatial 3D Workbench + Dual Side Cards**: พื้นที่หลักเป็นเวที 3D (`#board-canvas`) แสดงบอร์ด Arduino Uno ต่อสายบน breadboard จริง พร้อมป้ายชี้จุดสำคัญ (`callouts`) เชื่อมด้วยเส้น SVG (`leaders`), ฝั่งขวา (หรือด้านล่างบนมือถือ) มีการ์ดความรู้แบบ 4 แท็บ (`OVERVIEW`, `PINOUT`, `EXAMPLE`, `SPECIFICATIONS`) คู่กับการ์ดโค้ด `TRY IT YOURSELF` และ Serial Monitor `[Observed]` (จาก `mobile-home.png`, `telemetry.json`, `lesson-telemetry.json`, และ CSS classes `.info-card`, `.code-card`)
  2. **Guided Parameter Tinkering แทน Free-form C++ Coding**: โค้ด Arduino ใน `TRY IT YOURSELF` ไม่ใช่ text editor ให้พิมพ์อิสระ แต่เป็นโค้ดอ่านอย่างเดียวที่มี **inline parameter buttons** (`button.param[data-param]`) ให้ผู้เรียนคลิกปรับค่า (เช่น ค่า `delay(500)`, สี LED, ค่าความต้านทาน, โหมดปุ่ม) พร้อมซิงค์แบบสองทางกับตัวควบคุมใน Part Inspector เมื่อคลิกชิ้นส่วนบนบอร์ด 3D `[Observed]` (จาก `lesson-telemetry.json` ที่พบปุ่ม `500` และโค้ด `CodeCard` + `data-param` ใน `main-3CRPKzgL.js`)
  3. **Live Execution Tracing + Current Flow Visualization**: เมื่อกด Run sketch (`Play` / ปุ่ม `SIMULATOR` บนแถบเมนู) ระบบจำลองสถานะ "Uploading to Arduino Uno…" (กะพริบ TX/RX บนบอร์ด) แล้วรันลูปโดย:
     - ไฮไลต์บรรทัดโค้ดที่กำลังทำงานแบบ real-time (`I_` tracer)
     - ปล่อยเม็ดกระแสไฟฟ้าเคลื่อนที่ตามสายไฟบนฉาก 3D (`W_` beads shader) และติดป้าย `HIGH` / `LOW` / แรงดัน
     - แสดงค่า Serial Monitor ด้านล่างการ์ดโค้ด, ป้าย floating readout เหนือชิ้นส่วน 3D, และเสียงสังเคราะห์จาก buzzer เมื่อเปิดเสียง `[Observed]` (จาก `L_`, `W_`, `ht()`/`gt()` ใน `main-3CRPKzgL.js` และ `render_settings`)
  4. **Multi-view Discovery (3D + 2D Schematic + Pinout)**: ผู้เรียนสลับดูมุมมอง 3D กับแผนภาพวงจร 2D (`Show schematic`) และดูตารางขาพินในแท็บ `PINOUT` ได้โดยตรง ลดช่องว่างระหว่างการต่อสายจริงกับสัญลักษณ์วงจร `[Observed]` (จากปุ่ม `Show schematic`, `h3 "Schematic"`, และแท็บ `PINOUT`)
  5. **ความก้าวหน้าและหลายภาษา**: บันทึกความคืบหน้า (`0/16`) และค่าพารามิเตอร์ที่ผู้เรียนปรับไว้ลง `localStorage` พร้อมรองรับภาษาในเมนู `Language` หลายภาษา (พบ 20 `og:locale:alternate` + `en_US` รวม 21 locale ใน metadata และเมนูเลือกภาษาใน `render_language()`) `[Observed]` / `[Inferred]` (เห็น 21 locales ใน meta tags และโค้ดเมนู `render_language()` แต่ไม่ได้ทดสอบสลับทุกภาษาบนหน้าเว็บจริง)

---

## B. Tech stack และสถาปัตยกรรม

| เลเยอร์ | เทคโนโลยีที่ตรวจพบ | หลักฐาน & ความมั่นใจ |
| :--- | :--- | :--- |
| **Build & Bundling** | **Vite** (ES modules + `modulepreload` helper) และ **Lightning CSS** (พบ CSS custom properties `--lightningcss-light` / `--lightningcss-dark`) | `[Observed]` จาก `telemetry.json` (`hasVite: true`, `cssVars`), `index-DWuxqWiy.js` |
| **UI Framework** | **Vanilla TypeScript / JavaScript DOM** (ไม่มี React, Vue, Svelte, Tailwind) สร้าง UI ผ่าน template strings และ `document.createElement` + imperative state object (`Q`) | `[Observed]` จาก `telemetry.json` (`hasReactRootKey/hasVueApp/hasSvelteClass: false`) และ `main-3CRPKzgL.js` |
| **3D Engine & Rendering** | **Three.js** บน WebGL2 (`<canvas id="board-canvas">`), ใช้ `ShaderMaterial`, `InstancedMesh`, `MeshStandardMaterial`, `MeshToonMaterial`, `MeshBasicMaterial`, `PerspectiveCamera`, `OrthographicCamera`, `LineSegments`, และ **Custom Post-Processing Normal+Depth Outline Shader (`qf`)**; ไม่พบ `OrbitControls`, `GLTFLoader`, หรือไฟล์ `.glb`/`.gltf` ใดๆ | `[Observed]` จาก `telemetry.json` (`canvasContextsCaptured` type `webgl2`), `network-resources.json`, และการสแกน `main-3CRPKzgL.js` |
| **Microcontroller & Circuit Simulation** | **Dedicated Per-Lesson Behavioral State Machines (`L_`)** 16 โหมด เขียนด้วย JS ล้วน — **ไม่ใช้** `avr8js`, WASM, C++ compiler, หรือ `wokwi-elements` | `[Observed]` จากการตรวจสอบฟังก์ชัน `L_` ใน `main-3CRPKzgL.js` และไม่พบ `.wasm` / worker / `avr8` ใน `network-resources.json` และ bundle |
| **Audio Synthesis** | **Web Audio API** (`window.AudioContext || window.webkitAudioContext`, `createOscillator`) สำหรับสร้างเสียง buzzer และ mini piano โดยตรง — **ไม่ใช้** Tone.js หรือไฟล์ `.mp3`/`.wav` | `[Observed]` จากฟังก์ชัน `ht()` / `gt()` ใน `main-3CRPKzgL.js` และ `network-resources.json` |
| **2D Graphics & Textures** | **Inline SVG** (`svg.traces`, `svg.leaders`, `svg.insp-lines`, ไอคอน UI, Schematic 2D) + **Procedural Canvas2D Textures** (`2057×1600`, `1024×200`, `1364×350`, `256×256`, `128×128`) วาดลายบอร์ด/silkscreen แล้วทำเป็น WebGL texture | `[Observed]` จาก `telemetry.json` (`svgSummary`, `canvasContextsCaptured`) และ `main-3CRPKzgL.js` |
| **Styling & Typography** | CSS variables โทน Warm Paper/Engineering Manual (`--bg: #f6eddd`, `--navy: #18213d`, `--teal: #1aa3a1`) + ฟอนต์ **Asap**, **Asap Semi Condensed**, และ **JetBrains Mono** แบบ self-hosted `.woff2` (พร้อม font rules สำหรับสคริปต์ภาษาอื่น) | `[Observed]` จาก `telemetry.json` (`loadedFonts`, `cssVars`, `typography`) และ `network-resources.json` |
| **Routing & Persistence** | **Hash-based SPA routing** (`#<lesson-id>` เช่น `#board`, `#blink`, `#project` อัปเดตผ่าน `history.replaceState`) + `localStorage` (`learn-arduino:done`, `learn-arduino:settings`, `learn-arduino:values`) | `[Observed]` จาก `main-3CRPKzgL.js` และ `lesson-telemetry.json` (`finalUrl`) |
| **Hosting & Delivery** | Static SPA บน **Vercel** (`cache-control: public, max-age=31536000, immutable` สำหรับ `/assets/*`) | `[Observed]` จาก `network-resources.json` |

### สถาปัตยกรรมและการไหลของข้อมูล
1. **Bootstrap & Preloader (`index-DWuxqWiy.js` → `main-3CRPKzgL.js`)**: โหลด entry chunk ขนาดเล็ก (`3.6 KB` transfer) แล้วโหลด main bundle (`254.5 KB` transfer / `874 KB` decoded) ซึ่งรวม Three.js, เนื้อหา 16 บทเรียน, ตัวสร้างชิ้นส่วน 3D และ simulation engine ไว้ในไฟล์เดียว `[Observed]`.
2. **Pre-rendering 3D Lesson Thumbnails**: ก่อนปิดหน้า Loading (`is-loading` / `"DRAWING THE LESSONS"`), แอปจะวนใช้ Three.js renderer + environment ของฉากหลักเรนเดอร์ thumbnail 3D ของบทเรียนทั้ง 16 รายการ (`[data-thumb]`) ออกมาเป็น `blob:.../image/png` แล้วค่อยถอด class `is-loading` ออก `[Observed]` (พบใน `main-3CRPKzgL.js` ช่วง `Fv(document.querySelectorAll('[data-thumb]'), ...)` และ `blob:` image ใน `network-resources.json`).
3. **2-Layer WebGL Compositing**: ชิ้นส่วน 3D หลักเรนเดอร์เข้า render target ที่มี color (4x MSAA) และ normal/depth เพื่อผ่าน outline shader (`qf`) ให้ได้ลายเส้นขอบสีเข้ม `#151a2c` แบบหนังสือภาพทางเทคนิค ส่วนเอฟเฟกต์แสง/กระแสไฟ/คลื่นเสียงถูกแยกไปไว้ที่ Three.js `layers.set(1)` เพื่อซ้อนทับหลัง outline pass โดยไม่ถูกตีกรอบดำ `[Observed]`.

---

## C. รายการ UI element (Element Inventory)

| element | หน้าที่ | ตำแหน่ง/หน้าที่พบ | ทำงานอย่างไร (event/state) | ทำซ้ำได้ยากแค่ไหน (ง่าย/กลาง/ยาก) |
| :--- | :--- | :--- | :--- | :--- |
| **Preloader Screen (`.is-loading`)** | แสดงโลโก้ Arduino, title, progress bar และข้อความสถานะ (`Building the board`, `Drawing the lessons · n / 16`) | เต็มหน้าจอระหว่างบูต (เห็นใน `desktop-home.png`, `lesson-desktop-home.png`) `[Observed]` | อัปเดตความคืบหน้าตามขั้น async init และถอด `html.is-loading` เมื่อ render thumbnails ครบ `[Observed]` | **ง่าย** |
| **Collapsible Left Sidebar / Mobile Bottom Nav** | เมนูหลัก: `HOME`, `LESSONS`, `COMPONENTS`, `SIMULATOR`, `SETTINGS`, `LANGUAGE (EN)` และปุ่มขยาย/ย่อ sidebar | Desktop: แถบซ้าย `72px` (ขยายได้ `214px`); Mobile: sticky bottom bar 6 ปุ่ม (`mobile-home.png`) `[Observed]` | Click `[data-nav]` เปิด flyout menu (`LESSONS`, `COMPONENTS`, `SETTINGS`, `LANGUAGE`) หรือสั่ง `home()` / `toggleRun()` (`SIMULATOR`) `[Observed]` | **ง่าย–กลาง** |
| **Flyout Drawer (`.flyout`)** | แสดงรายการบทเรียน `0/16 done`, รายการชิ้นส่วนในฉาก (`n in view`), ตั้งค่า 6 toggles + language select, หรือกริดเลือกภาษา | ลอยข้าง sidebar เมื่อกดปุ่ม nav `[Observed]` | `show(kind, anchor)` คำนวณ `--top` ตามปุ่มที่กด และคลิกนอกกรอบเพื่อปิด; กด `[data-lesson]` เปลี่ยนบทเรียน, `[data-part]` โฟกัสกล้องไปที่ชิ้นส่วน `[Observed]` | **กลาง** |
| **Top Status & Progress Header** | แสดงโลโก้ + `LEARN ARDUINO`, tagline `EXPLORE · UNDERSTAND · BUILD`, badge ความคืบหน้า `BASICS 0/16` และนาฬิกา/วันที่ (`DEC 04, 2026 ...`) | ด้านบนของหน้า (`mobile-home.png`, `telemetry.json`) `[Observed]` | Progress bar อัปเดตเมื่อ `complete(id)` ถูกเรียกหลังรันบทเรียน; นาฬิกาอัปเดตเวลาปัจจุบัน `[Observed]` / `[Inferred]` | **ง่าย** |
| **3D Interactive Canvas (`#board-canvas`)** | แสดงบอร์ด Arduino Uno, breadboard, สายจัมเปอร์ และอุปกรณ์ต่อพ่วงแบบ 3D พร้อมโต้ตอบ (เช่น กดปุ่ม tactile, หมุน knob, เลื่อน obstacle) | พื้นที่กลางเวที (`947×779px` บน desktop, aspect box บน `mobile-home.png`) `[Observed]` | Pointer drag/wheel และคีย์บอร์ด (`WASD` pan, `Q`/`E` rotate, Scroll zoom), click เลือก part เปิด Inspector, double-click โฟกัส/รีเซ็ตมุมกล้อง `[Observed]` | **ยาก** |
| **Camera & View Pill Controls** | ปุ่ม 7 ปุ่ม: `Turn left`, `Turn right`, `Zoom out`, `Zoom in`, `Reset view`, `Show current flow`, `Show schematic` | ด้านล่างของกรอบ 3D (`mobile-home.png`, `telemetry.json`) `[Observed]` | เรียกเมธอดของ stage controller (`turn`, `zoom`, `resetView`) และ toggle `aria-pressed` สำหรับ current flow กับ schematic `[Observed]` | **ง่าย–กลาง** |
| **Callout Cards & SVG Leaders (`svg.leaders`)** | ป้ายอธิบายชิ้นส่วนสำคัญรอบโมเดล 3D เช่น `USB PORT`, `MICROCONTROLLER`, `PIN 13`, `RESISTOR` | ลอยรอบบอร์ด 3D (`mobile-home.png`, `telemetry.json`, `lesson-telemetry.json`) `[Observed]` | Click ป้ายหรือจุด anchor โฟกัสและเลือกชิ้นส่วน; ซ่อน/แสดงผ่าน setting `labels` `[Observed]` | **กลาง–ยาก** (ต้อง project พิกัด 3D → 2D และกันป้ายซ้อน) |
| **Part Inspector Card (`.inspector` + `svg.insp-lines`)** | การ์ดขนาดกะทัดรัด (`292px`) แสดงรายละเอียดชิ้นส่วนที่คลิก และมี input controls เฉพาะชิ้นส่วน (`range` slider, `insp-switch`) | ลอยในเวทีเมื่อคลิกชิ้นส่วน 3D `[Observed]` (จาก CSS และ `main-3CRPKzgL.js`) | ปรับ slider/switch จะเขียนค่ากลับไปที่ `Q.values` + `localStorage` และอัปเดตทั้ง 3D + โค้ดแบบทันที `[Observed]` | **กลาง** |
| **2D Schematic Drawer (`.schematic`)** | แสดงแผนภาพวงจรไฟฟ้า 2D ของบทเรียนปัจจุบัน พร้อมปุ่ม `Close schematic` | ซ้อนในพื้นที่ stage เมื่อกดปุ่ม `Show schematic` `[Observed]` (จาก `telemetry.json` และ CSS) | Toggle class เปิด/ปิดผ่าน `aria-pressed` และปุ่ม `Close schematic` `[Observed]` | **กลาง** |
| **Lesson Carousel Strip (`LESSONS`)** | แถบเลื่อนแนวนอน 16 บทเรียน พร้อม thumbnail 3D, เลขลำดับ, ชื่อบทเรียน และปุ่มเลื่อนซ้าย/ขวา (`Earlier lessons`, `More lessons`) | ด้านล่างหน้าจอ (`mobile-home.png`) / ด้านล่าง stage `[Observed]` | Click `<li role="button">` เปลี่ยน `Q.lesson`, อัปเดต `location.hash`, และรีเฟรชฉาก 3D + โค้ด `[Observed]` | **กลาง** |
| **Info Card (4 Tabs: `OVERVIEW`, `PINOUT`, `EXAMPLE`, `SPECIFICATIONS`)** | แสดงคำอธิบายแนวคิด, ตาราง pinout, คำอธิบายโค้ดทีละบรรทัด, สเปกฮาร์ดแวร์ และปุ่ม `Expand panel` | Desktop: ขวาบน (`476×397px`, `top: 120px; right: 20px`); Mobile: ด้านล่าง carousel `[Observed]` | `role="tab"` สลับ `aria-selected`; `Expand panel` ขยายพื้นที่อ่าน `[Observed]` | **ง่าย** |
| **Code Card (`TRY IT YOURSELF`) + Serial Monitor** | แสดงโค้ด Arduino แบบ syntax-highlighted พร้อมปุ่ม `param` คลิกแก้ค่าได้, ปุ่ม `Expand code`, `Copy code`, `Run sketch`/`Stop sketch` และลิ้นชัก `SERIAL MONITOR` ที่ลากปรับความสูงได้ | Desktop: ขวาล่าง (`464×254px`, `top: 527px; right: 29px`); Mobile: ถัดจาก Info Card `[Observed]` | Click `button.param` ปรับค่า; กด Run เริ่ม `uploading` → `running`, ไฮไลต์บรรทัดโค้ดตามเวลา, และเปิดลิ้นชัก log (`grip` ปรับความสูง + เก็บใน `localStorage`) `[Observed]` | **กลาง–ยาก** |

---

## D. รูปแบบ Visualization (Visualization Catalog)

### หมวด 1: 3D Board & Cel-Shaded Hardware Rendering

| ชื่อ | แนวคิดที่สื่อ | วิธี render (SVG/canvas/WebGL/DOM) | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Procedural 3D Arduino Uno & Breadboard** | โครงสร้างทางกายภาพของบอร์ด ขาพิน และการจัดวางบน breadboard | **WebGL2 (Three.js)** ใช้ procedural geometry + `CanvasTexture` สำหรับ silkscreen และ `InstancedMesh` สำหรับขา pin/รู breadboard + Normal/Depth Outline Shader (`qf`) | นิยาม geometry & ตำแหน่งขาของบอร์ดและ breadboard ใน bundle | Orbit/Quarter-turn (`Q`/`E`/ปุ่มหมุน), Pan (`Drag`/`WASD`), Zoom (`Scroll`/`+`/`-`), Reset view, Click/Dblclick ชิ้นส่วน | Auto-turntable เมื่อ idle (หมุน 90° เป็นจังหวะถ้าเปิด `Turntable`) และ tween กล้องแบบ smooth เมื่อโฟกัสชิ้นส่วน | เปิด/ปิด Floor grid, Turntable, Reduce motion | ใช้ Three.js สร้างบอร์ดแบบ procedural หรือ GLTF แบบ low-poly + post-processing depth/normal outline shader เพื่อให้ได้สไตล์ illustration คมชัด |
| **16 Lesson Circuit Assemblies & Components** | การต่อวงจรจริงของเซนเซอร์และแอคชูเอเตอร์แต่ละชนิด | **WebGL2 (Three.js)** + procedural jumper wires (หลอดโค้งเชื่อมจุดพินบนบอร์ดกับ breadboard) | `lessons` registry (`sim`, parts map, pin connections) | คลิกชิ้นส่วน 3D เพื่อเปิด Inspector; บางชิ้นส่วนโต้ตอบโดยตรงใน 3D (เช่น กดปุ่ม, หมุน knob, เลื่อนรถ/สิ่งกีดขวาง) | LED บนบอร์ด (`L`, `TX`, `RX`) และหลอด LED/RGB บน breadboard เปลี่ยนความสว่าง/สีตาม pin state, มอเตอร์/เซอร์โว/สเต็ปเปอร์หมุนตามสัญญาณ | เปลี่ยนสี LED, ค่าตัวต้านทาน (`ohms`), โหมดปุ่ม (`momentary`/`toggle`), มุม servo, ระยะทาง obstacle, อุณหภูมิ, ความชื้นดิน ฯลฯ (ตามบทเรียน) | สร้าง Component Builder registry ที่แต่ละ part คืน `{ group, anchors, hitboxes, light/animator }` เพื่อใช้ซ้ำข้ามบทเรียนและสร้าง thumbnail อัตโนมัติ |

### หมวด 2: Electrical State, Signal Flow & Sensor Overlays

| ชื่อ | แนวคิดที่สื่อ | วิธี render (SVG/canvas/WebGL/DOM) | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Current Flow Beads (`W_`)** | ทิศทางและการไหลของกระแสไฟฟ้าเมื่อ pin จ่ายไฟ `HIGH` หรือ `PWM` | **WebGL2 (`ShaderMaterial` บน `layers.set(1)`)** | สถานะ pin voltage/PWM จาก `L_` simulation (`pins[pinId]`) | เปิด/ปิดด้วยปุ่ม `Show current flow` หรือ Settings toggle | จุดแสงวิ่งต่อเนื่องตามความยาวเส้นลวดเมื่อมีกระแสไหล (`running` state) | Toggle เปิด/ปิด Current flow; ความถี่/ความสว่างเปลี่ยนตาม `on`/`off` ms หรือค่า PWM ที่ปรับ | ใช้ `TubeGeometry` หรือ `InstancedMesh` + custom fragment shader ที่เลื่อน `vUv.x - uTime * speed` ตามค่า duty cycle |
| **Sensor & Physical Phenomenon Shaders** | สิ่งที่มองไม่เห็นด้วยตาเปล่า เช่น คลื่นอัลตราโซนิก + เทปวัดระยะ (`k_`), รังสีแสง, ริ้วความร้อน, ความชื้นดิน, แรงกด | **WebGL2 (`ShaderMaterial` บน `layers.set(1)`)** | ค่าพารามิเตอร์จาก Inspector/บทเรียน (เช่น `distance`, `heat`, `light`, `moisture`, `force`) | เลื่อน slider หรือลากวัตถุ (เช่น รถจำลองหน้า distance sensor) เพื่อดูเอฟเฟกต์เปลี่ยนแบบ real-time | คลื่นโค้งขยายตัวเป็นจังหวะ (`arcs`) หรือ particle/streak shader เคลื่อนที่ต่อเนื่องที่ 60fps | ค่าเซนเซอร์อินพุตในแต่ละบทเรียน (ระยะ cm, lux, °C, % ความชื้น, แรงกด, toggle รถวิ่งไป-กลับ) | แยก overlay shaders ไว้คนละ render layer กับ outline pass เสมอ เพื่อไม่ให้ edge-detection ตีเส้นขอบดำรอบคลื่นโปร่งใส |
| **PCB Traces Background & Callout Leaders** | บริบทลายวงจร PCB และความเชื่อมโยงระหว่างชื่อแนวคิดกับตำแหน่งจริงบนบอร์ด | **Inline SVG** (`svg.traces`, `svg.leaders`, `svg.insp-lines`) ซ้อนบน stage | พิกัด 3D anchor ของแต่ละชิ้นส่วนฉายผ่าน camera projection matrix ลงพิกัดหน้าจอ 2D | คลิกป้าย callout เพื่อเลือก/ซูมเข้าหาชิ้นส่วน; เปิด/ปิดผ่าน Setting `Callout labels` | อัปเดตตำแหน่ง `<path>` และ `<circle>` ใน `onFrame` ทุกครั้งที่กล้องหมุน/ซูม | Toggle แสดง/ซ่อน Callout labels | คำนวณ `vector.project(camera)` ทุก animation frame แล้ววาด elbow connector ด้วย SVG `<path>` พร้อม collision clamping |

### หมวด 3: Code Execution & 2D Circuit Synchronization

| ชื่อ | แนวคิดที่สื่อ | วิธี render (SVG/canvas/WebGL/DOM) | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Live Code Tracer + Inline Parameter Tokens** | ความสัมพันธ์แบบบรรทัดต่อบรรทัดระหว่างโค้ด `setup()`/`loop()` กับพฤติกรรมของวงจร | **DOM** (`pre` + token spans + `button.param`) | ข้อมูลโค้ดของบทเรียน + timeline sequence ของ `I_` tracer (`[[token, occ, durationMs], ...]`) | คลิก `button.param` เพื่อแก้ค่าพารามิเตอร์ในโค้ดโดยตรง; hover/focus เพื่อเลื่อนโค้ดอัตโนมัติ (`reveal()`) | ไฮไลต์บรรทัดที่กำลังทำงานเปลี่ยนตามเวลาจริง (เช่น สลับระหว่าง `digitalWrite(..., HIGH)` กับ `delay(500)`) | ค่าในโค้ดที่ติดแท็ก `data-param` (เช่น `on`, `off`, `ohms`, `color`, `pot`, `r/g/b`) | ใช้ tokenizer แบบ lightweight ของภาษา C++/Arduino ร่วมกับ token placeholder เพื่อฝัง interactive buttons ใน `<pre><code>` โดยไม่ต้องพึ่ง Monaco |
| **2D Schematic Drawer & Serial Monitor** | การอ่านวงจร schematic 2D และข้อมูล debug stream จากบอร์ด | **Inline SVG** (Schematic) + **DOM scrolling log** (Serial Monitor) | นิยาม schematic ของบทเรียน และ `out(msg)` callback จาก `L_` (จำกัด 40 บรรทัดล่าสุด) | เปิด/ปิด Schematic; ลาก `.grip` ปรับความสูง Serial Monitor; คัดลอกโค้ด | แสดง log ไหลเข้าตาม interval ของโค้ด (เช่น ทุก 280–300ms สำหรับค่า analog/sensor) | ไม่มีพารามิเตอร์แยกใน schematic (ตามค่าวงจรของบทเรียน) | ใช้ SVG component ต่อบทเรียนสำหรับ schematic และ ring-buffer DOM list สำหรับ Serial Monitor |

---

## E. ทรัพยากรที่ต้องเตรียม (Resource Requirements)

| หมวดทรัพยากร | สิ่งที่เว็บต้นฉบับใช้ | หลักฐาน & ความมั่นใจ | วิธีสร้างทดแทนเมื่อไม่มีของจริง |
| :--- | :--- | :--- | :--- |
| **3D Models & Textures** | **ไม่มีไฟล์ `.glb`/`.gltf`/`.png` ภายนอก** — สร้างชิ้นส่วน 3D และวาด silkscreen textures ด้วย Three.js procedural geometry + Canvas2D (`hm()`) | `[Observed]` จาก `network-resources.json` และ `canvasContextsCaptured` | สร้าง module ประกอบชิ้นส่วนจาก Three.js primitives (`BoxGeometry`, `CylinderGeometry`, `ExtrudeGeometry`, `TubeGeometry`) และฟังก์ชันวาด `CanvasTexture` สำหรับฉลาก PCB/ตัวเลข หรือใช้โมเดล `.glb` ขนาดเบาจาก Fritzing/KiCad + Draco compression |
| **Fonts** | `Asap` (400–600), `Asap Semi Condensed` (500–700), `JetBrains Mono` (400–500) โฮสต์เป็น `.woff2` ใน `/assets/` (~90 KB + 40 KB) | `[Observed]` จาก `telemetry.json` (`loadedFonts`, `perfResources`) | ใช้ `@fontsource/asap`, `@fontsource/asap-condensed`, `@fontsource/jetbrains-mono` (OFL-1.1 license, ใช้งานเชิงพาณิชย์ได้ฟรี) |
| **Icons & 2D Schematics** | Inline SVG ภายใน bundle (ไม่มี icon pack ภายนอกอย่าง Lucide) | `[Observed]` จาก `telemetry.json` (`svgSummary`) และ bundle scan | ใช้ `lucide` / `tabler-icons` สำหรับ UI Chrome และวาด SVG schematic เฉพาะวงจรของแต่ละบทเรียน |
| **Audio** | สังเคราะห์เสียงสดด้วย Web Audio API (`AudioContext` + `createOscillator`) — ไม่มีไฟล์เสียงภายนอก | `[Observed]` จาก `ht()` / `gt()` ใน `main-3CRPKzgL.js` | เขียน utility `playTone(freq, duration)` ด้วย `AudioContext` OscillatorNode + GainNode ramp เพื่อจำลอง piezo buzzer และโน้ตเพลง |
| **WASM / Compiler / Datasets** | **ไม่มี WASM** และ **ไม่มี external dataset**; ข้อมูลบทเรียน 16 บทเรียน (ข้อความ, code template, callouts, pinout, specs, simulation logic) ฝังอยู่ใน JS bundle | `[Observed]` จาก `network-resources.json` และ `main-3CRPKzgL.js` | เก็บหลักสูตรเป็น typed TS data modules (`lessons/*.ts`); หากต้องการให้ผู้เรียนพิมพ์ C++ อิสระจริงจึงค่อยเพิ่ม `avr8js` + remote Arduino CLI / Wokwi compiler API |
| **API / Env Keys** | ไม่ใช้ Backend API หรือ API keys ใดๆ (ทำงาน 100% client-side, เก็บ state ใน `localStorage`) | `[Observed]` จาก `network-resources.json` และ `localStorage` calls | Static site hosting ทั่วไป (Vercel, Netlify, Cloudflare Pages) ไม่ต้องมี env vars |
| **Browser Requirements** | **WebGL2** (สำหรับ MSAA render targets และ custom outline shader), **Web Audio API** (ปลดล็อกเมื่อ user interaction), ES Modules, `localStorage` (ไม่ต้องการ `COOP`/`COEP` หรือ `SharedArrayBuffer`) | `[Observed]` จาก `canvasContextsCaptured` (`webgl2`), `Ir` (`samples: 4`), และ `workersCaptured: []` | ควรเตรียม fallback state (ซ่อน/แจ้งเตือนเมื่อไม่มี WebGL2) และตรวจสอบ `prefers-reduced-motion` |
| **Bundle Size & Performance** | JS รวม ~258 KB gzip/brotli transfer (~881 KB decoded) + CSS 15 KB transfer (~62 KB decoded) + Fonts ~131 KB = **รวม ~405 KB transfer**; จุดคอขวดคือการ pre-render 3D thumbnails 16 ภาพใน main thread ตอนบูต (ทำให้ headless/เครื่องช้าติดหน้า loading นานหลายวินาที) | `[Observed]` จาก `telemetry.json` (`perfResources`) และผลรัน `inspect-site.mjs` ที่ค้าง `is-loading` บน desktop headless | เปลี่ยนมาสร้าง thumbnails แบบ static PNG/WebP ล่วงหน้าตอน build หรือ lazy-render เฉพาะบทเรียนที่อยู่ใน viewport เพื่อลดเวลาบูตเหลือ <1 วินาที |

---

## F. ข้อมูลสำหรับสร้างซ้ำ

### โครงสร้างโปรเจกต์ขั้นต่ำที่แนะนำ
```text
src/
├── core/
│   ├── state.ts              # Store (currentLesson, runningState, params, doneSet) + localStorage + hash router
│   ├── audio.ts              # Web Audio API oscillator wrapper สำหรับ buzzer/piano
│   └── i18n.ts               # Dictionary + formatter (รองรับ RTL เมื่อขยายหลายภาษา)
├── three/
│   ├── stage.ts              # WebGL2 renderer, camera rig (pan/rotate/zoom), raycaster, focus tweens
│   ├── outline-pass.ts       # Normal+Depth MSAA outline post-processing shader (แยก layer 1 สำหรับ glow)
│   ├── textures.ts           # Canvas2D procedural silkscreen/board texture generators
│   ├── parts/                # Procedural 3D builders (uno, breadboard, led, resistor, button, pot, servo, oled...)
│   └── fx/                   # Custom ShaderMaterials (current beads, ultrasonic arcs, heat, light, moisture)
├── sim/
│   ├── tracer.ts             # Execution line highlighter timeline (I_)
│   └── engines/              # Behavioral state machines 16 บทเรียน (ส่ง pin states, LED values, serial log, audio)
├── data/
│   └── lessons/              # Typed metadata 16 บท (code template, params schema, callouts, pinout, schematics)
└── ui/
    ├── shell.ts              # Sidebar, flyouts (lessons/components/settings/language), header, mobile nav
    ├── stage-overlays.ts     # SVG leaders, inspector card, schematic drawer, floating readouts
    ├── info-card.ts          # 4-tab panel (Overview / Pinout / Example / Specs)
    └── code-card.ts          # Syntax highlighter + inline [data-param] controls + resizable Serial Monitor
```

### ลำดับการสร้างที่แนะนำ
1. **แกน Layout & Design System**: วาง CSS tokens โทน warm manual, responsive shell (desktop stage + floating cards / mobile stack + bottom nav), และ hash routing (`#lesson-id`)
2. **Three.js Stage & Outline Shader**: ตั้ง `WebGL2` renderer, camera rig (pan/rotate/zoom + keyboard `WASD`/`Q`/`E`), และ post-processing outline shader พร้อมแยก render layer สำหรับเอฟเฟกต์โปร่งใส
3. **Arduino Uno + Breadboard Base**: สร้างโมเดล 3D พื้นฐานของ Uno และ Breadboard พร้อมระบบ anchor coordinates สำหรับเสียบขาพินและเดินสายจัมเปอร์อัตโนมัติ
4. **Data Schema & Lesson Content Engine**: กำหนดสคีมาของ 1 บทเรียน (โค้ด + parameter tokens + parts + callouts + schematic SVG) แล้วสร้างการ์ด `InfoCard` และ `CodeCard`
5. **Behavioral Simulation & Code Tracer**: สร้าง interface ของ simulation loop (`update(now)`, `stop()`) ที่ซิงค์ pin levels, `I_` code line tracer, Serial Monitor, Current Flow beads และ Web Audio synthesizer
6. **Interactive Picking, Leaders & Inspector**: เชื่อม 3D-to-2D projection สำหรับ callout leaders, raycasting เลือกชิ้นส่วน, และการปรับค่าพารามิเตอร์แบบสองทางระหว่าง 3D Inspector กับ `button.param` ในโค้ด
7. **เพิ่มบทเรียนครบ 16 บท & Optimization**: ทยอยเพิ่มชิ้นส่วนเฉพาะบทเรียน (servo, stepper, OLED, ultrasonic, capacitive sensor) และใช้ pre-baked thumbnails แทนการเรนเดอร์ 16 ฉากตอนบูต

### ความเสี่ยง / จุดซับซ้อนที่สุด
1. **3D-to-2D Callout Leaders & Collision Avoidance**: การฉายจุด anchor จาก 3D ลง 2D แล้วลากเส้น elbow connector ไม่ให้การ์ดป้ายทับกันหรือทับชิ้นส่วนสำคัญขณะผู้ใช้หมุน/ซูมกล้อง `[Inferred]` (จากโครงสร้าง `callouts` ที่มี `side`, `at`, `leg`, `via` ใน bundle)
2. **Outline Shader + Multi-layer Compositing**: การตั้งค่า MSAA render target (color + normal/depth) ให้เส้นขอบคมสม่ำเสมอโดยไม่เกิด aliasing และไม่บังเอฟเฟกต์โปร่งใส (`layers.set(1)`) `[Observed]` / `[Inferred]`
3. **Behavioral State Machine Fidelity**: เนื่องจากไม่ได้จำลอง AVR MCU จริง ทุกบทเรียนต้องออกแบบ state machine ให้ตอบสนองทุกการปรับพารามิเตอร์และ input แบบไร้รอยต่อและตรงกับตรรกะในโค้ด C++ ตัวอย่าง `[Observed]`
4. **Boot Time Bottleneck**: การสร้าง 3D thumbnails แบบ synchronous/sequential ใน main thread ทำให้เครื่องที่ไม่มี GPU hardware acceleration ติดหน้า loading นาน `[Observed]`

- **ระดับความยากรวม**: **สูง (High / ยาก)** — แม้ระบบ simulation จะใช้ behavioral state machine แทน AVR emulator แต่การผสาน Three.js procedural hardware 16 ฉาก + custom outline/FX shaders + bidirectional 3D inspector/code parameter binding + 3D-to-2D callout projection ต้องใช้ทักษะกราฟิก 3D และ UI engineering ระดับสูง

---

## G. ภาคผนวก

### URLs ที่เปิดดู
1. `https://learn-arduino-red.vercel.app/` (หน้าหลัก — default `#board`) `[Observed]`
2. `https://learn-arduino-red.vercel.app/#blink` (บทเรียนที่ 2: Blink an LED) `[Observed]`
3. `https://learn-arduino-red.vercel.app/#project` (บทเรียนที่ 16: Build a project — Parking sensor) `[Observed]`

### ไฟล์ Evidence และ Screenshots ใน `interactive-learning-skills/analysis/evidence/learn-arduino/`
- `desktop-home.png` (1440×900 — ติดหน้า preloader `DRAWING THE LESSONS`)
- `mobile-home.png` (390×844 — แสดงหน้าหลัก `#board` เต็มรูปแบบหลัง preloader เสร็จ)
- `telemetry.json`, `network-resources.json` (หน้าหลัก)
- `lesson-desktop-home.png`, `lesson-telemetry.json`, `lesson-network-resources.json` (`#blink`)
- `lesson2-desktop-home.png`, `lesson2-telemetry.json`, `lesson2-network-resources.json` (`#project`)

### รายการ Network Resources สำคัญ
- `GET /` (`text/html`, 421 B encoded)
- `GET /assets/index-DWuxqWiy.js` (`application/javascript`, 3,633 B transfer / 7,169 B decoded)
- `GET /assets/main-3CRPKzgL.js` (`application/javascript`, 254,529 B transfer / 874,226 B decoded)
- `GET /assets/index-CPglI-7n.css` (`text/css`, 15,084 B transfer / 61,943 B decoded)
- `GET /assets/asap-latin-wdth-normal-DRCNczLZ.woff2` (`font/woff2`, 90,744 B transfer)
- `GET /assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2` (`font/woff2`, 40,704 B transfer)
- `GET /favicon.svg` (`image/svg+xml`), `GET /site.webmanifest` (`application/manifest+json`)
- `blob:https://learn-arduino-red.vercel.app/...` (`image/png`, thumbnail ที่ถูกเรนเดอร์จาก WebGL)

### ข้อจำกัดและ Unknowns
1. **Desktop Post-Load Screenshot**: `[Unknown]` (ส่วนภาพ desktop หลัง preloader เสร็จ) — ในการรัน `inspect-site.mjs` บน headless Chromium (แม้เพิ่ม `--wait 9000` ใน `#blink`) หน้า desktop ยังคงแสดง preloader `"DRAWING THE LESSONS"` (`htmlClasses: "is-loading"`) เนื่องจากขั้นตอน pre-render 3D thumbnails 16 ภาพใน software WebGL ใช้เวลานานกว่าช่วง wait ของ script แต่สามารถยืนยัน layout desktop ได้จาก `mobile-home.png` + `telemetry.json` + CSS rules (`1440×900`, `.sidebar`, `.info-card`, `.code-card`)
2. **แหล่งเก็บข้อมูลคำแปล 21 ภาษา**: `[Unknown]` — พบเมนูเลือกภาษาและ `og:locale:alternate` 20 ภาษาใน metadata และโค้ด `render_language()` แต่ไม่พบ dynamic chunk `.js` หรือ `/locales/*.json` แยกใน `index-DWuxqWiy.js` จึงสันนิษฐานว่าอาจฝังอยู่ใน `main-3CRPKzgL.js` หรือโหลดแบบอื่นที่ไม่ได้เปิดดูเชิงลึกหลังคลิกเปลี่ยนภาษาจริง
3. **Interactive Runtime Checks อื่นๆ**: ไม่ได้คลิกทดสอบทุกบทเรียนทั้ง 16 บท, ไม่ได้เปิด Modal Schematic หรือปรับ Slider ใน Inspector จริงใน browser — พฤติกรรมของบทเรียนที่ไม่ได้เปิดดูสรุปจากโค้ดที่ตรวจสอบใน `main-3CRPKzgL.js` `[Observed]` และ `[Inferred]`
