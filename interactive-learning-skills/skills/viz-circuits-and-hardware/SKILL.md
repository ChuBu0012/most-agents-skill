---
name: viz-circuits-and-hardware
description: ออกแบบและสร้างสื่อการเรียนรู้แบบ Interactive สำหรับวงจรไฟฟ้า อิเล็กทรอนิกส์ และฮาร์ดแวร์ embedded ที่ซิงค์ฉาก 3D/Analogy, เม็ดกระแสไฟฟ้า (current flow beads), ผังวงจร 2D SVG schematic/breadboard, กราฟ oscilloscope/time-series, code line tracer และ Web Audio API tone feedback เข้าด้วยกัน ใช้เมื่อผู้ใช้ต้องการสร้างบทเรียนหรือ simulator เช่น วงจรไฟฟ้า, LED กับตัวต้านทาน, RC circuit, 555 timer, เดินสายไฟบ้าน/MCB, Arduino, breadboard, schematic, current flow, oscilloscope หรือเสียง buzzer ด้วย Web Audio
---

# Viz: Circuits & Hardware Interactive Learning

สร้างบทเรียนวงจรไฟฟ้าและฮาร์ดแวร์ฝังตัวแบบหลายมุมมองซิงค์กันทันที (3D Workbench / Analogy ↔ 2D SVG Schematic & Breadboard ↔ Live Chart ↔ Code Tracer / Web Audio) โดยใช้รูปแบบจากงานวิจัยเว็บต้นแบบ `electronics-101`, `learn-arduino` และ `how-its-wired` `[Observed]`

อ่านรายละเอียดสถาปัตยกรรมเชิงลึกได้ที่ [references/circuit-sim-and-schematic-sync.md](references/circuit-sim-and-schematic-sync.md) และเริ่มต้นเขียนโค้ดจาก [templates/circuit-bead-sim.ts](templates/circuit-bead-sim.ts) (ดูสรุปสำหรับผู้ใช้ที่ [README.md](README.md))

---

## เมื่อไหร่ควรใช้ / ไม่ควรใช้

### ควรใช้เมื่อ
- สร้างบทเรียน **วงจรไฟฟ้า/อิเล็กทรอนิกส์** (กฎของโอห์ม, **LED กับตัวต้านทาน**, RC Charging/Water-Tank Analogy, 555 Timer, โลจิกเกต, หรือระบบไฟบ้าน + MCB Trip Curve) ที่ต้องเห็นกระแสไหล แรงดันตกคร่อม และผลลัพธ์เมื่อปรับค่าอุปกรณ์ `[Observed]`
- สร้างสื่อสอน **Arduino / Embedded / Breadboard** ที่เชื่อมการต่อสายเข้ากับโค้ดแบบ **Guided Parameter Tinkering** (คลิกแก้ค่าในโค้ด + `Code Line Tracer` + Serial Monitor) `[Observed]`
- ต้องการสถาปัตยกรรม **Progressive Enhancement** ที่มี Interactive 2D SVG Schematic ทำงานได้สมบูรณ์เป็น `.no-webgl` fallback เมื่อ GPU/WebGL2 ไม่พร้อม `[Observed]`

### ไม่ควรใช้เมื่อ
- ต้องการ **SPICE simulator ระดับวิศวกรรม** หรือ **Full C++ IDE + AVR emulator เต็มรูปแบบ** (เว็บต้นแบบทั้ง 3 แห่งไม่ใช้ `avr8js` WASM หรือ SPICE solver แต่ใช้ Behavioral State Machine และ Transient ODE เฉพาะบทเรียน) `[Observed]` `[Inferred]`
- เป็นกราฟิกอัลกอริทึม/โครงสร้างข้อมูล/SQL/เครือข่ายที่ไม่เกี่ยวกับไฟฟ้า (ให้ใช้หมวด 2.5D Isometric หรือ DOM+SVG แทน) `[Observed]`

---

## ขั้นตอนทำงาน

1. **นิยาม Shared `partId` Registry & Lesson Schema**:
   - กำหนด `partId` เดียว (เช่น `supply`, `resistor`, `led`, `switch`, `cap-1`) เพื่อผูก 3D Mesh, SVG `<g role="button" data-part="...">`, Breadboard `(col, row)` และปุ่มพารามิเตอร์ในโค้ดเข้าด้วยกัน `[Observed]` `[Inferred]`
   - แยกกลุ่มบทเรียนว่าจะใช้ **DC/Transient Solver** (`solve()` / `step(dt)`) หรือ **Per-Lesson Behavioral State Machine** (สำหรับ Arduino / MCU) `[Observed]`
2. **สร้าง Solver & Guardrails ก่อนทำ UI/3D** (ดูตัวอย่างใน [templates/circuit-bead-sim.ts](templates/circuit-bead-sim.ts)):
   - Clamp `dt <= 0.05` วินาที และใช้สูตร exact exponential สำหรับ RC transient เพื่อกันกราฟแกว่งเมื่อเฟรมเรตตก `[Observed]` `[Inferred]`
   - เพิ่มเงื่อนไขความปลอดภัย/ความผิดปกติของอุปกรณ์ (`onBurn` เมื่อกระแส LED เกินพิกัด หรือ `trip` ตามเส้นโค้ง MCB Type B/C/D) `[Observed]`
   - เก็บประวัติจุด `(t, v, i)` ลง Circular Buffer (~10 วินาที) สำหรับกราฟ Time-Series / Oscilloscope `[Observed]` `[Inferred]`
3. **สร้าง Interactive 2D SVG Schematic & Breadboard Layer (Fallback-first)**:
   - เรนเดอร์ผังวงจรด้วย `<svg class="schematic">` พร้อม `<g role="button" data-part="...">` ที่คลิกแก้ค่าได้โดยตรง `[Observed]`
   - หากมี Breadboard view ให้ใช้พิกัดกริด `(col, row)` ร่วมกัน และรองรับโหมด X-ray เผยรางโลหะภายใน `[Observed]` `[Inferred]`
   - ห่อหุ้มสถานะ `.no-webgl` ให้ UI แผนภาพ 2D, Part Inspector, Charts และ Maths ทำงานครบ 100% แม้ไม่มี WebGL2 `[Observed]`
4. **ต่อ WebGL2 3D Stage, Current Flow Beads & Overlays (Progressive Layer)**:
   - ใช้ **Procedural Geometry + `CanvasTexture`** (แถบสีตัวต้านทาน, silkscreen บอร์ด, สเกลแท็งก์น้ำ) ร่วมกับ Toon/Inverted-Hull หรือ Normal+Depth outline shader — ไม่จำเป็นต้องโหลด `.glb` `[Observed]`
   - แยกเอฟเฟกต์โปร่งใส (แสง LED, คลื่นเซนเซอร์, เม็ดกระแส) ไว้ที่ Three.js `layers.set(1)` เพื่อไม่ให้ถูก outline pass ตีเส้นขอบดำ `[Observed]`
   - ขับเม็ดกระแส (`InstancedMesh` หรือ UV-scrolling shader) ด้วย **phase accumulation** (`phase += pace * dt`) ตาม arc-length ของสายไฟ และเคารพ `prefers-reduced-motion` `[Inferred]`
   - Project พิกัด 3D → 2D สำหรับ Callout Labels พร้อม 2D collision avoidance เพื่อไม่ให้บัง HUD `[Observed]`
5. **เชื่อม Code Line Tracer, Serial Monitor & Web Audio Feedback (ถ้ามี)**:
   - สำหรับบทเรียน Arduino ใช้ `<pre><code>` แบบ read-only ที่มี `<button class="param" data-param="...">` และ timeline tracer (`[[line/token, durationMs]]`) คู่กับ ring-buffer Serial Monitor `[Observed]`
   - สำหรับบทเรียนเสียง (Buzzer / 555 Tone) สร้าง `AudioContext` แบบ lazy หลัง user interaction พร้อม `OscillatorNode` (`square`), `setTargetAtTime` anti-click และ `visibilitychange` auto-mute `[Observed]` `[Inferred]`

---

## สิ่งที่ต้องเตรียม

| รายการ | มาตรฐานจากเว็บต้นแบบ | ทางเลือกที่ไม่ต้องพึ่งของหนัก |
|---|---|---|
| **3D Models & Textures** | Procedural Three.js + Canvas2D `CanvasTexture` (ไม่มี `.glb`/`.gltf`) `[Observed]` | ใช้ Three.js Primitives (`Box`, `Cylinder`, `TubeGeometry`) หรือ low-poly `.glb` เฉพาะชิ้นส่วนซับซ้อน (เช่น มอเตอร์ผ่าซีก) `[Inferred]` |
| **MCU / Circuit Engine** | Pure JS/TS `solve()`/`step(dt)` และ Behavioral State Machine (ไม่มี `avr8js` WASM / Workers) `[Observed]` | ใช้ [templates/circuit-bead-sim.ts](templates/circuit-bead-sim.ts) สำหรับ DC/RC; เพิ่ม `avr8js` เฉพาะเมื่อต้องรันโค้ด C++ อิสระ `[Inferred]` |
| **2D Graphics & Charts** | Inline SVG (`svg.schematic`, `svg.leaders`, time/XY/log-log/truth charts) `[Observed]` | เขียน pure function `(state, telemetry) => svg` แทนการพึ่ง library กราฟใหญ่ๆ `[Inferred]` |
| **Fonts & Audio** | Self-hosted `JetBrains Mono` + sans (`Barlow`/`Asap`/`Sofia Sans`) และ Web Audio API สด `[Observed]` | โหลดจาก `@fontsource` (OFL) และใช้ `createCircuitAudioFeedback()` ใน template แทนไฟล์ `.mp3` |
| **Browser APIs** | WebGL2 (optional fallback), SVG DOM, Web Audio API, `localStorage`, ไม่ต้องใช้ `COOP`/`COEP` `[Observed]` | ตรวจ `prefers-reduced-motion` และเตรียม `.no-webgl` fallback เสมอ |

---

## ข้อผิดพลาดที่พบบ่อย

1. **Pre-render 3D Thumbnails ทั้งหมดใน Main Thread ตอนเปิดเว็บ**: เว็บต้นแบบ `electronics-101` (68 บท) และ `learn-arduino` (16 บท) ค้างหน้า loader นานบนเครื่องสเปกต่ำ/headless เพราะเรนเดอร์ WebGL thumbnails รวดเดียว `[Observed]` → **แก้ด้วย** Pre-baked WebP sprite atlas ตอน build หรือ lazy-render เฉพาะบทที่เปิด `[Inferred]`
2. **คูณ `time * current` ตรงๆ ในแอนิเมชันเม็ดกระแส**: ทำให้เม็ดกระแสกระโดด/วิ่งย้อนหลังทันทีเมื่อผู้ใช้เลื่อน slider เปลี่ยนค่า `R` `[Inferred]` → **แก้ด้วย** สะสม `phase += flowPace * dt` ต่อเฟรม
3. **ไม่ Clamp `dt` ใน Transient Solver**: ทำให้กราฟ RC หรือคลื่น 555 Timer เพี้ยนเป็นหยักหรือระเบิดเมื่อสลับแท็บหรือเฟรมเรตตก (พบอาการคลื่นหยาบขึ้นบน software WebGL ใน `#astable`) `[Observed]` → **แก้ด้วย** `dt = Math.min(rawDt, 0.05)` และ exact exponential decay
4. **เอาเอฟเฟกต์โปร่งใสเข้า Outline Pass**: ทำให้แสง LED glow หรือคลื่นอัลตราโซนิกถูกตีกรอบสีดำ `[Observed]` → **แก้ด้วย** แยกเอฟเฟกต์ไป `layers.set(1)`
5. **ลืม WebGL Fallback & Auto-Mute เสียง**: หากไม่มี `.no-webgl` ผู้ใช้ที่ปิด GPU จะใช้งานบทเรียนไม่ได้เลย และเสียง buzzer จะดังค้างเมื่อสลับแท็บ `[Observed]` `[Inferred]`

---

## เกณฑ์ตรวจว่างานเสร็จ

- [ ] **Multi-View `partId` Sync**: คลิกชิ้นส่วนบน 3D (หรือ 2D Schematic) แล้ว Part Inspector / Code Parameter / ค่าที่แสดงผลซิงค์ตรงกันทั้งหมด
- [ ] **Physical & Transient Accuracy**: เปิด/ปิดสวิตช์, ปรับค่า `R`/`C`/`V` แล้วกระแส (`mA`), แรงดัน (`V`), ความสว่าง LED, สถานะขาด (`burned` / `trip`) และความเร็วเม็ดกระแสเปลี่ยนตามจริงโดยไม่วาร์ปหรือค้าง
- [ ] **`.no-webgl` & `reducedMotion`**: ทดสอบปิด WebGL แล้ว SVG Schematic + Controls + Live Chart ยังสอนได้ครบ; เปิด `prefers-reduced-motion` แล้วเม็ดกระแสหยุดวิ่งโดยไม่ซ่อนทิศทาง
- [ ] **Startup & Audio Hygiene**: ไม่ pre-render 3D thumbnails แบบ blocking ใน main thread ตอนบูต และ Web Audio ปลดล็อกเมื่อคลิก + ตัดเสียงอัตโนมัติเมื่อ `document.hidden === true`
- [ ] **Zero-Copy Compliance**: ไม่มีโค้ด เนื้อหาบทเรียน รูปภาพ หรือ asset ที่คัดลอกจากเว็บต้นแบบ
