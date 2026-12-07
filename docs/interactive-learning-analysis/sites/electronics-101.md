# วิเคราะห์เชิงลึก: Electronics 101 (`electronics-101-six.vercel.app`)

รายงานวิเคราะห์สถาปัตยกรรม การออกแบบการสอน UI/UX และระบบ Visualization 3 มิติของเว็บ **Electronics 101** (`https://electronics-101-six.vercel.app/`) อิงหลักฐานจริงจากการสำรวจหน้าหลัก (`/`), หน้าบทเรียนตัวอย่าง `#cap-tank` และ `#astable`, ข้อมูล telemetry, network logs, screenshots และ JS bundle หลัก

---

## A. ภาพรวมและแนวทางการสอน

### แนวคิดหลักและอัตลักษณ์
- **แนวคิดหลัก**: แพลตฟอร์มเรียนรู้พื้นฐานอิเล็กทรอนิกส์แบบ Interactive 3D Workbench ("DISCOVER · EXPERIMENT · BUILD") ที่จำลองโต๊ะทดลองวงจรไฟฟ้าในสไตล์ภาพประกอบ 3 มิติลายเส้นหมึก (Cel-shaded + Ink Outlines) บนพื้นหลังโทนกระดาษเขียนแบบสีครีมอุ่น (`#f6eddd`) พร้อมลายเส้นวงจร PCB จางๆ รอบขอบหน้าจอ `[Observed]`
- **ผู้สร้างและลิขสิทธิ์**: ออกแบบและพัฒนาโดย Dilum Sanjaya (`@DilumSanjaya` / `x.com/DilumSanjaya`) ตามที่ระบุใน meta tags และแถบซ้ายล่างของหน้าเว็บ `[Observed]`
- **การรองรับภาษา (i18n)**: รองรับ **20 ภาษา** (`en`, `es`, `pt-BR`, `fr`, `it`, `de`, `nl`, `pl`, `tr`, `id`, `vi`, `el`, `uk`, `ru`, `zh-CN`, `zh-TW`, `ja`, `ko`, `ar`, `he`) โดยโหลด translation chunk แบบ lazy-load และตรวจพารามิเตอร์ `?lang=` หรือค่าใน `localStorage` `[Observed]`

### แนวทางการสอน (Pedagogical Model)
1. **การเรียนรู้ผ่านโมเดลเปรียบเทียบ + วงจรจริง (Analogy-to-Circuit Bridging)**:
   - บทเรียนแนวคิดนามธรรมใช้โมเดล 3 มิติเชิงอุปมาที่จับต้องได้ เช่น ใน `#cap-tank` จำลอง **แท็งก์น้ำและท่อแคบ (Water-tank analogy)** คู่กับผังวงจรไฟฟ้า (`30 cm` supply เทียบแหล่งจ่าย, `tap` เทียบสวิตช์, `narrow pipe` เทียบตัวต้านทาน, `glass tank` เทียบตัวเก็บประจุ, `drain` เทียบปุ่มคายประจุ) `[Observed]`
   - บทเรียนภาคปฏิบัติขยับไปใช้ **Breadboard 3 มิติจริง** พร้อมสายจัมเปอร์ อุปกรณ์จริง (DIP-8 `TLC555`, LED, ตัวต้านทานแบบแถบสี, ตัวเก็บประจุ) และมัลติมิเตอร์แบบตั้งโต๊ะ (`V·Ω·mA`) ดังที่พบใน `#astable` `[Observed]`
2. **การเชื่อมโยง 3 มิติ ↔ ผังวงจร ↔ สมการ (Multi-Representation Sync)**:
   - แผงควบคุมด้านขวาแบ่งเป็น 4 แท็บ: **OVERVIEW** (ภาพรวมแนวคิด), **COMPONENTS** (รายการอุปกรณ์และค่า), **CIRCUIT** (ผังวงจร SVG แบบคลิกแก้ค่าอุปกรณ์ได้ + ปุ่มเปิด/ปิดไฟ), และ **MATHS** (สมการคำนวณเบื้องหลัง) `[Observed]`
   - เมื่อคลิกอุปกรณ์ในฉาก 3 มิติ หรือคลิกจุดไฮไลต์สีฟ้าในผังวงจร SVG ระบบจะโฟกัสและเปิด **Part Inspector** เพื่อปรับค่าพารามิเตอร์แล้วเห็นผลลัพธ์ทันทีทั้งใน 3 มิติ (ความสว่างหลอดไฟ, ความเร็วลูกศร/เม็ดกระแส, ระดับน้ำ, การกะพริบของ LED) และในกราฟเวลาจริง `[Observed]`
3. **การไต่ระดับความซับซ้อน (Scaffolded Curriculum · 68 บทเรียนใน 10 หมวด)**:
   ตรวจสอบจากปุ่มตัวเลือกหมวดบทเรียน (`role="option"`) ใน `telemetry.json` และตัวนับการโหลด `2 / 68` `[Observed]`:
   1. **Basics** (9 บท): วงจรเปิด/ปิด, ตัวนำ/ฉนวน, กฎของโอห์ม, อนุกรม/ขนาน, เซลล์ไฟฟ้า, AC/DC, การใช้ Breadboard, มัลติมิเตอร์, กฎของ Kirchhoff
   2. **Resistors** (10 บท): ตัวต้านทาน, รหัสสี, ต่ออนุกรม/ขนาน, ค่ามาตรฐาน E12, Voltage Divider, Potentiometer, Pull-up, กำลังไฟฟ้า, Wheatstone Bridge
   3. **LEDs & diodes** (8 บท): ขั้ว LED, สีและแรงดันตกคร่อม, LED ไหม้ (`onBurn`), ไดโอด, Zener, Rectifier, LED อนุกรม, RGB
   4. **Capacitors** (9 บท): อุปมาแท็งก์น้ำ (`cap-tank`), การประจุ, LED ค่อยๆ ดับ, แฟลช, ต่อคู่, Smoothing AC→DC, หน่วงเวลา, รหัสค่า C, วงจรไฟกะพริบ
   5. **Switches & buttons** (4 บท): Push button, Slide switch, ตรรกะ AND/OR ด้วยสวิตช์, สวิตช์สองทาง
   6. **Transistors** (6 บท): การควบคุมด้วยทรานซิสเตอร์, สวิตช์, Gain, NPN/PNP, Darlington, NOT gate
   7. **Sensors** (7 บท): LDR + มิเตอร์, ไฟกลางคืน, Thermistor, Reed switch, สัญญาณเตือนความร้อน, Night-set, Hall sensor
   8. **Op-amps & comparators** (5 บท): เปรียบเทียบแรงดัน, Voltage Follower, Amplifier, Comparator, Schmitt Trigger
   9. **The 555 timer** (4 บท): Monostable, Astable (`astable`), Tone generator (`tone`), PWM dimmer (`pwm`)
   10. **Logic & digital** (6 บท): NAND, Logic levels, Latch, Counter, 7-segment display และเกตตรรกะพื้นฐาน

---

## B. Tech stack และสถาปัตยกรรม

| เลเยอร์ | เทคโนโลยี / รูปแบบที่พบ | หลักฐาน & ความมั่นใจ |
|---|---|---|
| **Build & Bundling** | **Vite** (static SPA บน Vercel CDN) — แยก chunk หลัก (`index-D5regKeS.js`), Three.js (`three-D4ynir_D.js`), CSS ฟอนต์ (`fonts-latin-D09RdYjp.css`) และ lazy-loaded locale JS chunks | `[Observed]` จาก `hasVite: true`, `/assets/*` และ HTTP headers `server: Vercel` |
| **UI Framework** | **Vanilla TypeScript / JavaScript DOM** (ไม่มี React, Vue, Svelte หรือ Tailwind CSS) จัดการ component ด้วยคลาส ES และ template literal HTML พร้อม CSS variables บน `:root` | `[Observed]` จาก `telemetry.json` (`hasReactRootKey: false`, `hasVueApp: false`, `hasSvelteClass: false`, `hasTailwindIndicators: false`) และโครงสร้าง bundle |
| **3D Rendering** | **Three.js + WebGL2** (`<canvas id="board-canvas">`) ใช้ `ShaderMaterial`, `InstancedMesh` (particle กระแสไฟฟ้า), `Raycaster` (คลิก/hover ชิ้นส่วน 3 มิติ), `CanvasTexture` และ `DataTexture` | `[Observed]` จาก `canvasContextsCaptured` (`webgl2` + offscreen `2d`), bundle imports จาก `three-D4ynir_D.js` |
| **Visual Style Pipeline** | **Procedural 3D Geometry + Cel-shading & Inverted-Hull Ink Outlines** (`side: 1` / `BackSide` สี `#1d2438`) ไม่มีการโหลดไฟล์ `.glb`/`.gltf` จากเครือข่าย | `[Observed]` ไม่มี network request `.glb`/`.gltf` และพบโค้ดสร้าง `inkGeo` + `inkMat` ใน bundle |
| **2D Diagrams & Charts** | **Inline SVG Generation** สำหรับผังวงจร (`svg.schematic`), Breadboard interactive diagram (`.bv-part`, `.bv-glow`), พื้นหลัง PCB (`svg.traces`), Callout pins (`svg.leaders`) และกราฟสด 3 แบบ (`time-series`, `xy`, `truth` table) | `[Observed]` จาก `svgSummary` และฟังก์ชัน `_c`, `gc`, `hc` ใน bundle |
| **Circuit Solver & Physics** | **Custom JS Circuit & Transient Solver** (`solve()` และ `step(dt)`) คำนวณแรงดัน/กระแส RC time constant, hysteresis 1/3–2/3 Vcc ของ 555 timer และสถานะอุปกรณ์พัง (`onBurn`) แบบ real-time บน main thread | `[Observed]` จาก `workersCaptured: []`, hooks `solve`/`step`/`onBurn` ใน `window.__app` |
| **Audio** | **Procedural Web Audio API** (`AudioContext` + square-wave `OscillatorNode` + `GainNode` พร้อม `setTargetAtTime` และ auto-mute เมื่อแท็บถูกซ่อน) | `[Observed]` จาก bundle (สร้าง lazy เฉพาะบทเรียนเสียง) |
| **Routing & State** | **Hybrid Hash + Path Routing (`history.replaceState`)** รองรับทั้ง `/#cap-tank` และ `/cap-tank` เก็บความคืบหน้า ค่าพารามิเตอร์ และการตั้งค่าใน `localStorage` (`learn-electronics:*`) | `[Observed]` จาก `finalUrl` และการตรวจจับ `location.pathname`/`location.hash`/`localStorage` ใน bundle |

### สถาปัตยกรรม Initialization & Lifecycle
1. หน้า HTML (`118,813` bytes) โหลด shell และ CSS variables (`--bg: #f6eddd`, `--navy: #18213d`, `--teal: #1aa3a1`) พร้อมหน้าจอ Loader (`#loader`, `html.is-loading`) `[Observed]`
2. ฟังก์ชัน `gw()` โหลดฟอนต์ (`Barlow`, `Barlow Semi Condensed`, `JetBrains Mono`) และภาษา (ถ้าไม่ใช่ `en`) `[Observed]`
3. สร้าง WebGL2 stage (`#board-canvas`) หาก WebGL ปิดอยู่จะสลับเข้าโหมด `.no-webgl` พร้อมแจ้งว่าเนื้อหาบทเรียนและคณิตศาสตร์ยังใช้งานได้ `[Observed]`
4. Pre-render ภาพ Thumbnail ของบทเรียนทั้งหมด 68 บท ("Drawing the lessons · e / 68") โดยมี fail-safe timeout `20,000 ms` (`cw = 2e4`) เพื่อปลดล็อก `#app.inert = false` ให้เริ่มใช้งานได้เสมอ `[Observed]`

---

## C. รายการ UI element (Element Inventory)

| Element | หน้าที่ | ตำแหน่ง / หน้าที่พบ | ทำงานอย่างไร (event / state) | ทำซ้ำได้ยากแค่ไหน |
|---|---|---|---|---|
| **Left Icon Rail & Expandable Sidebar** (`Expand sidebar`, `HOME`, `LESSONS`, `COMPONENTS`, `SETTINGS`, `LANGUAGE EN`) | เมนูหลักสลับหน้า/เปิด Flyout panel ข้อมูลบทเรียน คลังอุปกรณ์ การตั้งค่า และเลือกภาษา | ขอบซ้ายของหน้าจอ (Desktop แนวตั้ง, Mobile ย้ายเป็น Bottom Tab Bar) `[Observed]` | `click` สลับ flyout view; ปุ่ม settings ยิง `change` อัปเดต `Q.settings` และ `localStorage`; ปุ่มภาษาโหลด locale chunk แบบ `async` `[Observed]` | **กลาง** (ต้องจัดการ Responsive rail ↔ bottom bar และ flyout state + i18n) |
| **Top Header & Status Bar** (Logo, `ELECTRONICS 101`, Chapter Progress `0/9`, Live Clock) | แสดงแบรนด์ หมวดปัจจุบัน ความคืบหน้าของหมวด (Progress bar) และเวลาปัจจุบัน | มุมบนซ้ายและขวา `[Observed]` | อัปเดต reactive ผ่าน listener `is(...)` เมื่อเปลี่ยนบทเรียนหรือทำภารกิจ/เปิดสวิตช์สำเร็จ; นาฬิกาอัปเดตทุกวินาที `[Observed]` / `[Inferred]` | **ง่าย** |
| **Interactive 3D Stage (`#board-canvas`)** | แสดงโต๊ะทดลอง 3 มิติพร้อมกระแสไฟฟ้าไหลและอุปกรณ์ที่โต้ตอบได้ | พื้นที่กลางหน้าจอ (947×779px บน Desktop) `[Observed]` | Pointer drag/WASD เพื่อ pan, Q/E หมุน, Scroll ซูม, `click` / `dblclick` ทำ 3D Raycast เลือก/โฟกัสอุปกรณ์หรือสับสวิตช์ `[Observed]` | **ยาก** (Custom camera controller + Raycast + Cel/Outline + Particle flow) |
| **3D Callout Pins (`svg.leaders` + `.callout`)** | ป้ายชื่ออุปกรณ์ (`BATTERY`, `SWITCH`, `BULB`) และป้ายค่าสด (`300 mA`, `29.8 cm`, `1.24 V`) ลอยชี้จุดบน 3 มิติ | ซ้อนทับบน `#stage` (`Desktop` & `Mobile` และในบทเรียนตัวอย่าง) `[Observed]` | คำนวณตำแหน่ง project 3D→2D ทุกเฟรมใน `onFrame` (`fC.update(e)`), คลิกเพื่อโฟกัสชิ้นส่วนนั้น; ซ่อน/ปรับตำแหน่งอัตโนมัติเมื่อทับปุ่มมุมกล้อง `[Observed]` | **กลาง–ยาก** (3D-to-2D projection + collision avoidance กับ HUD) |
| **Camera Control Dock** (`Turn left`, `Turn right`, `Zoom out`, `Zoom in`, `Compass / Reset view`, `View from above`) | ควบคุมมุมกล้อง 3 มิติสำหรับผู้ไม่ถนัดคีย์บอร์ด/เมาส์ และสลับมุมมอง Top-down (`T`) | ลอยอยู่ด้านล่างกึ่งกลางของ 3D Stage `[Observed]` | `click` เรียก `controls` ของ stage; เข็มทิศ `.compass-needle` หมุนตาม `view.azimuth` ในทุกเฟรม `[Observed]` | **กลาง** |
| **Right Knowledge & Inspector Panel** (แท็บ `OVERVIEW`, `COMPONENTS`, `CIRCUIT`, `MATHS`) | ศูนย์รวมคำอธิบาย ผังวงจร และตัวปรับแต่งค่าอุปกรณ์ของบทเรียน | คอลัมน์ขวาบน Desktop / ด้านล่าง Carousel บน Mobile `[Observed]` | `role="tab"` สลับเนื้อหา; ในแท็บ `CIRCUIT` มีปุ่ม `Power off/on`, `Put the values back` (reset), `Open the circuit larger` (เปิด Modal) `[Observed]` | **กลาง** |
| **Interactive SVG Schematic (`svg.schematic`)** | แผนภาพวงจรไฟฟ้าแบบเวกเตอร์ที่แสดงค่ากระแส/แรงดันสดและคลิกเลือกชิ้นส่วนได้ | ภายในแท็บ `CIRCUIT` และใน Modal ขยายใหญ่ `[Observed]` | ชิ้นส่วนที่แก้ค่าได้มีกรอบไฮไลต์สีฟ้า (`g[role="button"]`), คลิกแล้วสลับสถานะ (เช่น เปิด/ปิดสวิตช์) หรือเปิด Part Inspector ด้านล่าง `[Observed]` | **กลาง–ยาก** (ต้องซิงก์สถานะกับ solver และแปลชื่อชิ้นส่วนตามภาษา) |
| **Part Inspector Card** (Segmented pills `Small/Medium/Large`, `1 kΩ/10 kΩ/47 kΩ`, `toggle`, `range`, `knob`, `press`) | ปรับพารามิเตอร์ของอุปกรณ์ที่เลือก (ความต้านทาน ความจุ สวิตช์ แรงดัน ฯลฯ) | ครึ่งล่างของแท็บ `CIRCUIT` (หรือแถวลอยเมื่อคลิกบน 3D) `[Observed]` | รองรับ control หลายชนิด (`choice`, `toggle`, `swatch`, `range`, `switch`, `set`, `knob`, `press`) ยิง `onParam(key, val)` ไปคำนวณวงจรใหม่ทันที `[Observed]` | **กลาง** |
| **Live Chart Card (`.chart-card`)** | แสดงกราฟเวลาจริง (`WATER IN THE TANK`, `CAPACITOR VOLTAGE`), กราฟ X-Y หรือ Truth Table | มุมขวาล่างของ 3D Stage (เฉพาะบทที่มีกราฟ เช่น `#cap-tank`, `#astable`) `[Observed]` | มีปุ่มพับเก็บ (`Fold the chart away`) และตัวจับมุมซ้ายบน (`Resize the chart`, ดับเบิลคลิกคืนขนาดเดิม) วาดใหม่เป็น SVG แบบ real-time `[Observed]` | **กลาง** |
| **Circuit & Breadboard Modal (`role="dialog"`)** | หน้าต่างขยายใหญ่สลับดูได้ทั้ง **Diagram** และ **Breadboard** (พร้อมจุดเรืองแสงแสดงระดับสัญญาณ `.bv-glow`) | เปิดจากปุ่ม `Open the circuit larger` `[Observed]` | มีแท็บ `Diagram` / `Breadboard`, ปุ่ม `See through the parts` (X-ray), `Zoom in/out`, `Show all of it` และ `requestAnimationFrame` อัปเดตความสว่าง `.bv-glow` `[Observed]` | **ยาก** (ต้องมีพิกัด Breadboard layout และไฮไลต์ขาอุปกรณ์ทุกบท) |
| **Bottom Lesson Carousel & Chapter Picker** | เลือกหมวดบทเรียน (10 หมวด) และเลื่อนเลือกบทเรียนย่อยพร้อมปุ่ม `Previous` / `Next` | แถบล่างสุดของหน้าจอ (`Desktop` & `Mobile`) `[Observed]` | Dropdown เปลี่ยนหมวด (`role="option"`), การ์ดบทเรียน (`li[role="button"]`) แสดง thumbnail ที่ pre-render ไว้ พร้อมลูกศรเลื่อนซ้าย/ขวา `[Observed]` | **กลาง** |

---

## D. รูปแบบ Visualization (Visualization Catalog)

| ชื่อ | แนวคิดที่สื่อ | วิธี render | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | Animation & Timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
|---|---|---|---|---|---|---|---|
| **1. หมวดวงจรและโมเดล 3 มิติ (3D Workbench Scenes)** | | | | | | | |
| **Illustrated 3D Circuit Bench** (`desktop-home.png`, `#astable`) | โครงสร้างทางกายภาพของอุปกรณ์ การต่อวงจร การไหลของกระแส และผลลัพธ์ (ไฟสว่าง, LED กะพริบ, อุปกรณ์ไหม้) | **WebGL2 (Three.js)**: `MeshToonMaterial` / `ShaderMaterial` + Inverted-hull ink outlines (`#1d2438`) + Procedural `CanvasTexture` | ผลลัพธ์จาก `solve()` / `step(dt)` (แรงดันโหนด, กระแสแต่ละสาขา, สถานะ LED/หลอดไฟ) | Pan, Rotate (Q/E), Zoom, คลิก/ดับเบิลคลิกชิ้นส่วน (`Raycaster`), Toggle สวิตช์/แหล่งจ่าย | `requestAnimationFrame` 60fps; ความสว่างหลอด/LED และสีหน้าจอมัลติมิเตอร์เปลี่ยนแบบ continuous | ชนิด/ค่าอุปกรณ์, Power On/Off, แรงดันแหล่งจ่าย, สวิตช์/ปุ่มกด | สร้าง Helper factory สำหรับชิ้นส่วนอิเล็กทรอนิกส์มาตรฐาน (Resistor ที่วาดแถบสีบน CanvasTexture ตามค่าโอห์มอัตโนมัติ) พร้อม Inverted-hull outline material เดียวใช้ร่วมกัน |
| **Animated Current Flow Particles** (`desktop-home.png`) | ทิศทางและความเร็วของกระแสไฟฟ้าในแต่ละเส้นทางของวงจร | **WebGL2 (`InstancedMesh`)**: เรนเดอร์รูปทรง `chevrons`, `arrows` และเม็ดกลมมีขอบ (`inked`) วิ่งตามเส้นโค้งของสายไฟ | ค่ากระแส (`mA` / `A`) และทิศทางจาก circuit solver | เปิด/ปิดการแสดงการไหลได้ใน Settings (`flow` toggle) | ความเร็วในการเคลื่อนที่ตามพารามิเตอร์ `t` บน Spline curve แปรผันตามขนาดกระแส; หยุดนิ่งเมื่อวงจรเปิด | เปิด/ปิดสวิตช์, เปลี่ยนค่า R/V เพื่อดูความเร็วเม็ดกระแสเปลี่ยนตามกฎของโอห์ม | ใช้ `CatmullRomCurve3` + `InstancedMesh` อัปเดต instance matrix ตามระยะทางสะสม `phase += current * dt` และเช็ก setting `reducedMotion` |
| **3D Physical Analogy Models** (`#cap-tank`) | เปรียบเทียบแนวคิดไฟฟ้าที่เป็นนามธรรม (ความจุไฟฟ้า $C$ และความต้านทาน $R$) กับระบบที่มองเห็นได้ (แท็งก์น้ำและท่อ) | **WebGL2 (Three.js)**: ทรงกระบอกใส + น้ำกึ่งโปร่งใส + สเกลวัดความสูง (`CanvasTexture`) + วงแหวนอ้างอิงสีแดง | สมการอนุพันธ์/exponential ของ $V_C(t)$ แปลงเป็นระดับน้ำ `0–30 cm` | คลิกเปิดก๊อก (`TAP`), กดปุ่มระบายน้ำ (`DRAIN`), เปลี่ยนขนาดแท็งก์ (`Small`/`Medium`/`Large`) หรือขนาดท่อ | ระดับน้ำในแท็งก์ขึ้น-ลงตามค่า $\tau = R \cdot C$ แบบเรียลไทม์ (`step(dt)`) | ขนาดแท็งก์ ($C$), ความแคบท่อ ($R$), สถานะก๊อก/ท่อระบาย | แยก Scene module สำหรับบทเรียนอุปมาออกจาก Circuit mesh ทั่วไป แต่ยังคงผูกเข้ากับ `solve()` และ `live` state interface เดียวกัน |
| **2. หมวดแผนภาพ 2 มิติและตัวชี้ตำแหน่ง (2D Schematic & Overlays)** | | | | | | | |
| **Interactive SVG Schematic** (`desktop-home.png`, `#cap-tank`, `#astable`) | มาตรฐานสัญลักษณ์อิเล็กทรอนิกส์ (IEC/ANSI) และการเชื่อมโยงระหว่างสัญลักษณ์กับชิ้นส่วนจริง | **Inline SVG** สร้างแบบ declarative ต่อบทเรียน พร้อม `<g role="button">` บนชิ้นส่วนที่ปรับค่าได้ | สถานะวงจรปัจจุบัน, ค่าที่วัดได้ (`300 mA`, `1.21 V`), และชิ้นส่วนที่ถูกเลือก (`selected`) | คลิกชิ้นส่วนบนผังเพื่อเปิด Part Inspector หรือสลับสถานะ; Hover แสดงกรอบเน้น | CSS transitions เมื่อเปลี่ยน state (`is-on`, `selected`) | กดเปิด/ปิด Power, คลิกอุปกรณ์เพื่อเปลี่ยนค่า | เก็บผังเป็น data/template function ที่รับ `state` ปัจจุบันแล้ว render SVG พร้อม `data-part` bindings |
| **Breadboard Interactive Diagram** (`role="dialog"` mode `Breadboard`) | การแปลงผังวงจร (Schematic) ให้เป็นการต่อสายจริงบนรางและคอลัมน์ของ Breadboard | **Inline SVG** (`.bv-part`, `.bv-glow`) ซ้อน Layer อุปกรณ์ สายจัมเปอร์ และแถบโลหะด้านใน | ระดับสัญญาณ/ความสว่าง (`.bv-glow` opacity `0..1`) และตำแหน่งรู Breadboard (`Oc(col, row)`) | สลับ Tab `Diagram`/`Breadboard`, ซูม/แพน, เปิดโหมด X-ray (`See through the parts`), คลิกชิ้นส่วน | `requestAnimationFrame` อัปเดตค่า `opacity` ของ `.bv-glow` แบบต่อเนื่อง | มุมมอง X-ray (เห็นรางโลหะภายใน), ซูม, เลือกชิ้นส่วน | สร้าง Grid coordinate helper (`col`, `row`) เพื่อให้ทั้ง 3D Breadboard และ 2D Breadboard SVG อ้างอิงตำแหน่งรูเดียวกัน |
| **3D-Projected Callout Leaders** (`svg.leaders`) | การจับคู่คำศัพท์/ค่าที่วัดได้เข้ากับตำแหน่งจริงบนโต๊ะทดลอง 3 มิติ | **HTML Pill + SVG Leader Lines** คำนวณพิกัด 2D จากตำแหน่ง Anchor 3 มิติ | ตำแหน่ง World 3D ของ component + ค่าที่อ่านได้ (`300 mA`, `29.8 cm`, `1.24 V`) | คลิกป้ายเพื่อโฟกัสกล้องไปยังอุปกรณ์ชิ้นนั้น; เปิด/ปิดป้ายชื่อได้ใน Settings (`labels`) | อัปเดตทุกเฟรมใน `onFrame` พร้อมซ่อนอัตโนมัติเมื่อล้น/บัง HUD (`blockers()`) | ตั้งค่าแสดง/ซ่อนป้าย (`labels`) | ใช้ `Vector3.project(camera)` ร่วมกับ Bounding-box repulsion/avoidance ของ UI panels |
| **3. หมวดกราฟและตารางวิเคราะห์ (Charts & Telemetry)** | | | | | | | |
| **Live Time-Series & Waveform Chart** (`#cap-tank`, `#astable`) | พฤติกรรมของสัญญาณตามเวลา (RC charging curve `63% · after one τ`, การสวิงของ 555 timer ระหว่าง `1/3`–`2/3` Vcc) | **Dynamic SVG** (`hc()` ใน `.chart-card`) พร้อมเส้นประ reference threshold และแกนเวลา `-10 s` ถึง `now` | Buffer จุดข้อมูล `(t, v)` ที่บันทึกใน `live` state ระหว่าง `step(dt)` | ลากมุมเพื่อปรับขนาด (`Resize`), ดับเบิลคลิกคืนขนาดเดิม, กดพับเก็บ (`Fold`) | วาดเส้น `<path>` ใหม่ตาม time-window ล่าสุดในทุก step ของ simulation | เปลี่ยนค่า R, C, สวิตช์ เพื่อสังเกตรูปคลื่น/ความชันเปลี่ยนทันที | ใช้ Circular buffer เก็บ history ~10 วินาที แล้ว render เป็น SVG polyline ที่ scale ตามขนาดกล่อง `.chart-card` |
| **X-Y Transfer Curve & Live Truth Table** (พบใน bundle: `gc`, `_c`) | ความสัมพันธ์อินพุต-เอาต์พุต (เช่น I-V curve ของไดโอด/ตัวต้านทาน) และตารางความจริงของ Logic Gates | **Dynamic SVG** (`gc()` วาดเส้นโค้ง + จุดทำงานปัจจุบัน; `_c()` วาดตาราง Grid + ไฮไลต์แถวที่ตรงกับอินพุตปัจจุบัน `now`) | จุด `[x, y]` ปัจจุบัน หรือสถานะบิตอินพุต/เอาต์พุตของวงจรดิจิทัล | คลิกสวิตช์/ปุ่มอินพุตเพื่อดูจุดบนกราฟ X-Y หรือแถวไฮไลต์ใน Truth Table เลื่อนตาม | อัปเดตทันทีเมื่อพารามิเตอร์หรืออินพุตเปลี่ยน | อินพุตลอจิก (0/1), แรงดัน/ความสว่าง/อุณหภูมิเซนเซอร์ | ออกแบบ Chart widget เดียวที่รับ config `kind: 'time' | 'xy' | 'truth'` เพื่อรองรับทุกบทเรียน |

---

## E. ทรัพยากรที่ต้องเตรียม (Resource Requirements)

- **3D Models & Textures**:
  - เว็บต้นฉบับ **ไม่ใช้ไฟล์โมเดล 3 มิติภายนอก (`.glb`/`.gltf`)** `[Observed]` แต่สร้างโมเดลทั้งหมดด้วย Procedural Geometry ของ Three.js และวาดลวดลาย (เช่น แถบสีตัวต้านทาน, หน้าปัดมิเตอร์, สเกลถังน้ำ, ข้อความบนแบตเตอรี่) ลงบน Offscreen 2D Canvas (`CanvasTexture` ขนาด `128×128`, `300×150`, `1024×512` ที่พบใน `canvasContextsCaptured`) `[Observed]`
  - **วิธีสร้างทดแทนเมื่อไม่มีของจริง**: เขียนชุด Procedural Component Builders ด้วย Three.js Primitives (Cylinder, Box, Lathe, TubeGeometry สำหรับสายไฟโค้ง, ExtrudeGeometry สำหรับขอบโค้ง) และ helper ฟังก์ชันสร้าง `CanvasTexture` สำหรับฉลาก/แถบสี หรือหากต้องการความเร็วในการพัฒนา สามารถใช้โมเดล `.glb` low-poly (เช่น KiCad STEP/VRML แปลงเป็น GLB ผ่าน Blender) แล้วสวม Toon/Outline shader ทับได้ `[Inferred]`
- **Fonts**:
  - ใช้ 3 ฟอนต์หลักฝังเป็น base64 WOFF2 ใน CSS (`fonts-latin-D09RdYjp.css`, `210,855` bytes decoded): **Barlow** (400, 600), **Barlow Semi Condensed** (500, 600, 700) และ **JetBrains Mono** (400, 500) `[Observed]`
  - **วิธีสร้างทดแทน**: ทั้ง 3 ฟอนต์เป็นโอเพนซอร์ส (SIL Open Font License) บน Google Fonts / `@fontsource` สามารถนำมาใช้งานได้ฟรีโดยตรง `[Inferred]`
- **Icons & SVG Graphics**:
  - ไอคอน UI, โลโก้รูปตัวต้านทานในหกเหลี่ยม (`.brand-logo`), ลาย PCB background (`svg.traces`), สัญลักษณ์วงจร และภาพ Breadboard ทั้งหมดเป็น Inline SVG ขนาดเล็กที่เขียนเฉพาะ `[Observed]`
  - **วิธีสร้างทดแทน**: ใช้ Lucide Icons สำหรับไอคอน UI ทั่วไป และสร้างชุด SVG Symbol มาตรฐานสำหรับอุปกรณ์อิเล็กทรอนิกส์ (Resistor, Capacitor, Diode, LED, BJT, Op-Amp, IC, Switch, Battery) `[Inferred]`
- **Audio**:
  - ไม่มีไฟล์เสียง `.mp3`/`.wav` โหลดผ่านเครือข่าย `[Observed]` เสียงในบทเรียน 555 Tone generator สร้างสดด้วย **Web Audio API** (`OscillatorNode` ชนิด `square` + `GainNode`) `[Observed]`
  - **วิธีสร้างทดแทน**: เขียน wrapper `AudioContext` สร้างคลื่นสี่เหลี่ยมพร้อม soft gain envelope (`setTargetAtTime`) และ event listener `visibilitychange` เพื่อตัดเสียงเมื่อเปลี่ยนแท็บ `[Observed]`
- **WASM / Workers / API Keys / Env**:
  - **ไม่ใช้ WASM**, **ไม่ใช้ Web Workers**, **ไม่ต้องใช้ API keys หรือ Backend database** — ทำงานแบบ Pure Client-side 100% `[Observed]`
  - **HTTP Headers**: ไม่ต้องการ `COOP`/`COEP` (`Cross-Origin-Opener-Policy` / `Cross-Origin-Embedder-Policy`) `[Observed]` จาก response headers ของ Vercel
- **Browser Requirements**:
  - ต้องรองรับ **WebGL2** (เพื่อเรนเดอร์โต๊ะ 3 มิติ; หากไม่มีจะแสดง fallback `.stage-note`), **Web Audio API** (สำหรับบทเรียนเสียง), **ResizeObserver** และ `localStorage` `[Observed]`
- **ประมาณขนาด Bundle และ Performance**:
  - ขนาดโหลดเริ่มต้นรวม: HTML (`~119 KB` uncompressed) + Main JS (`699 KB` decoded / `226 KB` transfer) + Three.js chunk (`584 KB` decoded / `150 KB` transfer) + Fonts CSS (`211 KB` decoded / `157 KB` transfer) ≈ **~533 KB transfer** (หรือ ~1.6 MB uncompressed) `[Observed]`
  - **จุดคอขวดด้าน Performance ที่พบจริง**: หน้า Loader มีขั้นตอน "Drawing the lessons · 1 / 68" เพื่อ Pre-render thumbnail ของทั้ง 68 บทเรียนตั้งแต่เปิดเว็บ ซึ่งบน software WebGL (เช่น headless SwiftShader) ใช้เวลาเกิน timeout `20 วินาที` (`cw = 2e4`) `[Observed]` — หากสร้างซ้ำควรเปลี่ยนเป็น lazy-render thumbnail เฉพาะหมวดที่เปิดหรือใช้ภาพ static/SVG pre-baked แทนเพื่อลดเวลา First Interactive

---

## F. ข้อมูลสำหรับสร้างซ้ำ

### โครงสร้างโปรเจกต์ขั้นต่ำที่แนะนำ
```text
src/
├── main.ts                  # Bootstrap, loader, routing (hash/path), keyboard shortcuts
├── state/
│   ├── store.ts             # Active lesson, power, params, live buffer, localStorage persistence
│   └── i18n.ts              # Dictionary loader + unit-aware number highlighting
├── curriculum/
│   ├── categories.ts        # 10 chapters metadata (id, title, lesson ids)
│   └── lessons/*.ts         # 68 lesson definitions (3D scene spec, schematic, params, solve, step, maths)
├── simulation/
│   ├── solver.ts            # DC/steady-state & transient step() math helpers (RC, 555, BJT, OpAmp)
│   └── audio.ts             # Web Audio API square-wave tone generator
├── three/
│   ├── stage.ts             # WebGL2 renderer, custom isometric/orbit camera, Raycaster, resize
│   ├── materials.ts         # Cel-shading + inverted-hull ink outline materials + CanvasTexture helpers
│   ├── particles.ts         # InstancedMesh current flow along wire splines
│   └── parts/*.ts           # Procedural 3D builders (resistor, LED, battery, breadboard, IC, tank, meter)
└── ui/
    ├── shell.ts             # Sidebar/bottom-bar, header progress, lesson carousel
    ├── panel.ts             # Tabs (Overview, Components, Circuit, Maths) + Part Inspector controls
    ├── schematic.ts         # Interactive SVG schematic + clickable part highlights
    ├── breadboardModal.ts   # Fullscreen Diagram/Breadboard modal + X-ray + .bv-glow loop
    ├── chartCard.ts         # Resizable/foldable SVG chart (time-series, XY, truth table)
    └── callouts.ts          # 3D-to-2D projected labels with HUD collision avoidance
```

### ลำดับการสร้างที่แนะนำ
1. **Core 3D Stage & Cel/Outline Pipeline**: ตั้งค่า Three.js `WebGLRenderer`, กล้อง + pan/rotate/zoom + `Raycaster` และ Material มาตรฐานแบบ Toon + ขอบหมึกสีกรมท่า (`#1d2438`) พร้อมระบบหลีกเลี่ยง UI (`blockers`) สำหรับป้ายลอย
2. **Procedural Parts & Wire Flow System**: สร้างคลังอุปกรณ์ 3 มิติพื้นฐาน (Battery, Switch, Resistor พร้อมแถบสี dynamic, LED มีแสง glow, Wire splines + `InstancedMesh` เม็ดกระแส) และระบบ Breadboard coordinate grid
3. **Lesson Schema & Circuit Solver**: ออกแบบโครงสร้างข้อมูลบทเรียน 1 ชิ้นให้จบใน config เดียว (รายการชิ้นส่วน 3 มิติ + พารามิเตอร์ `params` + ฟังก์ชัน `solve()`/`step()` + `schematic` + `chart` + `maths`)
4. **Synced 2D UI (Schematic, Inspector, Live Chart)**: สร้างตัวแสดงผล SVG Schematic ที่คลิกแล้ว sync กับ 3D selection, Part Inspector controls (`choice`, `toggle`, `range`, `knob`) และ `.chart-card` (time/XY/truth)
5. **Breadboard Modal, Audio & Progress/i18n**: เพิ่มหน้าต่าง Diagram/Breadboard X-ray, Web Audio tone generator, `localStorage` persistence และระบบ thumbnail caching (แนะนำให้ทำแบบ lazy แทนการ pre-render 68 ฉากพร้อมกันตอนเปิดเว็บ)

### ความเสี่ยง / จุดซับซ้อนที่สุด
1. **การ Sync พิกัดและสถานะระหว่าง 3 มิติ ↔ Schematic ↔ Breadboard**: อุปกรณ์ทุกชิ้นต้องแชร์ ID และค่าพารามิเตอร์เดียวกันทั้งใน Mesh 3 มิติ, จุดคลิกบน SVG Schematic, และรูบน Breadboard SVG `[Observed]` / `[Inferred]`
2. **การวาด Procedural 3D Geometry + Ink Outlines ให้ดูเป็นภาพวาด 2D แต่หมุนได้จริง**: ต้องคุมน้ำหนักเส้นขอบ (`inkGeo` scale) และโทนสี/เงาไม่ให้เส้นแตกหรือซ้อนกันเมื่อซูมเข้า-ออก `[Inferred]`
3. **Transient Simulation Stability (เช่น RC / 555 Timer)**: การจำลองวงจรที่มี feedback และเวลา (`step(dt)`) ต้องจัดการ `dt` clamping และ hysteresis thresholds ให้กราฟไม่แกว่งผิดเพี้ยนเมื่อเฟรมเรตตก (ดังที่เห็นใน `#astable` เมื่อรันบน software WebGL รูปคลื่นจะดูเป็นหยักหยาบขึ้นตาม `dt`) `[Observed]`
4. **Startup Blocking ของ Thumbnail Pre-rendering**: การวาดรูปตัวอย่างทั้ง 68 บทเรียนตอนเปิดหน้าแรกอาจทำให้เครื่องสเปกต่ำติดหน้า Loader นานถึงขีดจำกัด `20 วินาที` `[Observed]`

### ระดับความยากรวม
- **สูง (High / 8.5–9 เต็ม 10)** — แม้ไม่มี backend หรือ WASM แต่ความซับซ้อนอยู่ที่ **ระบบ Procedural 3D + Custom Toon/Outline Rendering**, **ตัวจำลองวงจร + อนิเมชันเวลาจริง**, **ผังวงจร + Breadboard SVG แบบโต้ตอบครบ 68 บทเรียน**, และ **กลไกเชื่อมโยงข้อมูลทุกหน้าต่างเข้าด้วยกันอย่างแนบเนียน** `[Inferred]`

---

## G. ภาคผนวก

### URLs ที่เปิดดู
1. หน้าหลัก (บทเรียนเริ่มต้น `1. OPEN & CLOSED`): `https://electronics-101-six.vercel.app/` `[Observed]`
2. บทเรียนตัวอย่างที่ 1 (`Like a water tank`): `https://electronics-101-six.vercel.app/#cap-tank` (redirect ผ่าน `history.replaceState` เป็น `/cap-tank`) `[Observed]`
3. บทเรียนตัวอย่างที่ 2 (`Flasher and duty cycle`): `https://electronics-101-six.vercel.app/#astable` (redirect ผ่าน `history.replaceState` เป็น `/astable`) `[Observed]`

### Evidence และ Screenshots ที่เก็บไว้ (`interactive-learning-skills/analysis/evidence/electronics-101/`)
- `desktop-home.png` (1440×900, หน้าหลักหลังโหลดสมบูรณ์)
- `mobile-home.png` (390×844, DPR 2, หน้าหลักบนมือถือพร้อม Bottom Tab Bar)
- `lesson-desktop-home.png` (1440×900, บทเรียน `#cap-tank` พร้อมอุปมาแท็งก์น้ำ 3 มิติและกราฟ `WATER IN THE TANK`)
- `lesson2-desktop-home.png` (1440×900, บทเรียน `#astable` พร้อม Breadboard 555 Timer, มัลติมิเตอร์ และกราฟ `CAPACITOR VOLTAGE`)
- `telemetry.json`, `lesson-telemetry.json`, `lesson2-telemetry.json`
- `network-resources.json`, `lesson-network-resources.json`, `lesson2-network-resources.json`

### รายการ Network Resources สำคัญ (หน้าหลักหลังโหลดครบ 22 วินาที)
| Resource | Type | Transfer / Decoded Size | หมายเหตุ |
|---|---|---|---|
| `https://electronics-101-six.vercel.app/` | Document (`text/html`) | 420 B transfer (`118,813` B via `content-length`) | Shell HTML + inline styles/SVGs `[Observed]` |
| `/assets/index-D5regKeS.js` | Script (`application/javascript`) | 225,738 B / 699,141 B | App shell, UI, 68 lessons data, solver, WebAudio `[Observed]` |
| `/assets/three-D4ynir_D.js` | Script (`application/javascript`) | 149,711 B / 584,442 B | Three.js engine chunk `[Observed]` |
| `/assets/fonts-latin-D09RdYjp.css` | Stylesheet (`text/css`) | 157,439 B / 210,855 B | Embedded base64 `woff2` (Barlow, Barlow Semi Condensed, JetBrains Mono) `[Observed]` |

### ข้อจำกัด / Unknowns
- `[Unknown]` **เวอร์ชันที่แน่นอนของ Three.js**: ตัวแปร `REVISION` ใน `three-D4ynir_D.js` ถูก tree-shake/minify ออกจึงไม่พบเลขเวอร์ชันที่ชัดเจน `[Observed]`
- `[Unknown]` **พฤติกรรมเสียงจริงของบทเรียน `#tone`**: ยังไม่ได้เปิดและคลิกโต้ตอบจริงบนหน้า `#tone` เพื่อวัดสัญญาณเสียงออกลำโพงโดยตรง แต่พบโค้ด `AudioContext` + `OscillatorNode` (`square`) ใน bundle แล้ว `[Observed]`
- `[Unknown]` **โครงสร้างภายในของ Modal Breadboard และแท็บ `MATHS` / `COMPONENTS` แบบเต็มหน้าจอ**: การตรวจสอบจาก screenshots เห็นเฉพาะแท็บ `CIRCUIT` ของ 3 หน้า (เนื่องจาก `inspect-site.mjs` ไม่ได้คลิกเปิด Modal หรือสลับแท็บ) ข้อมูลการทำงานของ `.bv-part` / `.bv-glow` และ `MATHS` จึงอ้างอิงจาก DOM telemetry และ bundle เป็นหลัก `[Observed]` / `[Inferred]`
