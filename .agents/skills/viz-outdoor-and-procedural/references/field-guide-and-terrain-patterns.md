# Field Guide, Dual-Mode & Procedural Terrain Patterns

เอกสารอ้างอิงเชิงสถาปัตยกรรมสำหรับ Sub-skill `viz-outdoor-and-procedural` สังเคราะห์จากรายงานวิเคราะห์ [`backcountry-101.md`](../../../../docs/interactive-learning-analysis/sites/backcountry-101.md), [`fable-rover.md`](../../../../docs/interactive-learning-analysis/sites/fable-rover.md) และ [`visualization-taxonomy.md`](../../../../docs/interactive-learning-analysis/synthesis/visualization-taxonomy.md)

> **เกณฑ์ความมั่นใจ:** `[Observed]` = พบโดยตรงใน DOM, network logs, telemetry หรือ JS bundle ของเว็บต้นแบบ; `[Inferred]` = สรุปแนวทางออกแบบซ้ำจากการสังเคราะห์; `[Unknown]` = ส่วนที่ไม่ได้เปิดตรวจครบทุกไฟล์/ทุกเฟรม

---

## 1. Dual-Mode Architecture: Step-by-Step vs Explore Gallery Mode

เว็บสอนทักษะภาคสนามที่มีทั้ง "วิธีทำทีละขั้น" และ "การจำแนก/สำรวจวัตถุ" สามารถใช้ **Unified Lesson Shell** เดียวกันแล้วสลับพฤติกรรมตาม `kind: 'step' | 'explore'` `[Observed]`:

| มิติเปรียบเทียบ | โหมด Step-by-Step (เช่น 14 บทใน `backcountry-101`) | โหมด Explore Gallery (เช่น 5 บทใน `backcountry-101`) |
|---|---|---|
| **เป้าหมายการสอน** | ปฏิบัติตามลำดับขั้นตอนที่ถูกต้อง (`Stages` -> `Steps`) `[Observed]` | สังเกตจุดเด่นและแยกแยะความปลอดภัย (`Items` / `Features`) `[Observed]` |
| **ตัวควบคุมหลัก** | Timeline Player (`Play/Pause`, `Restart`, Speed `1× / 1.5× / 2×`) `[Observed]` | Subject Selector + Category Filter Deck (`All`, `Food`, `Wildlife`, `Safety`...) `[Observed]` |
| **แท็บใน Info Card** | `INSTRUCTIONS` (พร้อม SVG progress ring) / `EXPLANATION` / `TIPS` `[Observed]` | **`IDENTIFY`** / `EXPLANATION` / `TIPS` `[Observed]` |
| **การโต้ตอบบน 3D Stage** | Auto-play tween + กด `<` / `>` ข้ามขั้น + 3D Callout Pins `[Observed]` | Hover highlight (`is-pickable`) + **3D Raycast Picking** + Auto-camera framing `[Observed]` |
| **ตัวบ่งชี้ความเสี่ยง** | แนะนำลำดับที่ถูกต้องและข้อควรระวังใน `TIPS` `[Observed]` | ป้าย Verdict ชัดเจน (`safe` / `caution` / `danger`) + feature anchors `[Observed]` |

### กลไก Auto-Framing หลบ Overlay UI (Safe `room` Bounds)
ในโหมด Explore เมื่อผู้เรียนคลิกที่วัตถุบนฉาก 3 มิติหรือเลือกหัวข้อจากการ์ด:
1. คำนวณ `Box3` ของ target group แล้ว project มุมทั้ง 8 เข้าสู่ camera space `[Observed]` `[Inferred]`
2. คำนวณพื้นที่ว่างจริง (`room` bounds) ของ `<canvas>` ที่ไม่โดนการ์ดขวา (`Lesson Info Card`) และแถบล่าง (`Bottom Stage Strip`) บัง `[Observed]`
3. ปรับ `camera.zoom` (สำหรับ `OrthographicCamera` มุม isometric เช่น `azimuth: 45°`, `elevation: 41°`) และเลื่อน `controls.target` เพื่อให้วัตถุอยู่กึ่งกลางของ safe `room` area พอดี `[Observed]` `[Inferred]`
4. หากเปิด `prefers-reduced-motion: reduce` ให้ข้าม animation glide แล้ว snap กล้องไปยังตำแหน่งเป้าหมายทันที `[Observed]` `[Inferred]`

### Timeline Engine ที่ Replay / Seek ได้แม่นยำ
- แยก **Keyframes (`pose`)** กับ **Tweens (`run(tl, ctx)`)** ออกจากกัน เพื่อให้สามารถ `seek(?t=)` หรือกระโดดไปยัง `?step=stage.step` ได้ทันทีโดยไม่สะสมความคลาดเคลื่อน `[Observed]` `[Inferred]`
- ทำ **Delta-Time Clamping** (เช่น จำกัด `dt <= 0.4s`) เพื่อกันแอนิเมชันกระโดดข้ามเฟรมเมื่อผู้ใช้สลับแท็บเบราว์เซอร์กลับมา `[Observed]`
- รองรับ easings มาตรฐาน (`linear`, `in`, `out`, `inOut`, `outBack`, `outBounce`) และช่วงค้างท้ายขั้น (`hold = 1s`) ก่อนขยับไป step ถัดไป `[Observed]`

---

## 2. Canvas2D Procedural Terrain & Topographic Map (Zero Mapbox API)

ไม่ต้องพึ่ง Mapbox, MapLibre หรือ vector tile server ภายนอก โดยเลือกใช้ได้ 2 ระดับตามความต้องการของบทเรียน:

### ระดับ A: Canvas2D Topographic Ground + Spatial Clearing (`backcountry-101` Pattern)
1. **วาดแผนที่ลง Offscreen Canvas2D** (เช่น `2048×1009`) โทนกระดาษอุ่น (`#f2e8d5`) ด้วยเส้นชั้นความสูง (`contours`), โซนป่า/หิน และเส้นพิกัดกริด แล้วนำไปทำเป็น `CanvasTexture` บนพื้นระนาบ Three.js `[Observed]`
2. **Spatial `clear` Radius Filter**: แต่ละบทเรียนกำหนดพิกัดจุดฝึกและรัศมี `clear` เพื่อซ่อนต้นไม้ พุ่มไม้ หรือหิน (`mapSymbols`) ที่อยู่ในรัศมีรอบจุดตั้งแคมป์/จุดปฏิบัติอัตโนมัติ ทำให้ฉากหลังดูเป็นธรรมชาติโดยไม่บังตัวแบบ 3 มิติ `[Observed]`
3. **Compass Sync**: หมุนพื้นแผนที่หรือทิศเหนือของเข็มทิศ UI สัมพันธ์กับมุม azimuth ของ `OrbitControls` (พร้อมปุ่มรีเซ็ตทิศเหนือ `Home` และ `?heading=<deg>`) `[Observed]`

### ระดับ B: Procedural 3D Heightfield + Contour Shader (`fable-rover` Pattern)
1. **CPU–GPU Heightfield Parity**: ใช้ฟังก์ชันความสูง $h(x, z)$ เดียวกัน (FBM noise + analytical ridges/craters/channels) หรือคำนวณบน CPU ลง `Float32Array` grid แล้วอัปโหลดเป็น `DataTexture` ให้ vertex shader อ่านโดยตรง เพื่อไม่ให้วัตถุ 3 มิติลอยหรือจมดิน `[Observed]` `[Inferred]`
2. **Contour Lines ด้วย `fwidth()`**: ใน fragment shader (`onBeforeCompile`) คำนวณ `abs(fract(vElevation / interval) - 0.5) / fwidth(vElevation / interval)` เพื่อวาดเส้นชั้นความสูงที่ความหนาคงที่บนทุกมุมกล้อง `[Observed]` `[Inferred]`

---

## 3. 3D Ink-Outline Procedural Props (Zero `.glb`)

ทุกชิ้นส่วนในฉากสามารถสร้างด้วยโค้ดคณิตศาสตร์ 100% เพื่อลดขนาด bundle และปรับแต่งตามพารามิเตอร์บทเรียนได้ทันที `[Observed]`:

1. **Procedural Geometry Kit**:
   - กิ่งไม้ เชือก เถาวัลย์ ท่อ → `CatmullRomCurve3` + `TubeGeometry` `[Inferred]`
   - ท่อนฟืน หินเหลี่ยม เต็นท์ กล่อง → `CylinderGeometry` / `LatheGeometry` / `ExtrudeGeometry` พร้อม noise displacement บน vertex `[Inferred]`
   - ต้นไม้ หญ้า ก้อนหินจำนวนมาก → `InstancedMesh` (ใช้ draw call เดียวต่อชนิด) `[Observed]`
   - เอฟเฟกต์ควัน ไฟ วงคลื่นน้ำ → Particle sprites / rings (`fx.puffs`, `rings`) `[Observed]`
2. **เทคนิคเส้นขอบหมึก (Ink Outline) 2 แนวทาง**:
   - **Normal + Depth Post-Processing (`backcountry-101`)**: เรนเดอร์ฉากลง `normalTarget` + `depthTexture` แล้วรัน full-screen `ShaderMaterial` ตรวจขอบจาก (a) ความต่าง view-space normals, (b) linear depth discontinuities และ (c) buffer ID (`uId` ต่อวัตถุ + per-vertex `inkSubId` สำหรับแยกขอบชิ้นส่วนเล็กๆ ที่ซ้อนกัน เช่น กิ่งไม้กับกองไฟ) แล้ววาดเส้นหมึก (`thickness ~ 2.1`, สี `#1f160f`) ทับ `[Observed]`
   - **Inverted-Hull Outline (`fable-rover`)**: สำหรับวัตถุ `InstancedMesh` อย่างก้อนหิน ใช้ mesh คู่ขนาน `side: THREE.BackSide` ที่ดัน vertex ตาม normal เล็กน้อยใน `onBeforeCompile` (`transformed += normalize(position) * outlineWidth`) โดยแชร์ `instanceMatrix` เดียวกัน `[Observed]`
3. **Procedural Texture Fallback**: เมื่อไม่มี sprite texture (`/textures/textures.webp`) ให้สร้าง Canvas2D procedural textures (เปลือกไม้, ดิน, หิน, ผ้าใบ) ขนาด `512×512` ด้วย noise/gradient แทน `[Observed]` `[Inferred]`

---

## 4. Time-Sliced `MessageChannel` Builder & Thumbnail Generation

การสร้างฉาก 3 มิติที่มีเมชจำนวนมากพร้อมกันตอนเปลี่ยนบทเรียนทำให้หน้าเว็บค้าง ส่วนการเรนเดอร์ thumbnail 3D ทั้ง 19–68 ภาพรวดเดียวตอน boot ก็ทำให้ preloader ค้างบน software WebGL `[Observed]`:

### Time-Sliced Generator Runner (`MessageChannel`)
- แทนที่จะเรียก `buildScene()` แล้ว return `Group` ทันที ให้เขียน `function* createWorld(stage)` ที่ **`yield` หลังสร้าง prop หรือกลุ่มเมชแต่ละส่วนเสร็จ** `[Observed]`
- Schedule การ `next()` ผ่าน `MessageChannel` (`port1.postMessage(null)` / `port2.onmessage`) แทน `setTimeout(..., 0)` เพื่อหลีกเลี่ยง 4ms clamping ของ browser timers `[Observed]` `[Inferred]`
- คุม **Frame Budget**:
  - `6ms` ต่อรอบ เมื่อมีฉากกำลังเรนเดอร์/เล่นอยู่ `[Observed]`
  - `12ms` ต่อรอบ เมื่ออยู่ในช่วงว่าง `[Observed]`
- ผูก **Cancellation Token** ประจำ generation ปัจจุบัน: หากผู้ใช้คลิกเปลี่ยนบทเรียนระหว่างที่บทเก่ายังสร้างไม่เสร็จ ให้หยุด generator เดิมและ `dispose()` ชิ้นส่วนที่สร้างค้างไว้ทันที `[Inferred]`

### Thumbnail Pipeline: Pre-Baked Atlas vs `?thumbs=live`
- **Production (แนะนำ)**: รวมภาพตัวอย่างเป็น **Sprite Atlas WebP 1 ไฟล์ต่อบทเรียน** (`/thumbs/{id}.webp`) โหลดครั้งเดียวแล้วใช้ Canvas2D `drawImage()` ตัดแบ่งเป็น `blob:` PNG URLs (หรือ `ImageBitmap`) แล้ว cache ไว้ใน `Map` `[Observed]`
- **Dev / No-Atlas Mode (`?thumbs=live`)**: หากยังไม่มีไฟล์ atlas ให้ใช้ offscreen WebGL renderer ขนาดย่อม (`240×240`) ถ่ายภาพ prop ทีละชิ้นผ่าน **Time-sliced queue** (1–2 ภาพต่อ frame) หลัง UI boot เสร็จแล้ว เพื่อไม่ให้บล็อกหน้าจอเริ่มต้น `[Observed]` `[Inferred]`

---

## 5. LRU Chunk Cache & Hover Prefetch

- **Code Splitting ต่อบทเรียน**: แยก metadata ทั้งหมดไว้ใน main registry แต่แยก `world-{id}.ts` และ `thumbs-{id}.ts` เป็น dynamic `import()` chunks `[Observed]`
- **Device-Memory-Aware LRU Cache**:
  - ตรวจ `navigator.deviceMemory` (fallback เป็นค่ากลางเมื่อ browser ไม่เปิดเผย เช่น Firefox/Safari) `[Observed]` `[Inferred]`
  - กำหนดความจุ `maxEntries = deviceMemory <= 4 ? 2 : 4` `[Observed]`
  - เมื่อ `Map.size > maxEntries` ให้ลบ key เก่าสุด (first key ใน `Map`) แล้วเรียก `dispose()` กับทุก `BufferGeometry`, `Material`, และ `Texture` ใน scene graph นั้นทันที `[Observed]`
- **Hover / Focus Prefetch (`onPreviewLesson`)**: เมื่อผู้ใช้ hover หรือ keyboard-focus บนปุ่มบทเรียนใน Sidebar หรือ All-Lessons Drawer ให้สั่ง dynamic `import()` chunk และ fetch thumbnail atlas ล่วงหน้า `[Observed]`

---

## 6. `URLSearchParams` Deep-Link & Debug Params

ใช้ `URLSearchParams(window.location.search)` คู่กับ `history.replaceState(null, '', url)` (แทน hash routing หรือ `pushState` เพื่อไม่ให้ปุ่ม Back พาหลุดไปค้างใน step ย่อย) `[Observed]`:

| Query Param | หน้าที่และพฤติกรรม | ล้างค่าเมื่อสลับบท? | แหล่งอ้างอิง |
|---|---|---|---|
| `?lesson=<id>` | เลือกบทเรียน; หากเข้า `/` หรือ `<id>` ไม่พบ ให้ fallback ไปบทแรกและ `replaceState` URL ทันที | อัปเดตเป็นบทใหม่ | `backcountry-101` `[Observed]` |
| `?step=<stage>.<step>` | กระโดดไปยัง stage และ step ที่ระบุตอน boot (เช่น `?step=2.1`) | **ล้างออก** | `backcountry-101` `[Observed]` |
| `?t=<seconds>` | Seek เวลาแอนิเมชันของ step ปัจจุบัน | **ล้างออก** | `backcountry-101` `[Observed]` |
| `?end` | แสดงผลลัพธ์ปลายทางของ step ที่เลือกทันที | **ล้างออก** | `backcountry-101` `[Observed]` |
| `?paused` | หยุด auto-play ตั้งแต่โหลดเสร็จ | **ล้างออก** | `backcountry-101` `[Observed]` |
| `?heading=<deg>` | ตั้งมุม azimuth เริ่มต้นของกล้อง (องศา) | คงไว้ / ตามโหมด | `backcountry-101` `[Observed]` |
| `?thumbs=live` | บังคับถ่าย thumbnail 3D แบบ live แทนการใช้ sprite atlas (สำหรับ dev) | คงไว้ (session debug) | `backcountry-101` `[Observed]` |
| `?lang=<code>` | กำหนดภาษา UI และ sync ลง `localStorage` | คงไว้ | `backcountry-101` `[Observed]` |
| `?terrain=&mode=&on=&off=&view=` | (แนวเสริมสำหรับ Sandbox ภูมิประเทศ) เลือก terrain profile, render mode และ layer flags | ตามสภาพแวดล้อม | `fable-rover` `[Observed]` |

---

## 7. จุดที่ยังไม่ยืนยัน (`[Unknown]`) และข้อควรระวัง

- **สูตรปั้น geometry รายบทเรียน (`world-*.js` & `props-*.js`)**: รายงาน Phase 1–2 ไม่ได้ดึงโค้ดครบทั้ง 19 ไฟล์เพื่อหลีกเลี่ยงการยิง request หนัก จึงทราบเพียงสถาปัตยกรรม generator, shader และ registry หลัก `[Unknown]`
- **จังหวะ reveal ของโหมด Explore ใน screenshot (`forage`)**: ภาพทดสอบนิ่งที่ 2,500ms ยังติดคลาส `is-revealing` และ thumbnail บางจุดรอ decode `blob:` จึงต้องทดสอบจริงว่า pipeline `Image.decode()` + generator budget เพียงพอกับอุปกรณ์เป้าหมาย `[Observed]` `[Unknown]`
