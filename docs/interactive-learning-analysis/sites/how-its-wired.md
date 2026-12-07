# รายงานการวิเคราะห์เว็บ Interactive Learning: How It’s Wired

- **Target URL**: `https://how-its-wired.vercel.app/`
- **ผู้พัฒนา**: Dilum Sanjaya (`@DilumSanjaya`) `[Observed]` (จาก meta `author`, `twitter:creator` และลิงก์ใน sidebar)
- **วันที่เก็บหลักฐาน**: 2026-12-04 `[Observed]`
- **เกณฑ์ความมั่นใจ**:
  - `[Observed]` พบหลักฐานโดยตรงจาก DOM, telemetry, network log, bundle JS/CSS หรือ screenshot
  - `[Inferred]` สรุปเชิงเหตุผลจากหลักฐานแวดล้อมที่ตรวจพบ
  - `[Unknown]` ไม่สามารถยืนยันได้โดยตรงจากข้อจำกัดของสภาพแวดล้อมการทดสอบ

---

## A. ภาพรวมและแนวทางการสอน (Overview & Pedagogical Approach)

### 1. แนวคิดหลักและกลุ่มเป้าหมาย
- **หัวข้อที่สอน**: ระบบไฟฟ้าภายในบ้านและการเดินสายไฟจริง (Domestic Electricity & Wiring) ตั้งแต่หลักการวงจรพื้นฐาน การเข้าหัวปลั๊ก ตู้ควบคุมไฟฟ้า (Distribution Board, Fuse, MCB, RCD, Earthing) สวิตช์และตัวหรี่ไฟ มอเตอร์และหม้อแปลง เทอร์โมสตัทและเครื่องทำความร้อน/ทำความเย็น ไปจนถึงพลังงานทางเลือก (Solar PV, Battery, Generator) `[Observed]` (จากโครงสร้าง 7 บท 37 บทเรียนใน `bundle.js` และ `telemetry.json`)
- **คำขวัญและจังหวะการเรียนรู้**: `"SWITCH ON · TRIP · UNDERSTAND"` `[Observed]` (จากหน้าจอหลัก) สะท้อนแนวคิด **Learning by Breaking / Cause-and-Effect** คือให้ผู้เรียนลองเปิดไฟ ทดลองต่อสายผิด หรือสร้างโหลดเกิน/ลัดวงจรจนอุปกรณ์ตัด (trip) แล้วสังเกตผลทั้งในฉาก 3 มิติและแผนภาพวงจรเพื่อทำความเข้าใจกลไกเบื้องหลัง `[Observed]` (จากปุ่มทดลองในบท `/trip-switch` เช่น "PLUG IN A KETTLE AND A TOASTER TOO" และ "SHORT CIRCUIT: JOIN LIVE TO NEUTRAL") `[Inferred]`

### 2. โครงสร้างหลักสูตร (Curriculum Architecture)
- แบ่งออกเป็น **7 บท (Chapters) รวม 37 บทเรียนย่อย** `[Observed]` (จากตัวเลือกบทใน bottom dock ของ `telemetry.json` และรายชื่อ ID ใน `bundle.js`):
  1. First circuits (4 บทเรียน)
  2. Around the house (4 บทเรียน)
  3. The distribution board (7 บทเรียน)
  4. Lights & switches (5 บทเรียน)
  5. Motors & transformers (7 บทเรียน)
  6. Heat & thermostats (6 บทเรียน)
  7. Alternative power (4 บทเรียน)
- **ระบบติดตามความคืบหน้า**: มีตัวนับความคืบหน้ารายบท (เช่น `0/4`, `0/7`) พร้อม progress bar บนหัวมุมขวาบนและบันทึกสถานะบทที่เรียนจบลง `localStorage` (`electrical-101:done`) `[Observed]`

### 3. กลไกการสอนแบบ Multi-Modal (4-Tab Inquiry Model)
ในหน้าจอขวา (Inspector Card) ของทุกบทเรียนแบ่งการอธิบายออกเป็น 4 แท็บที่เชื่อมโยงกัน `[Observed]`:
1. **OVERVIEW**: สรุปแนวคิดเชิงคุณภาพของบทเรียนและจุดสังเกตสำคัญ `[Observed]`
2. **COMPONENTS**: รายการอุปกรณ์จริงที่อยู่ในวงจรนั้น พร้อมสถานะการทำงานแบบ real-time (เช่น แรงดัน สีสายไฟ สถานะการต่อ) `[Observed]`
3. **CIRCUIT**: พื้นที่ทดลองหลัก ประกอบด้วยปุ่มปรับพารามิเตอร์/การกระทำ แถบข้อความเตือน/อธิบายสถานะ แบบจำลองวงจรไฟฟ้า 2D SVG แบบ interactive (Schematic) และกราฟคุณลักษณะ (Chart) เมื่อบทเรียนนั้นมีข้อมูลเชิงเวลาหรือกราฟเฉพาะทาง `[Observed]`
4. **MATHS**: อธิบายสมการทางฟิสิกส์/ไฟฟ้าที่คำนวณสดตามค่าแรงดันไฟบ้านที่ผู้ใช้ตั้งไว้ (เช่น `I = P ÷ V`) `[Observed]`

### 4. การปรับบริบทให้เข้ากับผู้เรียน (Localization & Real-World Context)
- **รองรับมาตรฐานไฟบ้านทั่วโลก**: ผู้เรียนสามารถเลือกแรงดันไฟมาตรฐาน (`100, 120, 220, 230, 240 V`) และความถี่ (`50, 60 Hz`) ใน Settings ซึ่งส่งผลให้ค่าคำนวณในแท็บ `MATHS`, ค่าป้ายกำกับ 3D และผลจำลองเปลี่ยนตามทันที `[Observed]`
- **รองรับหลายภาษา**: มี `<meta name="og:locale:alternate">` 19 ภาษา (รวม `en_US` เป็น 20 locale) และพบ lazy-loaded i18n chunks ถึง 20 ไฟล์ภาษาใน entry script รวมถึงรองรับทิศทางข้อความ `dir="rtl"` สำหรับภาษาอาหรับ/ฮีบรู `[Observed]`

---

## B. Tech Stack และสถาปัตยกรรม (Tech Stack & Architecture)

### 1. Stack หลักที่ตรวจพบ
| ชั้นระบบ | เทคโนโลยีที่ตรวจพบ | หลักฐานอ้างอิง | ระดับความมั่นใจ |
| :--- | :--- | :--- | :--- |
| **Build Tool** | Vite (`__vite__mapDeps`, modulepreload polyfill) | `index-Bh52cFWa.js`, `telemetry.json` | `[Observed]` |
| **UI Framework** | **Vanilla JavaScript/TypeScript ล้วน** (ไม่ใช้ React, Vue, Svelte, Solid) | `useState/useEffect = 0`, สร้าง DOM ด้วย `document.createElement` / `createElementNS` และ template literal | `[Observed]` |
| **3D Engine** | **Three.js** แยกเป็น chunk เฉพาะ (`three-Lc2jZ8lY.js`) | `network-resources.json` และ import table ใน `app-BFSXYimz.js` | `[Observed]` |
| **3D Controls & Models** | Custom Camera Controller (ไม่ใช้ `OrbitControls`) + 100% Procedural Geometry (ไม่ใช้ `GLTFLoader` / `.glb`) | `OrbitControls => false`, `GLTFLoader => false` ใน `three-Lc2jZ8lY.js` และ class camera controller ใน `app-BFSXYimz.js` | `[Observed]` |
| **Styling** | Custom CSS + **LightningCSS** (ไม่ใช้ Tailwind CSS) | `--lightningcss-light` / `--lightningcss-dark` ใน `cssVars`, ไม่มี `--tw-` | `[Observed]` |
| **2D Diagrams & Charts** | Inline SVG ที่ generate แบบ reactive จาก state ของวงจร | `<svg class="traces">`, `<svg class="schematic">`, `.cc-grid` chart | `[Observed]` |
| **Typography** | Self-hosted variable fonts (`.woff2`): `Sofia Sans`, `Sofia Sans Semi Condensed`, `JetBrains Mono` | `network-resources.json` และ `loadedFonts` | `[Observed]` |
| **State & Persistence** | In-memory app store + `localStorage` (`electrical-101:done`, `:settings`, `:values`) | `app-BFSXYimz.js` | `[Observed]` |

### 2. สถาปัตยกรรมการทำงาน (Runtime Architecture)
- **Routing & Deep Linking**: ใช้ Clean Path Routing แบบ `/{lang}/{lessonId}` (ไม่มี prefix ภาษาเมื่อเป็น `en`) ร่วมกับ `history.replaceState` เพื่ออัปเดต URL และ `document.title` ทันทีเมื่อเปลี่ยนบทเรียนโดยไม่ต้องโหลดหน้าใหม่ `[Observed]` นอกจากนี้ยังรองรับ query parameters สำหรับปรับแต่งรูปแบบกระแสไฟ (`?flow=...&flowColor=...`) `[Observed]`
- **Boot Sequence & Preloader**: หน้าเว็บเริ่มจาก `#loader` progress bar (`Setting out the bench` ฯลฯ) แล้วค่อยโหลด module หลักและเริ่มต้น WebGL2 context บน `<canvas id="board-canvas">` `[Observed]`
- **Graceful WebGL Fallback**: เมื่อ `new WebGLRenderer(...)` ล้มเหลว (เช่น browser ปิด hardware acceleration หรือ headless environment) ฟังก์ชัน fallback จะเพิ่ม class `.no-webgl` และแสดงการ์ด `"3D VIEW UNAVAILABLE"` โดยไม่ทำให้บทเรียน, SVG Schematic, ตัวควบคุม, Chart และแท็บ Maths หยุดทำงาน `[Observed]` (เห็นจริงจากทั้ง `desktop-home.png`, `lesson-desktop-home.png` และโค้ด `Sd()` ใน bundle)
- **Responsive Scaling & Compact Mode**: หน้าจอ Desktop ใช้อาร์ตบอร์ดแบบสัดส่วนคงที่ครอบด้วย SVG circuit traces พื้นหลัง (`1440×900`) และคำนวณ scale factor (`Rl`) เมื่อย่อขยายหน้าจอ ส่วนหน้าจอขนาดเล็ก (`@media (width<=600px)` หรือแนวนอนเตี้ย) จะสลับเป็น `html.compact` เพื่อเรียง grid จากบนลงล่าง `[Observed]` *(หมายเหตุ: ใน `mobile-home.png` ที่จับภาพด้วย script พบว่า class `.compact` ไม่ถูกเปิดใช้งาน ทำให้หน้าจอยังคงแสดงแบบย่อสเกลของ desktop artboard `[Observed]`)*
- **Data Storage Pattern**: เนื้อหาบทเรียนทั้ง 37 บท โมเดลทางคณิตศาสตร์/ฟิสิกส์ สูตรคำนวณ 2D schematic generator และตัวสร้างชิ้นส่วน 3D ถูกจัดเก็บเป็นชุดโครงสร้างข้อมูลและ factory functions ภายใน JavaScript bundle (`app-BFSXYimz.js`) ไม่มีการ fetch API หรือ JSON ภายนอกขณะสลับบทเรียน `[Observed]` ยกเว้นไฟล์แปลภาษา (19–20 ภาษา) ที่แยก chunk เพื่อโหลดตามภาษาที่เลือก `[Observed]`

---

## C. รายการ UI Element (Element Inventory)

| Element | หน้าที่ | ตำแหน่ง / หน้าที่พบ | ทำงานอย่างไร (Event / State) | ทำซ้ำได้ยากแค่ไหน |
| :--- | :--- | :--- | :--- | :--- |
| **Left Rail Sidebar & Collapse Toggle** (`Expand sidebar`) | นำทางหลัก (`HOME`, `LESSONS`, `COMPONENTS`, `SETTINGS`, `LANGUAGE`) และเครดิตผู้สร้าง | แถบแนวตั้งซ้ายสุด (ทุกหน้า) | Click เพื่อเปิด/ยุบแถบด้านข้าง หรือเปิด modal/drawer ของแต่ละหมวด (`LESSONS`, `COMPONENTS`, `SETTINGS`, `LANGUAGE`); ปุ่ม `Escape` ปิด drawer `[Observed]` | ง่าย |
| **Brand Header & Chapter Progress Card** | แสดงโลโก้ ชื่อเว็บ แถบความคืบหน้าบท (`0/4`, `0/7`) และนาฬิกาดิจิทัล real-time | แถบด้านบนของ artboard (ทุกหน้า) | อัปเดตข้อความบทและ progress bar อัตโนมัติตามบทที่เลือกและค่าใน `localStorage` ส่วนนาฬิกาอัปเดตเวลาทุกวินาที `[Observed]` `[Inferred]` | ง่าย |
| **3D Viewport Camera Bar** (`Turn left/right`, `Zoom in/out`, `Reset view`, `View from above`) | ควบคุมมุมกล้องในฉาก 3 มิติ | มุม/ขอบของ 3D stage (ซ่อนเมื่อ `.no-webgl`) | Click หรือใช้คีย์บอร์ด (`Q/E` หมุน, `+/-` หรือ `PageUp/PageDown` ซูม, `WASD`/ลูกศรเลื่อน, `Escape` รีเซ็ต) สั่ง custom camera tweening พร้อม `aria-pressed` สำหรับ top-down view `[Observed]` | กลาง |
| **3D Callout Labels & SVG Leader Lines** (`#side-labels`, `#side-lines`) | ชี้ระบุชื่อชิ้นส่วนและค่าไฟฟ้าบนโมเดล 3 มิติ | ซ้อนทับบน 3D stage (ปิด/เปิดได้ใน Settings) | คำนวณ projection จากพิกัด 3D ลง 2D ในทุก animation frame พร้อม collision-avoidance กันป้ายซ้อนกันและซ่อนเมื่ออยู่ในมุม top view `[Observed]` | ยาก |
| **Inspector Tabs** (`OVERVIEW`, `COMPONENTS`, `CIRCUIT`, `MATHS`) | สลับมุมมองเนื้อหาและเครื่องมือของบทเรียน | ด้านบนของกล่องควบคุมขวา (ทุกหน้า) | Click หรือกด `ArrowLeft/ArrowRight` (`role="tab"`, `aria-selected`) เพื่อเปลี่ยนเนื้อหาภายใน panel `[Observed]` | ง่าย |
| **Master Power Pill** (`POWER OFF` / `POWER ON`) | สวิตช์หลักเปิด/ปิดแหล่งจ่ายไฟเข้าวงจรจำลอง | มุมขวาบนของแท็บ `CIRCUIT` | Toggle boolean state (`aria-pressed`), รีคำนวณผลลัพธ์วงจร (กระแส แรงดัน แสง สี ความร้อน) และสั่งอัปเดตทั้ง 3D stage, Schematic และ Chart `[Observed]` | ง่าย |
| **Lesson Action Controls** (Toggle buttons, Push/Hold buttons, Radio groups, Choice pills) | ปรับเปลี่ยนอุปกรณ์หรือเงื่อนไขในบทเรียน (เช่น ต่อสาย Live/Neutral, กดสวิตช์, เพิ่มโหลด, ลัดวงจร, เปลี่ยนขนาด MCB) | ส่วนบนของแท็บ `CIRCUIT` (เปลี่ยนไปตามบทเรียน) | รองรับ Click, Pointer down/up (สำหรับปุ่มกดค้าง `press`), Keyboard `Enter`/`Space` และลูกศร (สำหรับ `role="radio"`); ค่าที่ปรับถูก persist ใน `localStorage` `[Observed]` | กลาง |
| **Action Utility Icons** (`Open the circuit larger`, `Put the values back`) | ขยายแผนภาพวงจรเป็นหน้าต่างใหญ่ และรีเซ็ตค่าพารามิเตอร์กลับค่าเริ่มต้น | มุมขวาบนข้างปุ่ม Power ในแท็บ `CIRCUIT` | Click `Open the circuit larger` เปิด modal (`role="dialog"`) ที่มี pan/zoom ด้วยลูกศรหรือเมาส์; Click reset คืนค่า default ของบทเรียน `[Observed]` | กลาง |
| **Interactive SVG Schematic** (`<svg class="schematic">`) | แสดงแผนภาพวงจรไฟฟ้าแบบ 2 มิติที่คลิกปรับค่าบนตัวอุปกรณ์ได้โดยตรง | ส่วนล่างของแท็บ `CIRCUIT` (และใน modal ขยาย) | องค์ประกอบที่ปรับค่าได้มี `<g role="button" class="part is-adjustable">` เช่น `230 V` (`Change: supply`) หรือ `B16 MCB` (`Change: mcb-case`); Click/Enter เปิดตัวเลือกปรับค่าและซิงค์กับ 3D `[Observed]` | กลาง–ยาก |
| **Collapsible Live Chart Card** (`#chart-card`) | แสดงกราฟเชิงเวลาหรือกราฟคุณลักษณะ (เช่น Trip Curve, กราฟอุณหภูมิสายไฟ/ฮีตเตอร์, กราฟ XY) | ใต้แผนภาพวงจรในบางบทเรียน (ทำให้ `html` มี class `has-chart`) | มีปุ่ม `Resize the chart` (ลาก/คลิกปรับขนาด) และ `Fold the chart away` (พับเก็บ) `[Observed]` | กลาง |
| **Status / Hint Banner** | แจ้งผลลัพธ์ของสถานะปัจจุบันหรือแนะนำการทดลองถัดไป | ระหว่างปุ่มควบคุมกับ SVG Schematic | อัปเดตข้อความเชิงบริบทแบบ reactive ตาม state (เช่น แจ้งว่าไฟปิดอยู่ หรืออธิบายเหตุการณ์ตอนทริป) `[Observed]` | ง่าย |
| **Bottom Lesson Dock & Chapter Selector** | เลือกบทหลัก (dropdown 7 บท) และเลื่อนเปลี่ยนบทเรียนย่อย (`<` / `>`) | แถบล่างสุดของหน้าจอ (ทุกหน้า) | Dropdown (`role="option"`) เปลี่ยน chapter; รายการบทเรียน (`li[role="button"]`) และปุ่ม `Previous/Next lesson` เปลี่ยนบทเรียนพร้อมอัปเดต URL `[Observed]` | ง่าย |

---

## D. รูปแบบ Visualization (Visualization Catalog)

### หมวดที่ 1: แบบจำลอง 3 มิติเชิงโต้ตอบ (3D Interactive Bench & Physical Effects)
| ชื่อ | แนวคิดที่สื่อ | วิธี render | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | Animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Procedural 3D Electrical Bench** | โครงสร้างกายภาพของอุปกรณ์ไฟฟ้าจริง (หลอดไฟ, ปลั๊ก, ตู้ DB, MCB/RCD แบบผ่าซีก, มอเตอร์, หม้อแปลง, แผงโซลาร์, เครื่องใช้ไฟฟ้า) | WebGL2 (Three.js primitives: Box, Cylinder, Lathe, Extrude, TubeGeometry, MeshStandard/PhysicalMaterial) `[Observed]` | State ของแต่ละบทเรียน (`power`, `values`, `flows`, `lights`) `[Observed]` | คลิกเลือกชิ้นส่วนผ่าน `Raycaster`, หมุน/ซูม/แพนกล้องอิสระ, กดปุ่มเปลี่ยนมุมมอง top-down หรือเปิด Auto-rotate (`Turntable`) `[Observed]` | Tween transition (~170ms cubic-out สำหรับสวิตช์/กลไก, ลดเป็น near-instant เมื่อเปิด `Reduce motion`) และ auto-rotate เมื่อ idle > 4.5 วิ `[Observed]` | มุมกล้อง, เปิด/ปิด Grid พื้น, เปิด/ปิดป้ายชื่อ 3D, Auto-rotate `[Observed]` | สร้าง library ชิ้นส่วนไฟฟ้าแบบ procedural module เพื่อให้ reuse ข้ามบทเรียนได้โดยไม่ต้องโหลดไฟล์ `.glb` หนักๆ |
| **Current Flow Visualization (3D Wires)** | ทิศทาง ขนาด และชนิดของกระแสไฟฟ้าในสาย (AC/DC, Live/Neutral/Earth, แหล่งจ่ายผสม) | WebGL2 (เส้นโค้ง `CatmullRomCurve3` + particle/mesh flow system) `[Observed]` | `flows` map ที่คำนวณจากกระแส (`I`) และความเร็ว (`flowPace`) ของแต่ละกิ่งวงจร `[Observed]` | เปิด/ปิดการแสดงกระแสไฟใน Settings และเปลี่ยนสไตล์/สีผ่าน query param `?flow=` (`dashes`, `comets`, `stream`, `pulse`, `glow`, `inked`, `chevrons`, `dots`) `[Observed]` | เคลื่อนที่ต่อเนื่องตาม `requestAnimationFrame` โดยความเร็วและขนาดสอดคล้องกับปริมาณแอมป์ที่ไหลจริง `[Observed]` `[Inferred]` | เปิด/ปิดการแสดงการไหล, สไตล์ via URL param, ค่ากระแสในวงจร `[Observed]` | ใช้ instanced mesh หรือ shader-based UV offset บน `TubeGeometry` เพื่อคุม frame rate ให้นิ่งแม้มีหลายสายพร้อมกัน |
| **Physical Fault & Thermal Effects** (`glow`, `heat`, `spark`, `flash`, `smoke`, `arc`) | ผลข้างเคียงทางฟิสิกส์เมื่อเกิดโหลดเกิน ลัดวงจร หรือการอาร์กของหน้าสัมผัส | WebGL2 (`Points`, `Sprite`, `PointLight`, emissive materials, custom shaders) `[Observed]` | ตัวแปรจำลองความร้อน/อุณหภูมิสายไฟและสถานะ fault (`short`, `overload`) `[Observed]` | ผู้เรียนกระตุ้นโดยการเพิ่มเครื่องใช้ไฟฟ้าพร้อมกันหรือกดปุ่มจำลองลัดวงจร `[Observed]` | ประกายไฟ/แฟลชแบบฉับพลันเมื่อทริป, ควันและความร้อนสะสมตามเวลาจำลอง (`t`) `[Observed]` `[Inferred]` | ประเภทความผิดปกติ (overload vs short circuit), ขนาดเบรกเกอร์/ฟิวส์ `[Observed]` | แยกระบบ particle effect (spark/smoke) เป็น reusable emitter ที่ผูกกับพิกัด anchor ของอุปกรณ์ |
| **3D-to-2D Projected Callouts & Readouts** | เชื่อมโยงวัตถุ 3 มิติกับชื่อเรียกและค่าทางไฟฟ้าจริง (`V`, `A`, `W`) | DOM Overlay (`#side-labels`) + SVG Overlay (`#side-lines`) `[Observed]` | พิกัด world position ของชิ้นส่วน 3D และผลลัพธ์ `labels` จาก simulation `[Observed]` | Hover/Click ที่ตัวอุปกรณ์หรืออ่านค่าที่เปลี่ยนแบบสดขณะกดสวิตช์ `[Observed]` | อัปเดตตำแหน่งตามกล้องแบบ real-time (ซ่อน/แสดงด้วย delay 1000–1300ms ตอนเข้าบทเรียน ยกเว้นเมื่อ Reduce motion) `[Observed]` | เปิด/ปิด Labels ใน Settings, เปลี่ยนมุมกล้อง `[Observed]` | ใช้ bounding-box collision resolver ใน 2D screen space เพื่อป้องกัน label ทับกันเองและทับป้าย readout |

### หมวดที่ 2: แผนภาพวงจรไฟฟ้า 2 มิติ (Interactive 2D Schematics)
| ชื่อ | แนวคิดที่สื่อ | วิธี render | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | Animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Live Color-Coded Schematic** | ความสัมพันธ์ระหว่างวงจรทางตรรกะกับการเดินสายจริง (สาย Live น้ำตาล/แดง, Neutral น้ำเงิน, Earth เขียว-เหลือง, สถานะหน้าสัมผัสเปิด/ปิด) | Inline SVG (`<svg class="schematic">`) `[Observed]` | State ของวงจร, ค่าแรงดัน (`E.volts`), กระแสแยกกิ่ง, สถานะเปิด/ปิดสวิตช์/ฟิวส์/MCB/RCD `[Observed]` | คลิก/กด Enter ที่ `<g role="button" class="part is-adjustable">` บนแผนภาพโดยตรงเพื่อเปลี่ยนค่าอุปกรณ์ และกดปุ่มขยายเพื่อเปิดดูจอใหญ่ที่ลาก/ซูมได้ `[Observed]` | อัปเดต DOM/SVG attribute ทันทีเมื่อ state เปลี่ยน `[Observed]` | แหล่งจ่าย (`mainsVolts`), พิกัด/ชนิดอุปกรณ์ (เช่น MCB 6A–32A, Type B/C/D), สถานะสวิตช์ `[Observed]` | ออกแบบ schematic renderer เป็น pure function `(state, simResult) => svgString` เพื่อใช้ซ้ำได้ทั้งใน Inspector Tab และ Expanded Modal |

### หมวดที่ 3: กราฟเชิงปริมาณและกราฟเวลา (Quantitative & Time-Series Charts)
| ชื่อ | แนวคิดที่สื่อ | วิธี render | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | Animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Trip Characteristic Curve** (เช่น Trip Curve Type B/C/D) | ความสัมพันธ์แบบผกผันระหว่างกระแสไฟฟ้ากับเวลาในการตัดวงจร (ส่วน Thermal/Bimetal ช้า vs Magnetic เร็ว) | Inline SVG ใน `#chart-card` `[Observed]` | พิกัดเส้นโค้งตามพิกัดกระแส (`6–32 A`) และ Type (`B`, `C`, `D`) + จุดกระแสปัจจุบันที่ไหลจริง `[Observed]` | เปลี่ยนค่า MCB บน schematic/radio แล้วดูกราฟและจุดทำงานขยับ, พับเก็บหรือปรับขนาดการ์ดกราฟ `[Observed]` | อัปเดตตำแหน่งจุดทำงานแบบ live เมื่อโหลดเปลี่ยน `[Observed]` `[Inferred]` | Rating ของ MCB (`6A, 10A, 16A, 20A, 32A`) และ Curve Type (`B, C, D`), แรงดันระบบ `[Observed]` | ใช้สเกลลอการิทึม (log-log scale) สำหรับแกนกระแสและเวลาเพื่อให้ครอบคลุมตั้งแต่หลักมิลลิวินาทีจนถึงชั่วโมง |
| **Thermal & Environmental Time-Series Chart** | การสะสมความร้อนของสายไฟ/ฟิวส์ (เทียบขีดจำกัด PVC 70 °C) หรือการควบคุมอุณหภูมิ (หม้อต้มน้ำ, ตู้ฟักไข่, ตู้เย็น, แอร์) | Inline SVG ใน `#chart-card` (`points: hist`, `marks`) `[Observed]` | Array ประวัติข้อมูลตามเวลา (`hist`), ค่าปัจจุบัน (`now`), เส้นอ้างอิง threshold (`marks`) `[Observed]` | สลับเปิด/ปิดโหลดหรือปรับค่าเทอร์โมสตัทแล้วสังเกตแนวโน้มกราฟวิ่งต่อเนื่อง ปรับขนาด/พับการ์ดกราฟได้ `[Observed]` | อัปเดต buffer ประวัติและวาดเส้นกราฟใหม่ตาม simulation tick (`seconds` window) `[Observed]` | โหลดไฟฟ้า, อุณหภูมิเป้าหมาย, สถานะระบบ `[Observed]` | ใช้ ring buffer เก็บ history และวาด polyline SVG ที่มีเส้น threshold marker ชัดเจน |
| **XY Relationship Chart** (`kind: 'xy'`) | ความสัมพันธ์เชิงฟังก์ชัน เช่น แรงดันตกคร่อมหลอดไฟเมื่อปรับตัวต้านทาน/ดิมเมอร์ | Inline SVG ใน `#chart-card` `[Observed]` | ค่าคำนวณจากพารามิเตอร์ที่ปรับในบทเรียน (เช่น `lampV / E.volts`) `[Observed]` | ปรับค่า control แล้วดูจุด/เส้นกราฟตอบสนองทันที `[Observed]` | Instant / smooth interpolation ตามการปรับค่า `[Inferred]` | ค่าความต้านทาน / มุมหรี่ไฟ / โหลด `[Observed]` | แยก component chart ให้รับ config `{ min, max, unit, marks, points }` แบบ declarative |

### หมวดที่ 4: งานกราฟิกประกอบ UI (Ambient / Chrome Visuals)
| ชื่อ | แนวคิดที่สื่อ | วิธี render | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | Animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **PCB Trace Artboard Frame** (`<svg class="traces">`) | บรรยากาศแผงวงจรพิมพ์ (Engineering Blueprint / Warm Bench aesthetic) | Inline SVG (ขนาด `1440×900`, 30 paths, 12 circles, 31 rects) `[Observed]` | Static layout coordinates + CSS theme tokens (`--trace`, `--bg`) `[Observed]` | ไม่มี (เป็นกรอบประดับตกแต่งพื้นหลัง) `[Observed]` | Static (ไม่เคลื่อนไหวเพื่อไม่แย่งความสนใจจากฉาก 3D) `[Observed]` | ไม่มี `[Observed]` | วาดเป็น SVG layer แบบ `pointer-events: none` ที่ซ้อนใต้ UI grid |

---

## E. ทรัพยากรที่ต้องเตรียม (Resource Requirements)

| หมวดทรัพยากร | สิ่งที่เว็บจริงใช้ (จากหลักฐาน) | ลิขสิทธิ์ / Attribution | วิธีสร้างทดแทนเมื่อไม่มีของจริง |
| :--- | :--- | :--- | :--- |
| **3D Models** | **ไม่มีไฟล์ `.glb`/`.gltf` ภายนอก** — ทุกชิ้นส่วนสร้างด้วยโค้ด Three.js แบบ Procedural `[Observed]` | โค้ดเฉพาะของผู้พัฒนา | เขียนชุด Factory Functions ด้วย Three.js (`Box`, `Cylinder`, `Lathe`, `Extrude`, `TubeGeometry`) แยกเป็น module ตามหมวดอุปกรณ์ (หลอดไฟ, สวิตช์, เบรกเกอร์, มอเตอร์) |
| **Fonts** | Self-hosted `.woff2`: `Sofia Sans`, `Sofia Sans Semi Condensed`, `JetBrains Mono` `[Observed]` | Open Font License (OFL) — Google Fonts / JetBrains | ดาวน์โหลดจาก Google Fonts / JetBrains Mono repository มาโฮสต์เองใน `public/fonts/` หรือโหลดผ่าน Google Fonts CDN |
| **Icons & Logos** | Inline SVG custom vectors (47–54 SVG elements บนหน้า) ไม่ใช้ icon pack ภายนอกอย่าง Lucide `[Observed]` | โค้ดเฉพาะของผู้พัฒนา | ใช้ชุดไอคอนสายช่าง/วิศวกรรมจาก `lucide` หรือวาด SVG สัญลักษณ์วงจรไฟฟ้ามาตรฐาน IEC/IEEE (แหล่งจ่าย, สวิตช์, โหลด, ฟิวส์, MCB) |
| **Audio** | **ไม่มีระบบเสียง** (`audioConstructed: false`, ไม่พบ `AudioContext` หรือไฟล์เสียง) `[Observed]` | — | (Optional) หากต้องการเพิ่มอรรถรสในงานสร้างใหม่ สามารถสังเคราะห์เสียงคลิกสวิตช์/เสียงทริป/เสียงฮัม 50Hz ด้วย Web Audio API (`OscillatorNode` + noise buffer) |
| **WASM / Workers** | **ไม่ใช้ WASM และไม่ใช้ Web Workers** (`workersCaptured: []`) `[Observed]` | — | คำนวณวงจรไฟฟ้าและสมการอนุกรม/ขนาน/ความร้อนบน Main Thread ด้วย TypeScript/JS เพียงพอและเร็วมาก |
| **Datasets & Content** | ชุดข้อมูล 7 บท 37 บทเรียน + กฎคำนวณทางไฟฟ้า + i18n chunks 20 ภาษาฝังใน build `[Observed]` | สงวนสิทธิ์เนื้อหาของต้นฉบับ (ห้ามคัดลอก) | ออกแบบ schema JSON/TS ขึ้นมาใหม่เองสำหรับนิยามบทเรียน (inputs, solver function, schematic template, 3D assembly spec, maths formulas) |
| **API / Env Keys** | **ไม่ต้องการ API Key หรือ Backend** (100% Static Client-Side Web App บน Vercel) `[Observed]` | — | Deploy เป็น static site ทั่วไปได้ทุกที่ (Vercel, Netlify, Cloudflare Pages, GitHub Pages) |
| **Browser Requirements** | ต้องการ **WebGL2** สำหรับ 3D bench (มี 2D fallback เมื่อ WebGL ปิดอยู่), `localStorage`, CSS `env(safe-area-inset-*)` และ `prefers-reduced-motion` `[Observed]` | — | ควรทำ 2D Schematic Fallback แบบเดียวกันไว้เสมอเพื่อรองรับอุปกรณ์ที่ GPU จำกัดหรือระบบช่วยเข้าถึง |
| **Bundle Size & Performance** | โหลดทั้งหมด 11 requests: โอนถ่ายจริง ~**456 KB** (decoded ~**1.54 MB** รวมฟอนต์ + JS + CSS + manifest) โดย JS หลัก ~258 KB transfer และ Three.js ~150 KB transfer `[Observed]` (คำนวณจาก `perfResources` ใน `telemetry.json`) | — | ใช้ Vite code-splitting แยก Three.js, แอปหลัก และไฟล์ภาษาออกจากกัน; ตั้งค่า `Cache-Control: public, max-age=31536000, immutable` กับ hashed assets |

---

## F. ข้อมูลสำหรับสร้างซ้ำ (Reproduction Blueprint)

### 1. โครงสร้างโปรเจกต์ขั้นต่ำที่แนะนำ
```text
src/
├── main.ts                  # Bootloader, locale loader, path routing, progress bar
├── state/
│   ├── store.ts             # Active lesson, user values, global mains (V/Hz), localStorage sync
│   └── settings.ts          # Labels, grid, flow visibility, turntable, reducedMotion
├── curriculum/
│   ├── chapters.ts          # 7 chapters metadata
│   └── lessons/*.ts         # 37 declarative lesson specs (params, solver, schematic, 3D parts, maths)
├── simulation/
│   ├── electrical.ts        # Ohm's law, series/parallel, MCB trip curves, thermal ODEs
│   └── flows.ts             # Current flow path speeds & colors
├── stage3d/
│   ├── BoardStage.ts        # Three.js WebGL2 setup, custom camera orbit/pan/zoom, tween loop, raycaster
│   ├── parts/               # Procedural 3D electrical components & cutaways
│   ├── flowSystem.ts        # Animated dashes/chevrons/comets along CatmullRomCurve3
│   ├── effects.ts           # Heat glow, sparks, flashes, smoke particles
│   └── overlays.ts          # 3D-to-2D label projection + SVG leader lines + collision avoidance
├── ui/
│   ├── InspectorPanel.ts    # Tabs: Overview, Components, Circuit, Maths
│   ├── SchematicView.ts     # Interactive inline SVG circuit + click-to-adjust nodes + zoom modal
│   ├── ChartCard.ts         # SVG Trip Curve / Thermal Time-Series / XY Chart
│   ├── SidebarModals.ts     # Home, Lessons catalog, Component glossary, Settings, Language
│   └── LessonDock.ts        # Chapter dropdown + horizontal lesson carousel
└── styles/
    └── tokens.css           # Warm parchment palette (#f6eddd, #18213d, #1aa3a1) + compact breakpoints
```

### 2. ลำดับการสร้างที่แนะนำ (Recommended Build Order)
1. **Core State & Math/Electrical Solver**: สร้าง pure functions คำนวณวงจร (แรงดัน กระแส ความต้านทาน กำลังไฟ อุณหภูมิ และการตัดของฟิวส์/MCB/RCD) ให้ทดสอบหน่วยได้ก่อน
2. **2D Interactive Schematic & Inspector UI**: สร้างโครง UI 4 แท็บ + แผนภาพวงจร SVG ที่กดปรับค่าบนแผนภาพได้ (ทำให้แอปใช้งานสอนได้จริงตั้งแต่ยังไม่มี 3D และเป็น fallback ไปในตัว)
3. **Chart Engine**: เพิ่ม SVG Chart Card สำหรับ Trip Curves (log-log) และ Time-Series Thermal Graphs
4. **3D Stage & Camera Engine**: สร้าง `BoardStage` ด้วย Three.js พร้อม custom camera controls (หมุน/ซูม/top-down/reset), ไฟแสงเงา และระบบ Raycaster คลิกชิ้นส่วน
5. **Procedural 3D Part Library & Flow/FX**: สร้างชิ้นส่วน 3D ทีละกลุ่ม + ระบบ animated current flows (`TubeGeometry`/particles) + effects (glow/spark/smoke) + projected callout labels
6. **Curriculum Scaling, Polish & i18n**: ขยายให้ครบทุกบทเรียน เพิ่ม `localStorage` persistence, `prefers-reduced-motion`, compact mobile layout และระบบแยก chunk ภาษา

### 3. ความเสี่ยงและจุดที่ซับซ้อนที่สุด
- **การสร้าง 3D Geometry ด้วยโค้ดล้วน (Procedural 3D Modeling)**: ชิ้นส่วนที่มีรายละเอียดภายในแบบผ่าซีก (เช่น MCB ที่มีแถบโลหะคู่ bimetal, ขดลวดแม่เหล็กไฟฟ้า และหน้าสัมผัสที่ขยับทริปได้) ต้องใช้ทักษะ 3D math (`ExtrudeGeometry`, `LatheGeometry`, pivot hierarchy) สูงมาก หากไม่มีทีมเชี่ยวชาญ Three.js ควรใช้โมเดล `.glb` ที่ปั้นจาก Blender แทนในชิ้นส่วนซับซ้อน `[Inferred]`
- **ระบบ Callout & Leader Lines ไม่ให้ทับกัน**: การฉายพิกัดจาก 3D มาวางป้าย DOM รอบวัตถุไม่ให้ทับซ้อนกันและไม่บังโมเดลขณะหมุนกล้องต้องออกแบบ algorithm จัดตำแหน่งที่ดี `[Observed]` `[Inferred]`
- **ความถูกต้องของแบบจำลองฟิสิกส์ผสม**: บทเรียนช่วงหลังครอบคลุมทั้งความร้อน (เทอร์โมสตัท/ตู้เย็น/แอร์), กลศาสตร์ (มอเตอร์/ประตู/แท็งก์น้ำ) และพลังงาน (โซลาร์เซลล์/แบตเตอรี่/อินเวอร์เตอร์) ต้องออกแบบ state loop ให้เสถียรและไม่เพี้ยนเมื่อผู้เรียนปรับค่าแรงดันไฟบ้าน (`100–240V`) `[Inferred]`
- **ระดับความยากรวม**: **สูง (Hard / Advanced)** — แม้ตัวเว็บจะไม่พึ่ง Backend หรือ Database เลย แต่ระดับความประณีตของ Procedural 3D + Custom Simulation + Synchronized Multi-View UI สูงมาก

---

## G. ภาคผนวก (Appendix)

### 1. URLs ที่เปิดตรวจสอบ
- หน้าหลัก (Redirect/Default Lesson 1): `https://how-its-wired.vercel.app/` `[Observed]`
- หน้าบทเรียนตัวอย่าง: `https://how-its-wired.vercel.app/trip-switch` `[Observed]`

### 2. Screenshots และหลักฐานในระบบไฟล์
โฟลเดอร์หลักฐาน: `interactive-learning-skills/analysis/evidence/how-its-wired/`
- `desktop-home.png` (ภาพหน้าจอหลัก Desktop `1440×900` — แสดง Fallback card `3D VIEW UNAVAILABLE` และบทเรียนที่ 1 `Light a lamp`)
- `mobile-home.png` (ภาพหน้าจอ Mobile — แสดง artboard แบบ scaled-down)
- `telemetry.json` (DOM, meta tags, font, CSS tokens, canvas/SVG summary, performance resources ของหน้าหลัก)
- `network-resources.json` (รายการ network requests 11 รายการของหน้าหลัก)
- `lesson-desktop-home.png` (ภาพหน้าจอบทเรียน `/trip-switch` — แสดง MCB schematic และ Trip Curve Type B)
- `lesson-mobile-home.png` (ภาพหน้าจอมือถือของบทเรียน `/trip-switch` ที่ถูกบันทึกจาก script)
- `lesson-telemetry.json` (DOM, interactive buttons/radios, SVG summary ของบทเรียน `/trip-switch`)
- `lesson-network-resources.json` (รายการ network requests ของบทเรียน `/trip-switch`)

### 3. รายการ Network Resources สำคัญ (หน้าหลัก)
| Resource | Type | Transfer Size | Decoded Size | Cache-Control |
| :--- | :--- | :--- | :--- | :--- |
| `/` | Document (`text/html`) | 420 B *(encoded length)* | — | `public, max-age=0, must-revalidate` |
| `/assets/index-Bh52cFWa.js` | Script (Entry & i18n map) | 4,397 B | 8,985 B | `public, max-age=31536000, immutable` |
| `/assets/app-BFSXYimz.js` | Script (App, Lessons, UI, 3D parts) | 258,267 B | 741,798 B | `public, max-age=31536000, immutable` |
| `/assets/three-Lc2jZ8lY.js` | Script (Three.js bundle) | 150,391 B | 586,970 B | `public, max-age=31536000, immutable` |
| `/assets/index-DFPTKOD0.css` | Stylesheet (LightningCSS) | 17,696 B | 80,408 B | `public, max-age=31536000, immutable` |
| `/assets/sofia-sans-semi-condensed-...woff2` | Font | 41,956 B | 41,656 B | `public, max-age=31536000, immutable` |
| `/assets/sofia-sans-latin-...woff2` | Font | 40,804 B | 40,504 B | `public, max-age=31536000, immutable` |
| `/assets/jetbrains-mono-latin-...woff2` | Font | 40,704 B | 40,404 B | `public, max-age=31536000, immutable` |
| `/site.webmanifest` & `/favicon.svg` | Manifest / SVG Icon | 1,165 B + 656 B | 865 B + 356 B | `max-age=2592000, stale-while-revalidate=604800` |

### 4. ข้อจำกัดและ Unknowns
1. **การเรนเดอร์ภาพ 3D จริงใน Screenshot `[Unknown]`**: ในสภาพแวดล้อม headless Chromium ของ `inspect-site.mjs` ตัว `WebGLRenderer` เกิด exception ขณะเริ่มต้นทำงาน ทำให้หน้าเว็บเข้าสู่โหมด `.no-webgl` (`3D VIEW UNAVAILABLE`) และ `<canvas id="board-canvas">` มีขนาด `0×0` `[Observed]` จึงไม่สามารถมองเห็นภาพ 3D จริงบน screenshot ได้ แต่ยืนยันสถาปัตยกรรม 3D ทั้งหมด (procedural geometry, materials, custom camera, raycaster, flow system, shaders) จากการตรวจสอบ JavaScript bundles โดยตรง `[Observed]`
2. **การแสดงผลบน Mobile จริง `[Unknown]`**: ใน `mobile-home.png` ตัวหน้าเว็บไม่ได้ติด class `html.compact` (อาจเกิดจากวิธีการสลับ viewport ของสคริปต์หลังโหลดหน้า หรือเงื่อนไข viewport ของสคริปต์) ทำให้ยังไม่เห็น layout แบบเรียงแถวเดี่ยว (`grid-template-areas: "brand" "status" "stage" ...`) ในภาพจริง แม้จะตรวจพบกฎ CSS `@media (width<=600px)` ในไฟล์ CSS แล้วก็ตาม `[Observed]`
3. **คุณภาพการแปลภาษาอื่นนอกเหนือจาก `en` `[Unknown]`**: ตรวจพบไฟล์ lazy-loaded locale chunks 20 ภาษาใน entry script แต่ไม่ได้โหลดไฟล์ภาษาอื่นมาตรวจสอบความครบถ้วนของคำแปล `[Observed]`
