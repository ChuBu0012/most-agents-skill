# สถาปัตยกรรม Circuit Simulation, Bead Flow และ Multi-View Sync

เอกสารอ้างอิงเชิงลึกสำหรับสร้างบทเรียน Interactive ด้านวงจรไฟฟ้า อิเล็กทรอนิกส์ และฮาร์ดแวร์สมองกลฝังตัว สังเคราะห์จากงานวิเคราะห์เว็บต้นแบบ [`electronics-101`](https://electronics-101-six.vercel.app/), [`learn-arduino`](https://learn-arduino-red.vercel.app/) และ [`how-its-wired`](https://how-its-wired.vercel.app/) พร้อมการจำลองรูปแบบใหม่ทั้งหมด `[Observed]` `[Inferred]`

> **เกณฑ์ป้ายความมั่นใจ**
> - `[Observed]` พฤติกรรมหรือโครงสร้างที่ตรวจพบโดยตรงใน DOM, telemetry, network logs หรือ bundle ของเว็บต้นแบบ
> - `[Inferred]` รูปแบบสถาปัตยกรรมหรือแนวทางออกแบบที่สังเคราะห์ต่อยอดจากหลักฐาน
> - `[Unknown]` ส่วนที่ไม่สามารถยืนยันได้จากการเรนเดอร์จริงในสภาพแวดล้อมทดสอบ (เช่น WebGL บน headless หรือหน้าต่างที่ไม่ได้คลิกเปิด)

---

## 1. ภาพรวมสถาปัตยกรรม: Shared `partId` Registry & Multi-View Sync

หัวใจของบทเรียนวงจรคุณภาพสูงคือ **Single Source of Truth** ที่เชื่อม 4 มุมมองเข้าด้วยกันแบบ Real-time `[Observed]` `[Inferred]`:

```text
                ┌──────────────────────────────────┐
                │   Lesson Store & Solver State    │
                │  (power, params[partId], live)   │
                └───────────┬──────────────────────┘
                            │ solve() / step(dt)
       ┌────────────────────┼────────────────────┬────────────────────┐
       ▼                    ▼                    ▼                    ▼
┌─────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ 3D Workbench│     │ 2D SVG       │     │ Code Tracer  │     │ Live Chart & │
│ (Three.js + │◄───►│ Schematic &  │◄───►│ & Inline     │     │ Web Audio    │
│ Beads + HUD)│     │ Breadboard   │     │ Param Tokens │     │ Tone/Alert   │
└─────────────┘     └──────────────┘     └──────────────┘     └──────────────┘
```

1. **Shared `partId` Registry**: อุปกรณ์ทุกชิ้น (เช่น `battery`, `resistor-1`, `led-1`, `cap-1`, `switch-1`) ต้องใช้ `partId` เดียวกัน across:
   - Mesh group & Raycast hitbox ในฉาก 3 มิติ `[Observed]`
   - `<g role="button" data-part="resistor-1">` บน SVG Schematic `[Observed]`
   - พิกัดรู Breadboard `(col, row)` ในโหมด Breadboard / X-ray `[Observed]` `[Inferred]`
   - ปุ่ม `<button class="param" data-param="...">` ใน Code Card (สำหรับบทเรียน MCU) `[Observed]`
2. **Progressive Fallback Layer (`.no-webgl`)**: ทั้ง `electronics-101` และ `how-its-wired` ออกแบบให้ 2D Interactive SVG Schematic, Part Inspector, Live Charts และ Maths ทำงานได้สมบูรณ์แม้ WebGL2 ล้มเหลว (`.no-webgl`) `[Observed]` ดังนั้นควรสร้าง **2D Schematic + Solver ให้เสร็จก่อน** แล้วค่อยต่อ 3D Stage ทับเป็น Progressive Enhancement `[Inferred]`

---

## 2. 3D Procedural Workbench, Analogy Stage & SVG Schematic Sync

### 2.1 Procedural Geometry & Ink-Outline Pipeline (ไม่ต้องใช้ `.glb`)
ทั้ง 3 เว็บต้นแบบ **ไม่โหลดไฟล์ `.glb`/`.gltf` จากเครือข่าย** แต่สร้างชิ้นส่วนด้วย Three.js Primitives + `CanvasTexture` สำหรับข้อความ/แถบสีตัวต้านทาน/หน้าปัดมิเตอร์/Silkscreen บอร์ด `[Observed]`:

| เทคนิค | รูปแบบที่พบในเว็บต้นแบบ | คำแนะนำการสร้างซ้ำ |
|---|---|---|
| **Toon + Inverted-Hull Outline** | `electronics-101` ใช้ `MeshToonMaterial` คู่ `BackSide` mesh สี `#1d2438` (`inkGeo` + `inkMat`) `[Observed]` | เหมาะกับฉากอุปกรณ์ไม่ซับซ้อน คุมน้ำหนักเส้นตามระยะกล้องได้ง่าย |
| **Normal+Depth Outline Pass** | `learn-arduino` ใช้ 4x MSAA render target (color + normal/depth) ผ่าน outline shader สี `#151a2c` และแยกเอฟเฟกต์โปร่งใสไว้ `layers.set(1)` `[Observed]` | เหมาะกับฉากบอร์ด/สายไฟเยอะ เพื่อไม่ให้เส้นขอบดำตีทับแสง LED, คลื่นอัลตราโซนิก หรือเม็ดกระแส |
| **3D Physical Analogy** | `electronics-101` (`#cap-tank`) แปลงตัวแปร $V_C(t)$ เป็นระดับน้ำ `0–30 cm` ในแท็งก์ใส + ท่อแคบแทนตัวต้านทาน `[Observed]` | ใช้สำหรับบทเรียนที่ผู้เรียนยังนึกภาพศักย์ไฟฟ้า/ความจุไม่ออก ให้แชร์ `solve()`/`step(dt)` interface เดียวกับวงจรจริง `[Inferred]` |

### 2.2 Bidirectional SVG Schematic & Breadboard Sync
- **SVG Schematic (`svg.schematic`)**: ใช้ pure render function `(state, simResult) => svgMarkup` สร้างสัญลักษณ์ IEC/ANSI พร้อมป้ายค่าสด (`300 mA`, `1.21 V`) และหุ้มชิ้นส่วนที่ปรับได้ด้วย `<g role="button" tabindex="0" data-part="...">` `[Observed]` `[Inferred]`
- **Breadboard Coordinate Helper**: กำหนดฟังก์ชันแปลงพิกัดตรรกะ `(col, row)` → `(x, y)` บนทั้ง Breadboard 3D และ Breadboard 2D SVG (พร้อมโหมด X-ray เผยรางโลหะภายในและ `.bv-glow` opacity ตามแรงดันขาพิน) `[Observed]` `[Inferred]`
- **3D-to-2D Projected Callout Leaders**: Project จุด world anchor ด้วย `Vector3.project(camera)` ทุกเฟรม แล้วใช้ 2D bounding-box collision solver ดันป้ายไม่ให้ซ้อนทับกันหรือบัง HUD (`blockers()`) `[Observed]`
- **การป้องกัน Boot Blocking (บทเรียนสำคัญ)**: `electronics-101` และ `learn-arduino` pre-render 3D thumbnails ทุกบทตอนเปิดเว็บ (68 และ 16 บทตามลำดับ) ทำให้เครื่องสเปกต่ำหรือ headless ติดหน้า loader นานจนชน timeout 20 วินาที `[Observed]` ควรเปลี่ยนเป็น **Pre-baked WebP Sprite Atlas** ตอน build หรือ **Lazy-render เฉพาะบทที่มองเห็น** `[Inferred]`

---

## 3. `InstancedMesh` / Shader เม็ดกระแสไฟฟ้า (Current Flow Beads)

เพื่อแสดงปริมาณและทิศทางกระแสไฟฟ้าที่มองไม่เห็นด้วยตาเปล่า ทั้ง 3 เว็บใช้วิธีวาดเม็ดหรือขีดแสงวิ่งตามเส้นโค้งของสายไฟ (`CatmullRomCurve3` / Polyline):

- **`electronics-101`**: ใช้ WebGL2 `InstancedMesh` วาดรูปทรงเม็ดกลมมีขอบ (`inked`), `chevrons`, `arrows` วิ่งตามพารามิเตอร์ `t` บน spline `[Observed]`
- **`how-its-wired`**: รองรับหลายรูปแบบสายไฟ (เช่น AC/DC, Live/Neutral/Earth) และ styles ผ่าน query param `?flow=` (`dashes`, `comets`, `stream`, `pulse`, `glow`, `inked`, `chevrons`, `dots`) `[Observed]`
- **`learn-arduino`**: ใช้ `ShaderMaterial` บน `layers.set(1)` เพื่อไม่ให้ผ่าน outline pass `[Observed]`

### สูตรขับเคลื่อนเม็ดกระแสที่สม่ำเสมอ (Uniform Arc-Length Flow)
1. **Normalized Arc-Length Sampling**: แบ่งเส้นโค้งเป็น LUT (Lookup Table) ตามระยะทางจริงเพื่อไม่ให้เม็ดกระแสเร่ง/ช้าผิดเพี้ยนช่วงโค้งหักศอก `[Inferred]`
2. **Phase Accumulation (ไม่ใช่ `time * current` ตรงๆ)**:
   ```text
   phase = (phase + sign(I) * clamp(|I| * paceScale, 0, maxSpeed) * dt) mod 1.0
   ```
   เหตุผล: หากใช้ `t = now * I` ตรงๆ เมื่อผู้เรียนหมุนปรับตัวต้านทาน `R` ค่า `I` จะกระโดดทำให้เม็ดกระแสวาร์ปถอยหลังได้ การสะสม `phase += speed * dt` ทำให้เม็ดไหลลื่นต่อเนื่อง `[Inferred]`
3. **Zero-Current & Reduced Motion**:
   - เมื่อวงจรเปิด (Switch OFF) หรือฟิวส์/เบรกเกอร์ทริป (`I ≈ 0`) ให้หยุดอัปเดต phase (หรือจางความสว่าง) `[Observed]`
   - เมื่อ `prefers-reduced-motion: reduce` ทำงาน ให้หยุดแอนิเมชันเม็ดวิ่งแล้วแสดงลูกศรบอกทิศแบบ static แทน `[Inferred]`
4. **อัปเดต `InstancedMesh` Matrix**: คำนวณ `position = curve.getPointAt(u)` และ `quaternion.setFromUnitVectors(UP, tangent)` แล้วเรียก `mesh.instanceMatrix.needsUpdate = true` ใน `requestAnimationFrame` `[Inferred]`

---

## 4. Behavioral State Machine & Transient Solver

### 4.1 Circuit & Transient Solver (`solve()` / `step(dt)`)
แทนที่จะนำเข้าเครื่องมือหนักอย่าง SPICE/WASM ซึ่งเว็บต้นแบบไม่ใช้เลย (`workersCaptured: []`, ไม่มี `.wasm`) `[Observed]` ให้แยกกลไกคำนวณเป็น 2 ชั้น:

1. **Steady-State DC / Nodal Solver (`solve(params)`)**:
   - คำนวณกฎของโอห์ม, ตัวแบ่งแรงดัน (Voltage Divider), กระแสผ่าน LED (`I = max(0, (Vs - Vf) / R)`), กำลังไฟฟ้า (`P = V * I`), และโหลดขนาน/อนุกรม `[Observed]` `[Inferred]`
   - **Device Failure Guard (`onBurn` / `trip`)**: ตรวจสอบขีดจำกัดอุปกรณ์ เช่น กระแส LED เกินพิกัด (`I > I_max`) ให้เข้าสถานะ `burned` และทริกเกอร์เอฟเฟกต์ควัน/ประกายไฟ, หรือในระบบไฟบ้านเทียบกระแสโหลดกับ Trip Curve ของ MCB (`Type B/C/D`) `[Observed]`
2. **Transient ODE Stepper (`step(dt, state)`)**:
   - **Clamp `dt` เสมอ**: ตัวอย่าง `dt = Math.min(rawDt, 0.05)` เพื่อกันกราฟ RC หรือ 555 Timer เพี้ยนเมื่อสลับแท็บหรือเฟรมเรตตก (สังเกตพบใน `#astable` บน software WebGL ที่คลื่นหยาบขึ้นตาม `dt`) `[Observed]`
   - **Exponential RC Update (Exact Discrete Step)**: แทนที่จะใช้ Euler ธรรมดา (`vc += (vs - vc) / tau * dt`) ซึ่งไม่เสถียรเมื่อ `dt` ใกล้ `tau` ให้ใช้สูตรแม่นยำ:
     $$V_C(t + \Delta t) = V_{\text{target}} + (V_C(t) - V_{\text{target}}) \cdot e^{-\Delta t / (R C)}$$
     สูตรนี้ไม่มีวัน overshoot แม้ `dt` ใหญ่กว่า `tau` `[Inferred]`
   - **Hysteresis State Machine**: สำหรับวงจรอย่าง 555 Astable หรือ Thermostat ใช้เกณฑ์ล่าง/บน (`1/3 Vcc` ↔ `2/3 Vcc`) เพื่อพลิกสถานะ output `high ↔ low` `[Observed]`
   - **Live Circular Buffer**: เก็บ `(t, v)` ย้อนหลัง ~10 วินาทีลง Ring Buffer เพื่อส่งให้ SVG Time-Series Chart วาดเส้นโค้งและเส้นอ้างอิง (`63% · after one τ`, `PVC 70 °C`) `[Observed]` `[Inferred]`

### 4.2 Dedicated Per-Lesson Behavioral State Machine (สำหรับ Arduino / Embedded)
ใน `learn-arduino` ระบบ **ไม่ใช้ `avr8js` WASM หรือ C++ compiler** `[Observed]` แต่ใช้ **Behavioral State Machine เฉพาะบทเรียน (16 โหมด)** ที่จำลองสถานะพิน (`HIGH`/`LOW`/PWM duty), Serial output และเสียง Buzzer ให้ตรงกับโค้ดตัวอย่าง `[Observed]`

- **เมื่อไหร่ควรใช้ Behavioral State Machine**: เมื่อบทเรียนเน้น Guided Parameter Tinkering (กดปรับ `delay`, สี LED, ค่าความต้านทาน, ระยะ ultrasonic) ที่ต้องการความเร็วสูง, payload เล็ก, และ 0 โอกาส compile error `[Inferred]`
- **เมื่อไหร่ควรขยับไป `avr8js` (WASM)**: เฉพาะเมื่อต้องการให้ผู้เรียนพิมพ์ C++/Arduino code อิสระและ compile จริงใน sandbox `[Observed]` `[Inferred]`

---

## 5. Code Line Tracer & Inline Parameter Tokens

รูปแบบการเชื่อมโค้ดกับวงจรใน `learn-arduino`:
1. **Read-Only Tokenized Code + Inline `<button class="param" data-param="...">`**: แทนที่จะฝัง Monaco Editor หนักๆ ให้ render `<pre><code>` ที่มีปุ่มกดแก้ไขค่าพารามิเตอร์ฝังอยู่ในบรรทัดโค้ด (เช่น `delay([500])`) เมื่อคลิกจะอัปเดตทั้งค่าในโค้ด, State Machine, และ Part Inspector พร้อมกัน `[Observed]`
2. **Timeline Execution Tracer**: เก็บคิวลำดับขั้นการทำงานของ `loop()` เช่น `[ { line: 4, durationMs: 500, pins: { D13: 1 } }, { line: 5, durationMs: 500, pins: { D13: 0 } } ]` `[Inferred]` แล้วเลื่อนไฮไลต์บรรทัดปัจจุบันด้วย `transform: translateY()` บน overlay band (`.hl-band`) เพื่อเลี่ยง layout thrashing `[Inferred]`
3. **Upload Phase + Serial Monitor**: เมื่อกด Run จำลองช่วง `"Uploading…"` สั้นๆ (กะพริบ TX/RX) ก่อนเข้าสถานะ `running` และส่งข้อความเข้า Ring-Buffer DOM List (จำกัด ~40 บรรทัดล่าสุดตามที่พบใน `learn-arduino`) `[Observed]`

---

## 6. Web Audio API Tone & Fault Feedback

ทั้ง `electronics-101` (บท 555 Tone Generator) และ `learn-arduino` (Buzzer / Mini Piano) สังเคราะห์เสียงสดผ่าน **Web Audio API** โดยไม่โหลด `.mp3`/`.wav` `[Observed]` (ส่วน `how-its-wired` ไม่มีระบบเสียงในเว็บต้นแบบ `[Observed]`):

- **Lazy Initialization**: สร้าง `new AudioContext()` เมื่อผู้ใช้คลิกเปิดเสียงหรือกด Run เท่านั้น เพื่อผ่านกฎ Autoplay policy ของเบราว์เซอร์ `[Observed]` `[Inferred]`
- **Anti-Click Gain Envelope**: ใช้ `gain.setTargetAtTime(targetGain, ctx.currentTime, 0.015)` แทนการตั้ง `.value = 0` ทันที เพื่อป้องกันเสียงดัง "ป๊อก" (click artifact) `[Observed]` `[Inferred]`
- **Waveforms**:
  - Square wave (`osc.type = 'square'`) สำหรับจำลอง 555 Timer speaker และ Piezo buzzer `[Observed]`
  - Short noise/pulse burst (ทางเลือกเสริมสำหรับเสียง Spark / MCB trip) `[Inferred]`
- **Visibility Auto-Mute**: ผูก `document.addEventListener('visibilitychange', ...)` เพื่อลด gain เป็น 0 ทันทีเมื่อผู้ใช้สลับแท็บหรือพับหน้าต่าง `[Observed]`

---

## 7. สรุปข้อจำกัดและความมั่นใจของข้อมูล

- **งานออกแบบภาพ 3D ใน `how-its-wired`**: เนื่องจาก WebGL ล้มเหลวใน headless Chromium ระหว่างการเก็บภาพ (`3D VIEW UNAVAILABLE`) รายละเอียดชิ้นส่วน 3D เชิงลึกยืนยันจาก JS bundle (`[Observed]`) แต่ลักษณะแสงเงาจริงเมื่อรันบน GPU เป็น `[Unknown]`
- **หน้าต่าง Modal Breadboard และ Audio ของ `#tone`**: ตรวจยืนยันโครงสร้างฟังก์ชัน `.bv-glow`, `.bv-part`, `OscillatorNode` จาก DOM telemetry และ JS bundle (`[Observed]`) แต่ยังไม่ได้ทดสอบคลิกเปิดหน้าต่างและวัดสัญญาณเสียงจริงบนเบราว์เซอร์ (`[Unknown]`)
