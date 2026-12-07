# `viz-circuits-and-hardware` — ชุดสร้างบทเรียนวงจรไฟฟ้าและฮาร์ดแวร์แบบโต้ตอบ

> คู่มืออ้างอิงสำหรับผู้สร้างและ Agent: อ่าน [SKILL.md](SKILL.md) เพื่อดู Workflow ปฏิบัติ, [references/circuit-sim-and-schematic-sync.md](references/circuit-sim-and-schematic-sync.md) เพื่อดูสถาปัตยกรรมเชิงลึก และ [templates/circuit-bead-sim.ts](templates/circuit-bead-sim.ts) เพื่อเริ่มต้นเขียนโค้ด

---

## 1. มันคืออะไร

Skill สำหรับออกแบบและสร้างสื่อการเรียนรู้เชิงโต้ตอบด้าน **วงจรไฟฟ้า อิเล็กทรอนิกส์ และไมโครคอนโทรลเลอร์ (Arduino/Embedded)** ที่ซิงค์ฉาก 3D/อุปมาแท็งก์น้ำ เม็ดกระแสไฟฟ้า ผังวงจร 2D SVG Schematic/Breadboard กราฟสัญญาณเวลาจริง และ Web Audio API เข้าด้วยกันอย่างสมบูรณ์ `[Observed]` `[Inferred]`

---

## 2. เหมาะกับงานแบบไหน / ไม่เหมาะกับงานแบบไหน

### เหมาะกับงานแบบไหน
- **บทเรียนวงจรพื้นฐานถึงขั้นกลาง**: กฎของโอห์ม, วงจร LED กับตัวต้านทาน (รวมสถานะ LED ไหม้ `onBurn`), ตัวเก็บประจุแบบอุปมาแท็งก์น้ำและกราฟ RC, 555 Timer, ทรานซิสเตอร์, Op-Amp และเกตตรรกะ `[Observed]`
- **บทเรียนเดินสายไฟบ้านและความปลอดภัย**: การเข้าหัวปลั๊ก, ตู้ควบคุมไฟฟ้า (MCB/RCD), โหลดเกิน/ลัดวงจร (Learning by Breaking) และกราฟ Trip Curve Type B/C/D `[Observed]`
- **บทเรียน Arduino / Embedded แบบ Guided Tinkering**: โค้ดอ่านอย่างเดียวที่มีปุ่มคลิกแก้ค่าพารามิเตอร์ในบรรทัด (`delay`, สี LED, ค่า R), ไฮไลต์บรรทัดโค้ดตามเวลา (`Code Line Tracer`), Serial Monitor และคลื่นเซนเซอร์ (Ultrasonic, LDR, Buzzer) `[Observed]`

### ไม่เหมาะกับงานแบบไหน
- **โปรแกรมจำลองวงจรระดับวิศวกรรม (Full SPICE) หรือ C++ Compiler IDE เต็มรูป**: รูปแบบในชุดนี้ใช้ Behavioral State Machine และ Transient ODE ที่เบาและลื่นไหลบนเบราว์เซอร์ ไม่ได้รัน SPICE หรือ compile C++ จริง `[Observed]` `[Inferred]`
- **การสอนอัลกอริทึม ฐานข้อมูล หรือโปรโตคอลเครือข่าย**: งานกลุ่มนั้นเหมาะกับ 2.5D Isometric SVG หรือ Hybrid DOM+SVG มากกว่า `[Observed]`

---

## 3. ตัวอย่างคำสั่งที่ใช้เรียก

สามารถคัดลอก prompt ตัวอย่างเหล่านี้ไปสั่งงาน Agent ได้ทันที:

```text
ช่วยสร้างหน้าบทเรียน Interactive เรื่อง "LED กับตัวต้านทานและสถานะ LED ไหม้" โดยใช้ viz-circuits-and-hardware ให้มี SVG Schematic ที่คลิกปรับค่า R (220Ω / 470Ω / 1kΩ) และแรงดัน 5V/9V พร้อมเม็ดกระแสไฟฟ้าวิ่งตามสายไฟและกราฟกระแสแบบ real-time
```

```text
ใช้ skill viz-circuits-and-hardware ออกแบบบทเรียน "Arduino Blink & Buzzer" แบบไม่ต้องใช้ avr8js WASM โดยสร้าง Code Card ที่มีปุ่มแก้ค่า delay() ในบรรทัด, Code Line Tracer, Serial Monitor และเสียง Web Audio API ที่ auto-mute เมื่อสลับแท็บ
```

```text
สร้างหน้าทดลอง "วงจร RC Charging" ด้วย viz-circuits-and-hardware ให้เชื่อมต่อโมเดลอุปมาแท็งก์น้ำ 3 มิติ (Three.js) เข้ากับผังวงจร 2D SVG และกราฟเวลาจริง (มีเส้น 63% tau) พร้อมโหมด .no-webgl fallback
```

---

## 4. ต้องเตรียมอะไรก่อน

ทุกชิ้นส่วนในหมวดนี้ทำงานแบบ **100% Client-Side Static App** โดยไม่ต้องการ Backend, API Key หรือ `COOP`/`COEP` headers `[Observed]`

| หมวดทรัพยากร | สิ่งที่ใช้เมื่อสร้างบทเรียนวงจร / LED / Arduino | ทางเลือกที่ไม่ต้องใช้ `.glb` หรือ `avr8js` WASM |
|---|---|---|
| **3D Models & Textures** | Three.js (WebGL2) สำหรับโต๊ะทดลอง, Breadboard, LED, ตัวต้านทาน, บอร์ด Arduino `[Observed]` | สร้างด้วย **Procedural Geometry** (`Box`, `Cylinder`, `TubeGeometry`) + **`CanvasTexture`** (วาดแถบสี R, silkscreen) ไม่ต้องเตรียมไฟล์ `.glb`/`.gltf` `[Observed]` |
| **Circuit & MCU Engine** | ตัวคำนวณกระแส/แรงดัน/RC transient และตรรกะขาพิน Arduino `[Observed]` | ใช้ **Pure TS `solve()` / `step(dt)` + Behavioral State Machine** (เริ่มจาก [templates/circuit-bead-sim.ts](templates/circuit-bead-sim.ts)) ไม่ต้องโหลด `avr8js` WASM หรือ Web Workers `[Observed]` `[Inferred]` |
| **2D Diagrams & Charts** | แผนภาพวงจร Schematic, Breadboard pinout, Time-series / XY / Trip Curve / Truth Table `[Observed]` | ใช้ **Inline SVG** (`svg.schematic`, `svg.leaders`) ที่ render จาก state โดยตรง (ทำงานเป็น `.no-webgl` fallback ได้ทันที) `[Observed]` |
| **Audio Feedback** | เสียง Buzzer, 555 Tone Generator หรือเสียงแจ้งเตือนวงจร `[Observed]` | สังเคราะห์ด้วย **Web Audio API** (`OscillatorNode` + `GainNode` + `visibilitychange` auto-mute) ไม่ต้องเตรียมไฟล์ `.mp3`/`.wav` `[Observed]` |
| **Fonts & Icons** | ฟอนต์อ่านค่าทางไฟฟ้า (`JetBrains Mono` + `Barlow` / `Asap` / `Sofia Sans`) และสัญลักษณ์ IEC/ANSI `[Observed]` | ใช้ `@fontsource` (SIL OFL) และ Inline SVG สำหรับสัญลักษณ์อิเล็กทรอนิกส์ `[Inferred]` |
| **Browser Requirements** | WebGL2 (optional), SVG DOM, Web Audio API (unlock on click), `localStorage`, `prefers-reduced-motion` `[Observed]` | ออกแบบ 2D Schematic ให้ทำงานได้ 100% แม้เบราว์เซอร์ปิด WebGL (`.no-webgl`) `[Observed]` |

---

## 5. ผลลัพธ์ที่จะได้

1. **สถาปัตยกรรม Multi-View Sync**: โค้ด TypeScript ที่ผูก `partId` เดียวเชื่อม 3D Stage, 2D SVG Schematic, Part Inspector, Code Parameters และ Live Chart เข้าด้วยกัน `[Observed]` `[Inferred]`
2. **Steady-State + Transient Solver ที่เสถียร**: ระบบคำนวณกฎของโอห์ม, RC exponential step (clamp `dt <= 0.05s`), สถานะอุปกรณ์พัง (`burned` / `trip`) และ Circular Buffer สำหรับกราฟ `[Observed]` `[Inferred]`
3. **Current Flow Bead Animation**: ตัวขับเคลื่อนเม็ดกระแสไฟฟ้าแบบ phase accumulation บนเส้นโค้ง 2D SVG และ 3D `InstancedMesh` ที่ไม่กระโดดเมื่อปรับค่า `R` และรองรับ `prefers-reduced-motion` `[Inferred]`
4. **Code Tracer & Web Audio Starter**: แนวทางสร้างตัวไฮไลต์บรรทัดโค้ด Arduino, Serial Monitor และเสียง buzzer ที่ปลอดภัยต่อ autoplay policy และสลับแท็บ `[Observed]` `[Inferred]`

---

## 6. Visualization และ Element ในหมวดนี้

หมวดนี้สังเคราะห์รูปแบบการแสดงผลจากเว็บต้นแบบ 3 แห่ง (บันทึกไว้เป็นแรงบันดาลใจ — ห้ามคัดลอกโค้ด เนื้อหา หรือ assets):
- **Electronics 101**: [https://electronics-101-six.vercel.app/](https://electronics-101-six.vercel.app/) `[Observed]`
- **Learn Arduino**: [https://learn-arduino-red.vercel.app/](https://learn-arduino-red.vercel.app/) `[Observed]`
- **How It’s Wired**: [https://how-its-wired.vercel.app/](https://how-its-wired.vercel.app/) `[Observed]`

| Visualization / Element | แนวคิดที่สื่อ | วิธี Render หลัก | เว็บต้นแบบอ้างอิง |
|---|---|---|---|
| **Procedural 3D Bench & Cutaway** | โครงสร้างกายภาพ, แถบสีตัวต้านทาน, บอร์ด Uno, เบรกเกอร์ผ่าซีก | WebGL2 (Three.js + Toon/Outline Shader + `CanvasTexture`) | `electronics-101`, `learn-arduino`, `how-its-wired` `[Observed]` |
| **3D Physical Analogy Models** | เปรียบเทียบประจุ/ความต้านทานเป็นแท็งก์น้ำและท่อแคบ | WebGL2 (ทรงกระบอกใส + ระดับน้ำตาม $V_C(t)$) | `electronics-101` (`#cap-tank`) `[Observed]` |
| **Animated Current Flow Beads** | ทิศทางและความเร็วกระแส (`mA`/`A`), AC/DC, PWM | WebGL2 (`InstancedMesh` / `layers.set(1)` shader) หรือ SVG circles | `electronics-101`, `learn-arduino`, `how-its-wired` `[Observed]` |
| **Interactive SVG Schematic & Breadboard X-Ray** | สัญลักษณ์วงจร IEC/ANSI ที่คลิกแก้ค่าได้ และรางโลหะบน Breadboard | Inline SVG (`<g role="button">`, `.bv-glow`) | `electronics-101`, `how-its-wired`, `learn-arduino` `[Observed]` |
| **Live Charts & Truth Tables** | กราฟ RC charging (`63% tau`), 555 waveform, Log-Log Trip Curve, X-Y, Truth Table | Dynamic Inline SVG + Circular Buffer | `electronics-101`, `how-its-wired` `[Observed]` |
| **Code Line Tracer & Inline Params** | ความเชื่อมโยงบรรทัดโค้ด C++ ↔ พฤติกรรมพินและ Serial Monitor | DOM (`<pre>` + `<button class="param">` + `.hl-band`) | `learn-arduino` `[Observed]` |
| **3D-to-2D Callout Leaders** | ป้ายชื่อและค่าไฟฟ้าสด (`300 mA`, `PIN 13`) ชี้บนโมเดล 3D | `Vector3.project()` → SVG `<path>` + DOM pills | ทั้ง 3 เว็บ `[Observed]` |
| **Web Audio Tone & Sensor FX** | เสียง 555 Tone / Piezo Buzzer และคลื่นอัลตราโซนิก/ความร้อน/ประกายไฟ | Web Audio API (`OscillatorNode`) & `layers.set(1)` Shaders | `electronics-101`, `learn-arduino`, `how-its-wired` `[Observed]` |

---

## 7. ข้อจำกัดและความมั่นใจของข้อมูล

- **`[Observed]` (ยืนยันจาก DOM, Network Logs, Telemetry และ JS Bundles)**: โครงสร้าง Pure Procedural Three.js (ไม่ใช้ `.glb`), ไม่ใช้ `avr8js` WASM/Workers, ระบบ `solve()`/`step(dt)`/`onBurn`, Behavioral State Machines (`L_`), Code Tracer (`I_`), Web Audio `OscillatorNode`, `.no-webgl` fallback และปัญหา startup blocking จากการ pre-render 3D thumbnails ตอนบูต ล้วนพบหลักฐานโดยตรง `[Observed]`
- **`[Inferred]` (สังเคราะห์เชิงวิศวกรรม)**: แนวทาง Shared `partId` Registry, สูตร exact exponential RC step, phase accumulation สำหรับเม็ดกระแส, การใช้ WebP Sprite Atlas แทน runtime thumbnail rendering และวิธีทดแทนทรัพยากรด้วย `@fontsource` / Lucide เป็นข้อเสนอแนะเชิงสถาปัตยกรรมที่สังเคราะห์ขึ้นใหม่ `[Inferred]`
- **`[Unknown]` (ไม่สามารถยืนยันจากการรันจริงได้ครบทุกกรณี)**:
  1. ภาพเรนเดอร์ 3D จริงของ `how-its-wired` บน GPU (headless environment เข้าโหมด `.no-webgl`) และภาพหลัง preloader ของ `learn-arduino` บน desktop (ติดรอ pre-render 16 thumbnails) `[Unknown]`
  2. พฤติกรรมเสียงจริงของ `#tone` ใน `electronics-101`, หน้าต่าง Breadboard Modal เต็มรูปแบบ (`MATHS`/`COMPONENTS` tabs) และบทเรียนย่อยทั้งหมดที่ไม่ได้คลิกเปิดทีละบท (เปิดดูจริงเว็บละ 1–3 บท ส่วนที่เหลือตรวจจาก bundle) `[Unknown]`
  3. คุณภาพคำแปลภาษาอื่นที่ไม่ใช่ `en` ในทั้ง 3 เว็บ และเวอร์ชันที่แน่นอนของ Three.js ใน `electronics-101` (ถูก minify ออก) `[Unknown]`
