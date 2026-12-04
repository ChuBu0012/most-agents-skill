# รายงานวิเคราะห์เชิงลึก: ER-6 Terrain Explorer (`fable-rover`)

- **URL หลัก:** `https://fable-rover.vercel.app/` `[Observed]`
- **Slug:** `fable-rover` `[Observed]`
- **ชื่อเรื่อง:** `ER-6 Terrain Explorer — a rover that drives itself across Mars` `[Observed]`
- **วันที่ตรวจสอบ:** 2026-12-04 `[Observed]`

---

## A. ภาพรวมและแนวทางการสอน (Overview & Pedagogy)

### 1. ขอบเขตเนื้อหาและเป้าหมายการเรียนรู้
- **ประเภทเนื้อหา:** Interactive 3D Engineering Sheet & Physics Simulation ด้านวิศวกรรมยานสำรวจดาวเคราะห์ (Planetary Rover Engineering) `[Observed]` — ไม่ใช่บทเรียนแบบแบ่งหน้าหรือสไลด์ แต่เป็น **Single-Canvas Living Blueprint** ที่จำลองรถสำรวจ 6 ล้อ (ER-6) ให้ขับเคลื่อนอัตโนมัติหรือบังคับเองบนภูมิประเทศแบบ procedural 9 รูปแบบ (บนดาวอังคาร 8 แบบ และดวงจันทร์ 1 แบบ) `[Observed]`
- **แนวคิดหลักที่ถ่ายทอด:**
  1. **กลศาสตร์ช่วงล่าง Rocker-Bogie:** การเฉลี่ยแรงกดและมุมเอียงระหว่างล้อซ้าย-ขวาผ่าน Differential Bar Linkage เพื่อรักษาสมดุลตัวถังบนพื้นขรุขระโดยไม่ใช้สปริง `[Observed]`
  2. **การนำทางอัตโนมัติและการประเมินความเสี่ยง (Autonomous Hazard Mapping & Path Planning):** การสแกนภูมิประเทศด้วย LiDAR และโดรนลาดตระเวน (Scout Rotorcraft) เพื่อสร้างกริดประเมินความชัน/สิ่งกีดขวาง และวางเส้นทางหลีกเลี่ยงจุดอันตราย (No-Go / Rough zones) `[Observed]`
  3. **การออกแบบระบบพลังงานและความร้อน (Power & Thermal Balance):** ความสัมพันธ์ระหว่างเครื่องปฏิกรณ์นิวเคลียร์ (Fission-Stirling), แผงระบายความร้อน (Radiator Panels ที่ใช้สมการแผ่รังสีความร้อนแบบ Stefan-Boltzmann), แผงโซลาร์แบบม้วนกางเมื่อจอด (Roll-out Solar Wings), แบตเตอรี่ และภาระไฟส่องสว่างในเวลากลางคืน `[Observed]`
  4. **ปฏิสัมพันธ์ระหว่างแรงโน้มถ่วง ดิน และล้อ (Terramechanics):** ผลของค่าแรงโน้มถ่วง ($g$), แรงเสียดทาน ($\mu$), ความต้านทานการหมุน (rolling resistance) และการจมตัวของล้อ (sinkage) ต่อการลื่นไถล (slip), แรงยึดเกาะ (grip used) และระยะเผื่อการพลิกคว่ำ (tip margin) `[Observed]`

### 2. รูปแบบการสอนและกลไกกระตุ้นการสำรวจ (Guided Discovery)
- **Simulation-First Exploration:** ผู้เรียนเข้าสู่หน้ากระดาษเขียนแบบที่รถกำลังทำงานจริงทันที ไม่มีกำแพงข้อความยาวๆ แต่ใช้ **ความอยากรู้อยากเห็นเชิงวิศวกรรม** ผ่านการสลับสวิตช์ระบบ, การหมุนดูมุมต่างๆ, และการย้ายเป้าหมายด้วยการดับเบิลคลิกบนพื้น `[Observed]`
- **Guided Experiments ("THINGS TO TRY"):** ในหน้าต่าง `? HELP` มีโจทย์ชวนทดลองเชิงเหตุและผล (causal experiments) ที่ไม่ได้บอกคำตอบตรงๆ แต่ท้าให้ผู้เรียนสังเกตผลจากระบบจริง เช่น ลองเปลี่ยนพื้นเป็น Channel เพื่อดูรถหาทางลาดลง-ขึ้น, ส่ง Scout Rotorcraft ขึ้นสำรวจเนินทราย, ปิด LiDAR ตอนกลางคืนเพื่อดูบทบาทของ Floodlights, ปิด Reactor แล้วกาง Solar Wings เพื่อดูระบบเร่งเวลาข้ามวัน (time-lapse), หรือพับ Radiator Wings เพื่อสังเกตการลดกำลังผลิตของเครื่องปฏิกรณ์ `[Observed]`
- **Progressive Disclosure ผ่าน Blueprint Modes:** ข้อมูลเชิงลึกซ่อนอยู่ภายใต้โหมดเขียนแบบ เช่น ปุ่ม `LABELS [K]` เปิดป้ายชี้ส่วนประกอบหลัก 6 จุดพร้อมเส้นโยง, `HOVER HIGHLIGHT + SPEC [O]` แสดงสเปกเมื่อชี้ชิ้นส่วน, `EXPLODE [E]` แยกชิ้นส่วนประกอบ, และ `X-RAY` เผยโครงสร้างภายในที่ปกติถูกตัวถังบังไว้ `[Observed]`
- **Live Boot Sheet เป็นการสอนกลไกในตัว:** หน้าจอโหลดเริ่มต้นออกแบบเป็น "Plotting Sheet 1 of 2" ที่วาดเส้นโครงสร้างรถด้วย SVG stroke animation พร้อมแสดงลำดับการเตรียมระบบ 12 ขั้นตอน (ตั้งแต่โหลดโมดูล, สร้าง WebGL2 context, ประกอบช่วงล่าง, คำนวณ 6-DOF, ไปจนถึง compile shader 3 โหมด) ช่วยให้ผู้เรียนเข้าใจ pipeline การจำลองก่อนเข้าสู่หน้าหลัก `[Observed]`

---

## B. Tech Stack และสถาปัตยกรรม (Tech Stack & Architecture)

### 1. Stack หลักที่ตรวจพบ
- **Build Tool & Bundling:** Vite (single ES module bundle `index-IUeVgBPd.js` ขนาด ~800 KB decoded / ~226 KB transferred และ CSS `index-7r2T8rcX.css` ขนาด ~22.5 KB) `[Observed]`
- **UI Framework:** **Vanilla TypeScript / JavaScript** ล้วน — ไม่พบ React, Vue, Svelte, Tailwind CSS หรือ CSS-in-JS ใดๆ ใน bundle (`hasReactRootKey: false`, `hasVueApp: false`, `hasSvelteClass: false`, `hasTailwindIndicators: false`) ใช้ DOM querying/manipulation โดยตรงร่วมกับ CSS Grid และ CSS Custom Properties `[Observed]`
- **3D Graphics Engine:** **Three.js** (ถูก tree-shake และ minify รวมใน bundle เดียว) ทำงานบน **WebGL2** โดยใช้:
  - Main WebGLRenderer (`#gl`) พร้อม `ACESFilmicToneMapping` (toneMapping = 7), Shadow Map เปิดใช้งาน, และ `setScissorTest(true)` เพื่อคลิปพื้นที่วาดให้อยู่ภายในกรอบกระดาษเขียนแบบ (`#frame`) `[Observed]`
  - Secondary WebGLRenderer (`#mini`) สำหรับหน้าต่าง `ORTHOGRAPHIC // LIVE` ที่เรนเดอร์ซ้ำ 3 มุมกล้อง (`OrthographicCamera`: Front, Side, Top) ผ่าน `setViewport` และ `setScissor` `[Observed]`
  - `OrbitControls` สำหรับควบคุมมุมกล้องหลักและ smooth camera focus transition `[Observed]`
- **2D Canvas & Vector Graphics:**
  - **HTML5 Canvas 2D:** ใช้กับ widget `#susp` (ภาพตัดขวางช่วงล่าง Rocker-Bogie) และ `#loads` (กราฟแท่งแรงกดล้อ 6 ล้อ) รวมถึงคลาสสำหรับ `#nav` และ `#power` ที่ถูกคอมไพล์ไว้ใน bundle แต่ถูก comment ปิดไว้ใน HTML ปัจจุบัน `[Observed]`
  - **Dynamic SVG Overlay (`#overlay` & `#scalebar`):** สร้างด้วย `createElementNS("http://www.w3.org/2000/svg")` เพื่อวาดเส้นโยง callout (leader lines), เส้นบอกขนาด (dimension lines), แกนพิกัด 3D (triad), เป้าหมาย waypoint และสเกลบาร์ที่ปรับขนาดตามระยะซูมกล้องแบบ real-time `[Observed]`
- **Procedural Geometry & Shaders:**
  - **Zero external 3D/texture assets:** ไม่มีการโหลด `.glb`, `.gltf`, `.obj`, `.wasm`, รูปภาพพื้นผิวภายนอก หรือ Web Audio ใดๆ (`audioConstructed: false`, `workersCaptured: []`) `[Observed]`
  - ชิ้นส่วนตัวถังรถ, ล้อ, ช่วงล่าง, ก้อนหิน (`InstancedMesh`), รอยล้อ (tracks ribbon), ฝุ่น (point sprite `ShaderMaterial`), และพื้นภูมิประเทศ (heightfield vertex displacement ผ่าน `onBeforeCompile`) ล้วนสร้างด้วยโค้ดคณิตศาสตร์และ GLSL shader ทั้งหมด `[Observed]`
  - **Custom Material Mode Switcher:** เก็บตาราง material 3 โหมด (`shaded`, `line`, `xray`) + สถานะ `highlight` และ `interior` แยกทั้งสำหรับ mesh และ `LineSegments` (ขอบเส้น) `[Observed]`

### 2. สถาปัตยกรรม State, URL Sync และ Performance Governor
- **URL Query State Sync:** ใช้ `URLSearchParams` ซิงค์สถานะกับ address bar แบบ two-way ได้แก่ `?terrain=...&on=...&off=...&view=...&mode=...&hour=...&auto=...` (และรองรับ `?dpr=...` สำหรับล็อก pixel ratio) ทำให้คัดลอกลิงก์เพื่อแชร์สถานะฉากที่ตั้งค่าไว้ได้ทันที `[Observed]`
- **Adaptive DPR Resolution Governor:** ระบบตรวจวัด frame time อัตโนมัติ (มี grace period 4,000 ms หลังโหลด) หากเฟรมช้าจะลด `devicePixelRatio` ลงทีละ `0.25` (ต่ำสุด `min(1, maxDPR)`) และหากลื่นต่อเนื่อง 30 เฟรมจะลองขยับขึ้นทีละ `0.25` พร้อมปรับ `uScale` ของ particle shader ให้สัมพันธ์กัน `[Observed]`
- **Shader Warm-up Pipeline:** ตรวจสอบ extension `KHR_parallel_shader_compile` แล้ววนลูป compile ทั้ง 3 โหมด (`xray`, `line`, `shaded`) ล่วงหน้าด้วย `renderer.compileAsync` เพื่อลดอาการกระตุกเมื่อผู้ใช้กดสลับโหมดระหว่างใช้งาน `[Observed]`
- **Responsive Dual-Layout:** บนหน้าจอแคบ (`width <= 999px`) คอลัมน์ซ้าย-ขวาจะเปลี่ยนเป็น bottom drawers (`SYSTEMS` / `VEHICLE`) ควบคุมผ่าน `body[data-drawer]` และซ่อน widget ที่กินพื้นที่อย่าง callouts, orthographic live, scalebar และ view buttons `[Observed]`
- **Subsystems ที่ถูกปิดไว้ชั่วคราว (Feature-flagged via HTML comments):** ใน `index.html` พบโค้ด HTML ที่ถูก comment ออก 2 ส่วนคือ `#nav-card` (`NAV // HAZARD MAP + ROUTE N-03`) และ `#power-card` (`POWER // REACTOR + BATTERY P-05`) โดยใน JS bundle ยังมีโค้ดวาด canvas ทั้ง 2 ตัวนี้อยู่ครบและตรวจเช็กการมีอยู่ของ DOM element ก่อนวาด `[Observed]`

---

## C. รายการ UI Element (Element Inventory)

| Element | หน้าที่ | ตำแหน่ง/หน้าที่พบ | ทำงานอย่างไร (event/state) | ทำซ้ำได้ยากแค่ไหน |
|---|---|---|---|---|
| **Titlebar (`#titlebar`)** | แสดงรหัสแบบ (`DWG VX-226`), ชื่อมุมมองปัจจุบัน (`ISOMETRIC VIEW` ฯลฯ), เวอร์ชัน, หมายเลขแผ่น และปุ่ม `? HELP` | แถบบนสุดของทุกหน้าจอ (บนมือถือซ่อน cell ย่อยบางส่วน) | อัปเดต `#view-name` ตามการเลือก preset view หรือกล้อง; คลิก `? HELP` หรือกด `?` เปิด dialog `#help` | ง่าย |
| **Engineering Paper Frame (`#frame`, `#crease`, `#grain`)** | สร้างบรรยากาศกระดาษเขียนแบบที่มีกรอบสองชั้น รหัสกริด `1–6` / `A–D` รอยพับกระดาษ และ noise grain | ครอบเต็ม viewport (`position: fixed; inset: ...; pointer-events: none`) | วาด tick marks และตัวอักษรโซนแบบ dynamic ตามขนาดหน้าจอ; `#grain` ใช้ inline SVG `feTurbulence` data URI | ง่าย |
| **Boot Plotting Sheet (`#loader`)** | แสดงอนิเมชันวาดลายเส้นรถ ER-6 และความคืบหน้า 12 ขั้นตอนระหว่าง boot/warm-up | Overlay เต็มจอเมื่อเริ่มโหลด แล้ว fade out (`#loader.done`) เมื่อเสร็จ | อัปเดต DOM step list (`.run`, `.ok`, `.err`), ตัวจับเวลา `T+... S`, progress bar และ SVG `stroke-dashoffset` ตาม weight | กลาง |
| **Component Callouts (`#callouts`)** | รายการ 6 ชิ้นส่วนหลัก (`01 SENSOR SUITE` ถึง `06 UTILITY MOUNT`) พร้อมคำอธิบายย่อ | คอลัมน์ซ้ายบน (แสดงเมื่อเปิด `LABELS [K]`, ซ่อนบนมือถือ) | Hover/Click ที่รายการจะ highlight ชิ้นส่วน 3D และโฟกัสกล้องเข้าไปดูใกล้ๆ; กด `Esc` เพื่อถอยกลับ | กลาง |
| **Systems Toggles (`#toggles` ใน `SYSTEMS // CONTROL S-01`)** | สวิตช์เปิด-ปิด 7 ระบบของรถ: Reactor `[X]`, Radiator Panels `[R]`, Solar Wings `[P]`, LiDAR Scan `[L]`, Soil Imager `[I]`, Scout Rotorcraft `[U]`, Floodlights `[F]` | คอลัมน์ซ้าย (บนมือถืออยู่ใน drawer `SYSTEMS`) | คลิกหรือกดคีย์ลัดสลับ boolean state, อัปเดตสถานะข้อความสด (เช่น `6.0 kW`, `DEPLOYED`, `TAKEOFF`) และส่งผลต่อ 3D animation + ฟิสิกส์พลังงาน/การสำรวจ | กลาง–ยาก |
| **Drawing Show Segmented Controls (`#show-row`)** | สลับแสดงผล 5 Layer: `LABELS [K]`, `HAZARDS [H]`, `DIMS [M]`, `EXPLODE [E]`, `HOVER HIGHLIGHT + SPEC [O]` | การ์ด `S-01` คอลัมน์ซ้าย (ซ่อนปุ่ม `hover` บนอุปกรณ์ touch) | Multi-toggle buttons ที่อัปเดต `aria-pressed`, เปิด/ปิด SVG overlay, hazard grid บนพื้น, หรือค่า target explode interpolation | กลาง |
| **Render Mode Segmented (`#render-mode`)** | สลับสไตล์เรนเดอร์ 3D: `SHADED`, `LINE`, `X-RAY` (คีย์ลัด `V`) | การ์ด `S-01` คอลัมน์ซ้าย | สลับ material preset ของทั้งรถและก้อนหิน พร้อมเปิด visibility ของชิ้นส่วนภายใน (`setEnclosedVisible`) เมื่อเข้าโหมด `X-RAY` | ยาก |
| **Point Turn Action Button (`#point-turn`)** | สั่งให้รถหันล้อมุมเข้าสู่มุมหมุนรอบตัว แล้วหมุนรอบแกนกลาง 360° อยู่กับที่ (คีย์ลัด `T`) | การ์ด `S-01` คอลัมน์ซ้าย | เปลี่ยน state เครื่องจักรกลการขับเคลื่อนเข้าโหมด point-turn animation และแสดงสถานะ `.busy` บนปุ่มจนหมุนครบ | กลาง |
| **Live Orthographic Mini-Views (`#ortho-card`, `#mini`)** | แสดงมุมฉาย 3 ด้าน (`FRONT`, `SIDE`, `TOP`) แบบเรียลไทม์พร้อมตัวเลขมิติกว้าง/ยาว/สูง | คอลัมน์ซ้ายล่าง (ซ่อนบนมือถือและหน้าจอเตี้ย) | WebGLRenderer แยก render ลง `#mini` ด้วย `LINE` mode; `[Inferred]` คลิกที่ช่องมุมมองเพื่อสลับกล้องหลักได้ตาม attribute `data-view` | กลาง |
| **Vehicle Title Block & Specs (`#specs`)** | ตารางข้อมูลจำเพาะของรถ (Crew, Payload, Dimensions, Mass, Power, Max Speed) + Telemetry สด (`SITES VISITED`, `ODOMETER`) | คอลัมน์ขวาบน (บนมือถืออยู่ใน drawer `VEHICLE`) | ข้อมูลคงที่ดึงจาก spec constants ส่วน `SITES VISITED` และ `ODOMETER` อัปเดตแบบ live ด้วยสีส้ม `.live` | ง่าย |
| **Terrain Profile Selector (`#terrain-card`)** | Radio group เลือก 9 ภูมิประเทศ (`BOULDERS` ถึง `LUNAR 1/6 g`), Checkbox `AUTONOMOUS MODE [G]`, ปุ่ม `NEXT WAYPOINT [N]` และค่าสรุปฟิสิกส์พื้นผิว | คอลัมน์ขวา (บนมือถืออยู่ใน drawer `VEHICLE`) | เปลี่ยน profile ของ heightfield generator, ค่าแรงโน้มถ่วง, แรงเสียดทาน, การจมตัว, ความหนาแน่นหิน และรีเซ็ตการวางแผนเส้นทาง | ยาก |
| **Suspension Kinematics Panel (`#susp-card`)** | แสดงแผนภาพ 2D ช่วงล่าง Rocker-Bogie + readouts 10 ค่า (`ROCKER Δ`, `BOGIE L/R`, `PITCH`, `ROLL`, `SLIP`, `GRIP USED`, `TIP MARGIN`, `BELLY GAP`, `SOFT SOIL`) + กราฟแรงกดล้อ 6 ล้อ | คอลัมน์ขวาล่าง (ซ่อน `#loads` เมื่อความสูงจอ `<= 800px`) | วาดลง `#susp` และ `#loads` ทุกเฟรมจากผลแก้สมการสัมผัสพื้น 6 ล้อ เปลี่ยนสีตัวเลขเป็น `.warn` เมื่อค่าเข้าใกล้ขีดจำกัด | ยาก |
| **Footer Bar (`#footbar`)** | แสดงสเกล (`#scale-text` + SVG `#scalebar`), ปุ่มมุมกล้อง `VIEW` (`1–5`), ตัวปรับเวลาสุริยะ `SOL` (`-1H` / `+1H` หรือ `[` / `]`), และชุดควบคุม `DRIVE` (ปุ่มหยุด `■`, Throttle slider `-100..100`, ความเร็ว `KM/H`) | แถบล่างสุดของหน้าจอ (บนมือถือแสดงปุ่ม drawer `SYSTEMS`/`VEHICLE` แทนปุ่ม `VIEW` และซ่อน `#scalebar`) | Throttle slider (`<input type="range">`) และ `W/S/A/D` ขับรถเองโดยปิดโหมดอัตโนมัติอัตโนมัติ; `SOL` เปลี่ยนมุมดวงอาทิตย์, ความเข้มแสง ($W/m^2$) และฟิลเตอร์กลางคืน `#night` | กลาง |
| **3D Interactive Stage (`#gl`, `#stage`, `#tooltip`, `#warn`)** | พื้นที่ 3D หลักสำหรับ orbit/pan/zoom, ชี้ตรวจสเปกชิ้นส่วน, คลิกดูรายละเอียด, หรือดับเบิลคลิกพื้นเพื่อส่งรถไปยังจุดนั้น | พื้นที่กลางหน้าจอเต็มความสูง | Pointer events ควบคุม `OrbitControls`, `Raycaster` ชี้ชิ้นส่วนแสดง `#tooltip` และ highlight, ดับเบิลคลิกพื้นคำนวณจุดตัดกับ heightfield แล้วสั่งวาง waypoint ใหม่; `#warn` กะพริบเตือนเมื่อเกิดเงื่อนไขอันตราย | ยาก |
| **Help & Context Lost Modals (`#help`, `#lost`)** | หน้าต่างคู่มือคีย์บอร์ด/touch + โจทย์ทดลอง และหน้าต่างแจ้งเตือนเมื่อ WebGL context หลุด | Overlay กลางหน้าจอ (ซ่อนด้วย `[hidden]`) | Toggle ผ่านปุ่ม `? HELP` / ปุ่ม `CLOSE ✕` / คีย์ `?` หรือ event `webglcontextlost` | ง่าย |

---

## D. รูปแบบ Visualization (Visualization Catalog)

### หมวด 1: 3D Procedural Environment & Vehicle Rendering

| ชื่อ | แนวคิดที่สื่อ | วิธี render | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
|---|---|---|---|---|---|---|---|
| **Procedural Planetary Terrain + Contour Lines** | ลักษณะภูมิประเทศดาวอังคาร/ดวงจันทร์ 9 รูปแบบ พร้อมเส้นชั้นความสูง | WebGL2 (`MeshStandardMaterial` + `onBeforeCompile` vertex displacement & custom fragment contour/scan shader) | พารามิเตอร์แต่ละ profile: `base`, `rock`, `ripple`, `dune`, `crater`, `terrace`, `poly`, `yardang`, `channel`, `bank`, `soft`, `tint`, `contour` | ดับเบิลคลิกพื้นเพื่อส่งรถไปจุดนั้น; ซูม/หมุนดูความชัน | เคลื่อนที่สัมพันธ์กับตำแหน่งรถ (`uCenter`, `uRover`) พร้อม fade ขอบสนาม (`uFade`) | เลือก 1 ใน 9 Terrain Profiles; เปิด/ปิดการแสดงผล `HAZARDS` | ใช้ Vertex Shader คำนวณความสูง (FBM + analytical features) หรือ bake height texture ขนาดย่อมแล้วใช้ `fwidth()` วาดเส้น contour ใน fragment shader |
| **Multi-Mode 3D Vehicle (`SHADED` / `LINE` / `X-RAY`)** | โครงสร้างภายนอกและระบบกลไกภายในของรถสำรวจ 6 ล้อ | WebGL2 (`Mesh` + `LineSegments` คู่ขนาน พร้อม material table 3 โหมด) | โครงสร้างชิ้นส่วนแบบ hierarchical (Chassis, Mast, Cabin, Interior, Payload, Reactor, Radiators, Solar Wings, Rocker-Bogie L/R, 6 Wheels, Scout) | สลับโหมด `SHADED`/`LINE`/`X-RAY`; Hover ชิ้นส่วน; คลิกโฟกัสชิ้นส่วน; เปิด `EXPLODE` | Transition ค่า explode factor และความเข้มแสงหลอดไฟแบบ smooth lerp ใน render loop | Render Mode (3 แบบ), Explode (On/Off), Hover Spec, Part Focus | สร้างกลุ่มชิ้นส่วนแยก `interior` flag ไว้ตั้งแต่โมเดลแรก และผูกคู่ `EdgesGeometry` สำหรับแต่ละ part เพื่อให้สลับเป็นโหมดลายเส้นหรือ X-ray ได้ทันที |
| **Instanced Boulders + Procedural Outlines** | ก้อนหินและสิ่งกีดขวางบนพื้นผิวที่รถต้องหลบหรือปีนข้าม | WebGL2 (`InstancedMesh` สองชั้น: ตัวหินแบบ flat-shaded และชั้น outline ขยายตาม normal `side: BackSide`) | `seed`, ขนาดและตำแหน่งกระจายรอบสนามจาก terrain profile | เป็นอุปสรรคจริงที่ส่งผลต่อการคำนวณ hazard และ heightfield | อัปเดต fade in/out ตามระยะห่างจากรถ (`uFade`, `uFadeIn`) | เปลี่ยนตาม Terrain Profile | ใช้ technique Inverted-Hull Outline ใน `onBeforeCompile` (`transformed += normalize(position) * 0.045`) บน `InstancedMesh` ที่แชร์ `instanceMatrix` เพื่อประหยัด draw call |
| **Wheel Tracks & Dust Plumes** | รอยล้อที่กดทับบนดินและความฟุ้งของฝุ่นตามชนิดดินและแรงโน้มถ่วง | WebGL2 (Ribbon geometry `ShaderMaterial` สำหรับรอยล้อ + `Points` sprite shader สำหรับฝุ่น) | ความเร็วรถ, `slip`, ค่า `tracks` และ `dust` ของภูมิประเทศปัจจุบัน | สังเกตได้ชัดเจนเมื่อขับผ่าน Dunes, Salt Flat หรือ Lunar 1/6 g | สร้าง vertex รอยล้อต่อเนื่องตามการเคลื่อนที่และจางหายตามอายุ (`aAge`); อนุภาคฝุ่นลอยและจางด้วย `aAlpha` | Terrain Profile, ความเร็ว/การเลี้ยว (Manual/Auto) | ใช้ ring buffer geometry สำหรับรอยล้อและ point pool สำหรับฝุ่น โดยส่ง `uScale` ที่ปรับตาม viewport height และ DPR |

### หมวด 2: Autonomous Sensing & Engineering Overlays

| ชื่อ | แนวคิดที่สื่อ | วิธี render | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
|---|---|---|---|---|---|---|---|
| **LiDAR Scan Sweep & Hazard Grid Overlay** | วิธีที่รถรับรู้สภาพแวดล้อมและจำแนกพื้นที่อันตราย (Rough / No-Go) | WebGL2 (Shader sweep wave บนพื้น + 3D hazard overlay / crosshatch pattern บนสนาม) | ความสูง-ความชันกริดรอบตัวรถ, ตำแหน่งก้อนหิน, สถานะ LiDAR On/Off และรัศมีสำรวจของ Scout | เปิด/ปิด `LIDAR SCAN [L]`, เปิด/ปิด `HAZARDS [H]`, ส่ง `SCOUT ROTORCRAFT [U]` | คลื่นสแกนกวาดมุมต่อเนื่องรอบเสา Mast; กริด hazard ค่อยๆ เปิดเผย (reveal) ตามพื้นที่ที่สแกนแล้ว | LiDAR On/Off, Hazards Show/Hide, Scout Takeoff/Dock, เวลา Sol (กลางคืนต้องพึ่งแสง/LiDAR) | เก็บ occupancy/hazard grid (เช่น 73×73) ที่อัปเดตเฉพาะเซลล์ในรัศมีเซนเซอร์ แล้วส่งเป็น DataTexture หรือ overlay mesh ลงบนภูมิประเทศ |
| **Dynamic SVG Blueprint Callouts & Dimensions (`#overlay`)** | การอ่านแบบวิศวกรรม: ระยะฐานล้อ, ความสูงใต้ท้อง, มุม Approach/Departure และป้ายชิ้นส่วน | SVG 2D ทับเต็มหน้าจอ (`#overlay`) คำนวณ projection 3D→2D ทุกเฟรม | Bounding box และ anchor points บนตัวรถ 3D เทียบกับ `camera` matrix | Toggle `LABELS [K]`, `DIMS [M]`; เส้น leader line เปลี่ยนเป็นเส้นประเมื่อจุดยึดถูกตัวรถบัง (`occluded`) และเปลี่ยนเป็นสีส้มเมื่อ active | อัปเดตตำแหน่ง `<path>`, `<circle>`, `<text>` แบบ real-time ตามการหมุนกล้องและการเอียงของรถ | Labels On/Off, Dims On/Off, Camera Orbit/View | Project จุด 3D ด้วย `vector.project(camera)` เป็นพิกัดหน้าจอ 2D และทำ ray/depth check แบบง่ายเพื่อสลับ class `.occluded` |
| **Dynamic Architectural Scale Bar (`#scalebar`)** | มาตราส่วนจริงในมุมมองปัจจุบันเทียบกับขนาดหน้าจอ (เช่น `SCALE 1:38 (SCREEN)`) | SVG 2D (`#scalebar`) + ข้อความ `#scale-text` | ระยะกล้องถึงจุดศูนย์กลาง (`camera distance`), FOV และ DPI โดยประมาณ | ปรับขนาดอัตโนมัติเมื่อผู้ใช้ Zoom เข้า-ออก | คำนวณความยาวสเกลบาร์และ step ตัวเลขใหม่ทุกเฟรมเมื่อกล้องขยับ | Camera Zoom / Preset View | คำนวณ world-units-per-pixel ณ จุด target ของกล้อง แล้วปัดตัวเลขสเกลเป็นค่าสวย (1-2-5 sequence) เพื่อวาดขีดสเกล SVG |

### หมวด 3: Live Mechanical & Telemetry Dashboards

| ชื่อ | แนวคิดที่สื่อ | วิธี render | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
|---|---|---|---|---|---|---|---|
| **Orthographic Tri-View (`#mini`)** | ภาพฉายวิศวกรรม Front / Side / Top แบบเรียลไทม์ของตัวรถ | WebGL2 (Second `WebGLRenderer` + 3 `OrthographicCamera`s แบ่ง 3 ช่องด้วย `setViewport`/`setScissor`) | 3D state ของตัวรถ (มุมล้อ, ช่วงล่าง, แผงโซลาร์/เรดิเอเตอร์, explode, โดรน) | แสดงผลตลอดเวลาบน desktop; `[Inferred]` คลิกช่องเพื่อสลับมุมกล้องหลัก | Render แบบ `LINE` mode ซิงค์ตามเฟรมหลักของรถ | สถานะชิ้นส่วนรถทั้งหมด (Explode, Solar, Radiator, Steering) | สามารถใช้ renderer ตัวเดียววาดลง canvas หลักหรือสร้าง secondary renderer เบาๆ เฉพาะกลุ่ม object ของรถ (ไม่รวม terrain) เพื่อความคมชัด |
| **Suspension Kinematics Schematic (`#susp`)** | การทำงานของช่วงล่าง Rocker-Bogie ทั้งฝั่งซ้าย (เส้นทึบ) และขวา (เส้นประ) เหนือโปรไฟล์พื้นจริง | HTML5 Canvas 2D (`ctx`) | มุม `ROCKER Δ`, `BOGIE L/R`, `PITCH`, `ROLL`, ความสูงพื้นใต้ล้อแต่ละข้าง และตำแหน่ง CG | สังเกตการยุบ-ยืดสัมพันธ์กับการปีนก้อนหินหรือเนินทราย; ตัวเลขเปลี่ยนสีส้มเตือนเมื่อค่าสูง | วาดเส้นพื้นและแขนกลใหม่ทุกเฟรม 60fps | Terrain Profile, การขับรถขึ้นสิ่งกีดขวาง/หมุนตัว | คำนวณตำแหน่งข้อต่อ Rocker และ Bogie จาก kinematics 2D ของล้อหน้า-กลาง-หลัง แล้ววาดด้วย Canvas 2D path |
| **6-Wheel Load Distribution Chart (`#loads`)** | การกระจายน้ำหนักกดลงบนล้อทั้ง 6 (`FL`, `ML`, `RL`, `FR`, `MR`, `RR`) ในหน่วย kN | HTML5 Canvas 2D (`ctx`) | ค่าแรงโน้มถ่วง ($g$), มวลรถ, มุม Pitch/Roll และสภาพการสัมผัสพื้นของแต่ละล้อ | อ่านเปรียบเทียบซ้าย-ขวาและหน้า-หลังขณะขึ้นทางลาดชัน | อัปเดตความสูงแท่งกราฟและตัวเลขแบบ real-time | Terrain Profile (เทียบ Mars 3.71 vs Lunar 1/6 g), ทิศทางการขับ | วาดกราฟแท่งแนวนอนขนาดเล็กบน Canvas 2D พร้อมตัวเลข `font-variant-numeric: tabular-nums` |
| **Nav Hazard Map & Power Balance (`#nav`, `#power`) — *Inactive in DOM*** | แผนที่ความเสี่ยง A* 2D และกราฟสมดุลพลังงาน Reactor/Solar/Battery/Thermal | HTML5 Canvas 2D (`ImageData` 73×73 สำหรับ `#nav`) — *โค้ดพร้อมใน JS แต่ถูก comment ปิดใน `index.html`* | ข้อมูลกริด hazard, เส้นทาง A*, สมดุลกำลังไฟ kW และอุณหภูมิความร้อน | ปัจจุบันไม่แสดงบนหน้าเว็บจริง (แต่ `#nav` รองรับคลิกตั้ง waypoint) | — | เปิดใช้งานได้หากนำ comment ใน HTML ออก `[Observed]` | หากสร้างซ้ำเพื่อการสอน แนะนำให้พิจารณาเปิด panel พลังงานหรือย้ายเป็น tab ย่อย เพราะช่วยให้เห็นผลของ Reactor/Radiator/Solar ได้ชัดกว่าอ่านเฉพาะตัวเลขสถานะ |

---

## E. ทรัพยากรที่ต้องเตรียม (Resource Requirements)

1. **Fonts:**
   - ใช้ฟอนต์เดียวคือ **`IBM Plex Mono`** (น้ำหนัก 400, 500, 600; Latin + Latin-Ext `.woff2`, โหลดจริง 3 ไฟล์รวม ~46 KB) `[Observed]`
   - Fallback stack: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` `[Observed]`
2. **Icons, Textures & Media:**
   - **Icons:** ไม่มี icon library ภายนอก ใช้ inline SVG ขนาดเล็กมาก (เช่น โลโก้ Expedition Division, ลูกศรปุ่ม Point Turn, Reticle ในหน้าโหลด) `[Observed]`
   - **Textures / Paper Grain:** ไม่มีไฟล์รูปภาพพื้นผิว มีเพียง `data:image/svg+xml` ใช้ `feTurbulence` สำหรับ noise grain ของกระดาษ และ `favicon.svg` / `icon-192.png` / `og.jpg` สำหรับ metadata `[Observed]`
   - **3D Models:** ไม่ใช้ไฟล์โมเดล 3D (`.glb`/`.gltf`) เลย — ตัวรถ, ล้อ, ช่วงล่าง, โดรน, และหินสร้างด้วย Procedural Three.js BufferGeometry ทั้งหมด `[Observed]`
   - **Audio / Video:** ไม่มี (`audioConstructed: false`) `[Observed]`
   - **WASM / Workers:** ไม่มี (`workersCaptured: []`) `[Observed]`
3. **Datasets & Constants:**
   - ข้อมูลสเปกรถ, ค่าคงที่ฟิสิกส์ดาวอังคาร/ดวงจันทร์, ตาราง Terrain Profiles 9 แบบ, และข้อความคำอธิบาย 6 Callouts ฝังอยู่ใน JS bundle และ HTML โดยตรง (ไม่เรียก API ภายนอก) `[Observed]`
4. **License / Attribution:**
   - `IBM Plex Mono` เป็นฟอนต์ open-source (SIL Open Font License 1.1) `[Inferred]`
   - ไม่พบการอ้างอิง dataset ภายนอกหรือ third-party media asset ใน network หรือ HTML `[Observed]`
   - *แนวทางสร้างซ้ำ:* ต้องเขียน Procedural Geometry & Physics Simulation ขึ้นมาเอง ไม่สามารถคัดลอก geometry data หรือคำอธิบายจากเว็บต้นฉบับได้ `[Observed]`
5. **วิธีสร้างทดแทนเมื่อไม่มีของจริง (Alternative Creation Strategy):**
   - **ตัวรถ ER-6:** หากไม่เขียน procedural primitives ในโค้ดทั้งหมด สามารถปั้น low-poly modular rover ใน Blender แยก node (`chassis`, `cabin`, `interior`, `rocker_L/R`, `bogie_L/R`, `wheel_1..6`, `solar_wings`, `radiators`, `scout`) แล้ว export เป็น `.glb` จากนั้นใช้ `EdgesGeometry` สร้างเส้นขอบทับใน Three.js เพื่อทำโหมด `LINE` และ `X-RAY` ได้ผลลัพธ์ใกล้เคียงกันมาก
   - **ฟอนต์ & กระดาษเขียนแบบ:** ใช้ Google Fonts `IBM Plex Mono` หรือ `JetBrains Mono` คู่กับ CSS multi-layer linear-gradient grid และ SVG `feTurbulence` noise overlay
   - **ภูมิประเทศ:** ใช้ `@turf` หรือ `simplex-noise` / custom GLSL FBM สร้าง heightfield grid เดียวกันทั้งฝั่ง CPU (สำหรับคำนวณล้อสัมผัสพื้นและ A* pathfinding) และฝั่ง GPU (vertex displacement)
6. **API / Environment Keys:**
   - ไม่ต้องการ API key หรือ backend service ใดๆ ทำงานฝั่ง Client 100% (Static site บน Vercel) `[Observed]`
7. **Browser Requirements:**
   - **WebGL2 (จำเป็น):** มีหน้าจอ fallback `#lost` สำหรับกรณี WebGL context หลุด และ error fallback หากไม่รองรับ WebGL2 `[Observed]`
   - รองรับ `KHR_parallel_shader_compile` แบบ optional (มี fallback หากเบราว์เซอร์ไม่มี) `[Observed]`
   - ใช้ CSS modern features: CSS Grid, `clamp()`, `env(safe-area-inset-*)`, Media Queries Level 4 range syntax (`width<=999px`, `height<=800px`), `prefers-reduced-motion` `[Observed]`
8. **ประมาณขนาด Bundle และ Performance:**
   - **Transfer size รวมหน้าแรก:** ~276 KB (JS ~226 KB + CSS ~6.4 KB + Fonts ~46 KB + HTML/Manifest) — เบามากเมื่อเทียบกับเว็บ 3D ทั่วไป `[Observed]`
   - **ต้นทุนการประมวลผล:** ใช้เวลาหลักไปกับ **Boot Shader Compilation & First-Light Warm-up** (ประมาณ 4–7 วินาทีบนเครื่องทดสอบ headless, โดย steps บนจอโหลดรายงานเวลาแต่ละขั้นเช่น WebGL2 ~862 ms, Panels ~1.37 s, Warm-up ~2.70 s) `[Observed]`
   - ระหว่างรันใช้ 2 WebGL2 renderers พร้อม dynamic shadow map และ raycasting ทุก 3 เฟรม จึงมี Adaptive DPR Governor ช่วยรักษา frame rate `[Observed]`

---

## F. ข้อมูลสำหรับสร้างซ้ำ (Replication Blueprint)

### 1. โครงสร้างโปรเจกต์ขั้นต่ำที่แนะนำ
```text
rover-engineering-sheet/
├── index.html                  # Shell + Boot plotting sheet (#loader) + Static chrome
├── src/
│   ├── main.ts                 # Entry, boot sequence, shader warm-up, main loop
│   ├── state/
│   │   ├── urlSync.ts          # URLSearchParams <-> SimulationState
│   │   └── simConfig.ts        # Vehicle specs, 9 terrain profiles, thermal/power constants
│   ├── sim/
│   │   ├── terrainMath.ts      # Deterministic heightfield h(x,z), slope, softness, boulders
│   │   ├── kinematics.ts       # 6-wheel ground contact, Rocker-Bogie differential solver, wheel loads
│   │   ├── planner.ts          # 73x73 hazard/cost grid + A* route planner + waypoint manager
│   │   ├── scout.ts            # Scout rotorcraft takeoff/survey/dock state machine
│   │   └── powerThermal.ts     # Fission-Stirling + Stefan-Boltzmann radiator + Solar + Battery SoC
│   ├── render/
│   │   ├── materials.ts        # Shaded / Line / X-Ray / Highlight / Interior material table
│   │   ├── roverBuilder.ts     # Modular 3D assembly + explode offsets + edge LineSegments
│   │   ├── terrainMesh.ts      # Chunked/sliding grid + onBeforeCompile GLSL contour & scan sweep
│   │   ├── effects.ts          # Wheel track ribbons + dust particle shader + floodlights
│   │   ├── orthoMini.ts        # Secondary WebGLRenderer (Front / Side / Top Scissor views)
│   │   └── dprGovernor.ts      # Adaptive pixel ratio controller
│   └── ui/
│       ├── overlaySvg.ts       # 3D->2D projection for callout leaders, dims, triad, scalebar
│       ├── suspCanvas.ts       # 2D Rocker-Bogie schematic + 6-wheel load bars
│       └── controls.ts         # System switches, keyboard shortcuts, hover tooltips, mobile drawers
└── styles/
    └── blueprint.css           # Drafting paper tokens, grid layout, corner ticks, fold creases
```

### 2. ลำดับการสร้างที่แนะนำ (Build Order)
1. **Layer 0 — Drafting Sheet UI Shell & Tokens:** สร้างพื้นหลังกระดาษกริด (`#ebe5d4`), เส้นกรอบโซน, รอยพับ, การ์ดมุมตัดสีส้ม (`::before`/`::after`), และ responsive grid + mobile drawers ให้เรียบร้อยก่อน
2. **Layer 1 — Shared Terrain Heightfield (CPU + GPU Sync):** สร้างฟังก์ชันคณิตศาสตร์ `getHeight(x, z)` ที่ใช้สูตรเดียวกันทั้งบน CPU (สำหรับฟิสิกส์/A*) และ GLSL vertex shader เพื่อรับประกันว่าล้อรถจะแตะพื้นตรงตามภาพที่เห็น 100%
3. **Layer 2 — Modular Rover & Material Mode System:** ประกอบโมเดลรถแบบแยก hierarchy (Cabin, Mast, Rocker-Bogie, Wheels, Power) พร้อมสร้าง `LineSegments` คู่ขนาน และระบบสลับ `Shaded` / `Line` / `X-Ray` + `Explode`
4. **Layer 3 — Rocker-Bogie Kinematics & Drive Controller:** เขียนตัวแก้สมการสัมผัสพื้น 6 ล้อ คำนวณมุม Rocker/Bogie, Pitch/Roll, แรงกดล้อ (kN) และระบบขับเคลื่อน (Manual W/S/A/D, Throttle, Point Turn 360°)
5. **Layer 4 — Autonomous Sensing, Hazard Grid & A* Planner:** เพิ่ม LiDAR sweep, โดรนลาดตระเวน, กริดประเมินความชัน/หิน, และ A* pathfinding ที่ replan เมื่อเจอสิ่งกีดขวางใหม่
6. **Layer 5 — Power/Thermal Simulation & Secondary Widgets:** เชื่อมระบบ Reactor, Radiator cooling, Solar wings (time-lapse เมื่อจอด), Orthographic Mini-Views (`#mini`), 2D Suspension/Load Canvases (`#susp`, `#loads`), และ Dynamic SVG Overlay (`#overlay`, `#scalebar`)
7. **Layer 6 — Boot Warm-up & URL Sharing:** เพิ่ม Boot Plotting Sheet ที่รัน `compileAsync` ทั้ง 3 โหมด และระบบ sync สถานะผ่าน `URLSearchParams`

### 3. ความเสี่ยงและจุดซับซ้อนที่สุด
- **CPU–GPU Heightfield Parity:** หากสมการสร้างความสูงภูมิประเทศใน GLSL กับ JS คลาดเคลื่อนแม้แต่นิดเดียว ล้อจะลอยหรือจมดินผิดปกติ `[Inferred]`
- **Rocker-Bogie Kinematic Solver:** การแก้สมการความสัมพันธ์ของจุดหมุน differential bar, rocker และ bogie 2 ข้างให้ล้อทั้ง 6 สัมผัสพื้นจริงและคำนวณแรงกด (wheel loads) อย่างมีเสถียรภาพเมื่อปีนก้อนหินชันๆ มีความซับซ้อนเชิงกลศาสตร์สูง `[Inferred]`
- **Multi-Mode Edge & X-Ray Depth Sorting:** การเรนเดอร์เส้นขอบแบบ `X-RAY` ที่ต้องมองเห็นโครงสร้างภายในเป็นสีส้มทะลุตัวถังภายนอก (`depthTest: false`, `renderOrder`) โดยไม่ให้ลายเส้นทับซ้อนจนอ่านไม่ออก ต้องจูน opacity และกลุ่ม `interior` อย่างละเอียด `[Observed]`
- **Boot Shader Compilation Stall:** การมี custom `onBeforeCompile` shaders + shadows + 3 render modes ทำให้เฟรมแรกช้า จึงจำเป็นต้องมีขั้นตอน pre-compile และหน้าต่างโหลดช่วยบังจังหวะ warm-up `[Observed]`

### 4. ระดับความยากรวม
- **ยาก (Hard / Expert-Level):** แม้ stack จะเรียบง่าย (ไม่มี framework ใหญ่ ไม่มี backend) แต่ต้องอาศัยความเชี่ยวชาญลึกทั้งด้าน **3D Computer Graphics (Three.js + GLSL + Multi-viewport)**, **Vehicle Kinematics & Terramechanics**, **Autonomous Path Planning (A*)** และ **Precision Technical UI Design** `[Observed]`

---

## G. ภาคผนวก (Appendix)

### 1. URLs ที่เปิดตรวจสอบ
- `https://fable-rover.vercel.app/` (หน้าหลัก — ค่าเริ่มต้น `BOULDERS`, `SHADED`, `ISO`) `[Observed]`
- `https://fable-rover.vercel.app/?terrain=dunes&mode=line&on=labels,explode,solar,scout&view=iso` (ฉากทดสอบสถานะ — `DUNES`, `LINE`, เปิด `LABELS` + `EXPLODE` + `SOLAR WINGS` + `SCOUT TAKEOFF`) `[Observed]`

### 2. หลักฐานและ Screenshots ที่บันทึกไว้
โฟลเดอร์ `interactive-learning-skills/analysis/evidence/fable-rover/`:
- `desktop-home.png` — ภาพหน้าจอ Desktop ขณะอยู่ระหว่าง Boot Plotting Sheet (`T+5.42 S`, `51% FIRST LIGHT · WARM-UP FRAMES`) `[Observed]`
- `mobile-home.png` — ภาพหน้าจอ Mobile (390×844) หลังโหลดเสร็จ แสดงแถบบน มุมมองบนรถ ปุ่ม drawers `SYSTEMS`/`VEHICLE`, `SOL`, และ `DRIVE` throttle `[Observed]`
- `lesson-desktop-home.png` — ภาพหน้าจอ Desktop หลังโหลดสมบูรณ์ (รอ 9,000 ms) แสดงฉาก `BOULDERS` โหมด `SHADED` พร้อมการ์ดซ้าย-ขวาและมิติ SVG `[Observed]`
- `lesson2-desktop-home.png` — ภาพหน้าจอ Desktop ฉาก `DUNES` โหมด `LINE` เปิด `LABELS`, `EXPLODE`, `SOLAR WINGS`, และ `SCOUT ROTORCRAFT` `[Observed]`
- `telemetry.json`, `lesson-telemetry.json`, `lesson2-telemetry.json` — ข้อมูล DOM, controls, canvases, fonts, CSS tokens และ performance resources `[Observed]`
- `network-resources.json`, `lesson-network-resources.json`, `lesson2-network-resources.json` — รายการ network requests ทั้งหมด `[Observed]`

### 3. รายการ Network Resources สำคัญ
จาก `network-resources.json` (10 requests ต่อการโหลด 1 ครั้ง ไม่มี external third-party calls):
- `https://fable-rover.vercel.app/` (`text/html`) `[Observed]`
- `https://fable-rover.vercel.app/assets/index-IUeVgBPd.js` (`application/javascript`, decoded ~800 KB) `[Observed]`
- `https://fable-rover.vercel.app/assets/index-7r2T8rcX.css` (`text/css`, decoded ~22.5 KB) `[Observed]`
- ฟอนต์ `IBM Plex Mono` weights `400`, `500`, `600` (`font/woff2`, ~14.7–15.6 KB ต่อไฟล์) `[Observed]`
- `data:image/svg+xml` (inline SVG noise filter สำหรับกระดาษ) `[Observed]`
- `site.webmanifest`, `favicon.svg`, `icon-192.png` `[Observed]`

### 4. ข้อจำกัดและ Unknowns
- **ความเร็วการทำงานของ Pointer/Drag Interactions จริงบนเบราว์เซอร์ผู้ใช้:** การตรวจสอบด้วย script นี้ตรวจดูผ่านการโหลด URL query states และ DOM/telemetry จึงยังไม่ได้ทดสอบ drag orbit, scroll zoom, hover highlight สเปกชิ้นส่วน, หรือการขับด้วย `W/S/A/D` แบบ interactive ต่อเนื่อง `[Unknown — ไม่ได้ส่ง input event เชิงต่อเนื่องผ่าน script]`
- **โหมดกลางคืน + Floodlights และ Time-Lapse Solar:** พฤติกรรมการส่องสว่างของ Floodlights ในโหมดกลางคืน (`SOL` นอกช่วงกลางวัน) และจังหวะเวลา `lapseScale: 3600` รับรู้จากการตรวจตัวแปรใน bundle และข้อความ `#help` แต่ยังไม่ได้จับภาพหน้าจอในโหมดกลางคืนโดยตรง `[Inferred/Observed จาก bundle]`
- **แผง `#nav-card` และ `#power-card`:** ถูก comment ปิดไว้ใน `index.html` ปัจจุบัน ทำให้ไม่สามารถสังเกตหน้าตาการเรนเดอร์จริงบนหน้าเว็บได้ มีเพียงหลักฐานโครงสร้าง canvas และพารามิเตอร์การวาดใน JS bundle `[Observed]`
