# viz-outdoor-and-procedural

> Sub-skill สำหรับสร้างสื่อการเรียนรู้ทักษะภาคปฏิบัติ คู่มือภาคสนาม (Field Guide) และแผนที่ภูมิประเทศ 3 มิติแบบ Dual-Mode (Step-by-step + Explore) ด้วย Procedural Three.js, Ink-Outline Shader และ Canvas2D โดยไม่ต้องพึ่ง `.glb` หรือ Mapbox API

---

## 1. มันคืออะไร

`viz-outdoor-and-procedural` คือชุดพิมพ์เขียวสถาปัตยกรรมและโค้ดเริ่มต้น TypeScript สำหรับสร้าง **Interactive Field Guide & Procedural Terrain Platform** ที่ผสานการสอนลงมือปฏิบัติทีละขั้นตอน (**Step-by-step Timeline**) เข้ากับโหมดสำรวจจำแนกวัตถุ 3 มิติ (**Explore Gallery + Raycast**) บนพื้นหลังแผนที่ภูมิประเทศโทนกระดาษอุ่นและลายเส้นหมึก `[Observed]`
ระบบทั้งหมดทำงานฝั่ง Client ล้วนโดยสร้างทั้งภูมิประเทศ (Topographic Canvas2D / Heightfield) และวัตถุ 3 มิติเชิงขั้นตอน (Procedural Geometry) จึงไม่ต้องโหลดไฟล์ `.glb` หรือเรียก Mapbox API `[Observed]` `[Inferred]`

---

## 2. เหมาะกับงานแบบไหน / ไม่เหมาะกับงานแบบไหน

### เหมาะกับงานแบบไหน
- **คู่มือภาคสนามและทักษะเอาตัวรอด (Outdoor / Survival / Field Manual)**: เช่น การก่อไฟ การกรองน้ำ การผูกเงื่อน การสร้างที่พัก การปฐมพยาบาล หรือการอ่านเข็มทิศที่ผู้เรียนต้องเห็นลำดับการทำจริงรอบทิศทาง `[Observed]`
- **สื่อสอนจำแนกและตรวจลักษณะเด่น (Explore & Identification Gallery)**: เช่น แยกพืชกินได้กับพืชมีพิษ จำแนกเห็ด สัตว์อันตราย รอยเท้า หรือตรวจสอบอุปกรณ์ในชุดยังชีพ พร้อมป้ายตัดสิน `safe` / `caution` / `danger` `[Observed]`
- **ระบบแผนที่ภูมิประเทศเชิงขั้นตอน (Procedural Terrain & Waypoint)**: งานที่ต้องการเส้นชั้นความสูง (`contours`) การกันพื้นที่โล่งรอบจุดฝึก (`clear` radius) หรือจำลองพื้นผิวภูมิประเทศหลายแบบโดยไม่ผูกกับบริการแผนที่ภายนอก `[Observed]` `[Inferred]`

### ไม่เหมาะกับงานแบบไหน
- **แผนภาพซอฟต์แวร์ 2 มิติ / Flow / SQL / Protocol Trace**: งานกลุ่มนี้เหมาะกับ `Inline SVG` + `DOM` เพื่อความคมชัดของข้อความและ payload ที่เบากว่า WebGL2 `[Observed]`
- **งานวิศวกรรมกลไกที่เน้นภาพฉาย Orthographic Tri-View + Cutaway ภายใน**: ให้เลือก `viz-3d-and-mechanical` แทน `[Observed]` `[Inferred]`
- **แอปนำทาง GPS / ข้อมูลภูมิศาสตร์โลกจริง (GIS Tiles / Street Maps)**: การสร้างด้วย Canvas2D Procedural Map ใช้เพื่อจำลองพื้นที่เชิงการศึกษา ไม่ใช่แผนที่ถนนหรือภาพถ่ายดาวเทียมจริง `[Inferred]`

---

## 3. ตัวอย่างคำสั่งที่ใช้เรียก

คัดลอก prompt ด้านล่างไปใช้สั่ง Agent ได้ทันที:

**ตัวอย่างที่ 1 — สร้างคู่มือภาคสนาม Dual-Mode (Step-by-step + Explore)**
```text
ใช้ skill viz-outdoor-and-procedural สร้างเว็บคู่มือทักษะภาคสนามแบบ Dual-Mode โดยให้มีบทเรียนโหมด Step-by-step 2 บท (เช่น ผูกเงื่อน และก่อไฟ) ที่มี Timeline Play/Pause ความเร็ว 1x/1.5x/2x และแท็บ Instructions/Explanation/Tips คู่กับบทเรียนโหมด Explore 1 บท (จำแนกเห็ดปลอดภัย/อันตราย) ที่คลิกเลือกบนโมเดล 3 มิติเพื่อซูมกล้องอัตโนมัติพร้อมป้าย safe/caution/danger และ sync URLSearchParams (?lesson=, ?step=)
```

**ตัวอย่างที่ 2 — สร้างแผนที่ภูมิประเทศและฉาก 3 มิติ Ink-Outline โดยไม่ใช้ .glb หรือ Mapbox**
```text
ใช้ skill viz-outdoor-and-procedural ออกแบบพื้นแผนที่ภูมิประเทศ Canvas2D โทนกระดาษอุ่นพร้อมเส้นชั้นความสูงและรัศมี clear รอบจุดฝึก จากนั้นวางโมเดล 3 มิติแบบ procedural geometry (ไม่มี .glb และไม่ใช้ Mapbox API) พร้อมเส้นขอบ Ink-Outline และระบบ time-sliced MessageChannel generator สำหรับสร้างฉากไม่ให้ค้างตอนสลับบทเรียน
```

**ตัวอย่างที่ 3 — เชื่อม Explore Gallery + LRU Cache + Deep-Link Debug Params**
```text
ใช้ skill viz-outdoor-and-procedural วางโครงสร้าง engine ด้วย templates/field-guide-engine.ts เพื่อรองรับการกรองบทเรียนตามหมวดหมู่ (All / Fire / Shelter / Food / Safety), ระบบ hover prefetch เข้า LRU cache ที่เรียก dispose() เมื่อ evict, และการอ่าน deep-link params ?lesson=, ?step=, ?t=, ?paused, ?heading=, ?thumbs=live
```

---

## 4. ต้องเตรียมอะไรก่อน

### Assets, Models & Terrain (และวิธีทดแทนเมื่อไม่มี `.glb` หรือ Mapbox API)
- **เมื่อไม่มีไฟล์ `.glb` / `.gltf`**:
  ไม่ต้องเตรียมไฟล์โมเดล 3 มิติภายนอก — สร้าง props (ฟืน ก้อนหิน เต็นท์ เชือก เห็ด พืช) ด้วย **Procedural Three.js Geometry Builders** (`Cylinder`, `TubeGeometry`, `LatheGeometry`, `ExtrudeGeometry`, `InstancedMesh`) แล้วเติมเส้นขอบลายหมึกด้วย Normal+Depth Ink Pass หรือ Inverted-Hull `BackSide` `[Observed]`
- **เมื่อไม่มี Mapbox API / Map Tiles**:
  วาด **Topographic Map Ground** ลงบน **Canvas2D** (เช่น `2048×1009`) ด้วยเส้นชั้นความสูง พื้นที่ป่า/หิน และใช้ spatial `clear` radius กรองสิ่งกีดขวางรอบศูนย์กลางจุดฝึก (หรือใช้ heightfield math + `onBeforeCompile` `fwidth()` contour lines หากต้องการภูเขา 3 มิติ) `[Observed]` `[Inferred]`
- **เมื่อไม่มี Texture / Thumbnail Atlas จริง**:
  - *ไม่มี `/textures/textures.webp`*: ใช้ Canvas2D procedural noise generator (ลายไม้ เปลือกไม้ หิน) ขนาด `512×512` ทดแทนได้ทันที `[Observed]` `[Inferred]`
  - *ไม่มี `/thumbs/*.webp`*: เรนเดอร์ offscreen snapshot ขนาดเล็ก (`240×240`) แบบ time-sliced ผ่าน `?thumbs=live` ตอนพัฒนา หรือ pre-bake เป็น sprite atlas เดียวตอน build `[Observed]` `[Inferred]`
- **Fonts**: แนะนำ `Barlow Condensed` + `Barlow` (หรือ `IBM Plex Mono` สำหรับสไตล์เขียนแบบ) โดยใช้ Google Fonts หรือ system sans/monospace fallback ได้ `[Observed]` `[Inferred]`

### Libraries & Tools
- **Library หลัก**: `three` (WebGL2 + `OrbitControls`), TypeScript, Vite (สำหรับ code-split `world-*.ts` ต่อบทเรียน) — ไม่ต้องใช้ React, Vue หรือ Tailwind `[Observed]`
- **Starter Template**: [`templates/field-guide-engine.ts`](templates/field-guide-engine.ts) (Zero external dependencies)

### Browser Requirements
- **WebGL2 + Hardware Acceleration** (ต้องมี error/fallback screen กรณีปิด WebGL) `[Observed]`
- **Web APIs**: `URLSearchParams`, `history.replaceState`, `MessageChannel`, `CanvasRenderingContext2D`, `URL.createObjectURL` `[Observed]`

---

## 5. ผลลัพธ์ที่จะได้

เมื่อพัฒนาตาม [`SKILL.md`](SKILL.md) และใช้ [`templates/field-guide-engine.ts`](templates/field-guide-engine.ts) จะได้ระบบที่ครอบคลุมทั้งสถาปัตยกรรมคู่ขนานและการคุมประสิทธิภาพ:

1. **ระบบบทเรียนคู่ขนาน 2 โหมด (Parallel Dual-Mode Architecture)**:
   - **Step-by-step Mode**: แบ่งเป็น Stages และ Steps ย่อย พร้อม Timeline player (`Play/Pause`, `Restart`, `1×/1.5×/2×`), Progress ring, 3D Callout tags และแท็บความรู้ `INSTRUCTIONS` / `EXPLANATION` / `TIPS` `[Observed]`
   - **Explore Mode**: เปลี่ยนแถบ Timeline เป็น Subject selector + Filterable gallery deck, เปลี่ยนแท็บแรกเป็น `IDENTIFY`, คลิกเลือกวัตถุบนฉาก 3 มิติ (`Raycaster`), ซูมกล้องอัตโนมัติหลบการ์ด UI, และแสดงป้ายตัดสินความปลอดภัย (`safe` / `caution` / `danger`) `[Observed]`
2. **แผนที่ภูมิประเทศและโมเดลเชิงขั้นตอน (Zero `.glb` / Zero Mapbox)**: Canvas2D Topographic Map + `clear` radius + Ink-Outline 3D props ที่สร้างจากโค้ดทั้งหมด `[Observed]`
3. **Time-Sliced Loading & LRU Lifecycle**: คิว `MessageChannel` ที่แบ่งเวลาสร้างฉาก/thumbnail (`6ms`/`12ms`) พร้อม LRU cache (`2` หรือ `4` ฉากตาม `deviceMemory`) และ `dispose()` ป้องกัน memory leak `[Observed]`
4. **Two-way `URLSearchParams` Deep-Linking**: ลิงก์ตรงถึงบทเรียน ขั้นตอน เวลา มุมกล้อง และโหมด dev ได้ทันที `[Observed]`

---

## 6. Visualization และ Element ในหมวดนี้

| รูปแบบ / Element | หน้าที่และการทำงาน | วิธี Render | เว็บต้นแบบที่เป็นแรงบันดาลใจ |
|---|---|---|---|
| **Dual-Mode Lesson Shell (Step vs Explore)** | สลับ UI ระหว่าง Timeline + `INSTRUCTIONS` กับ Subject Explorer + `IDENTIFY` + Safety verdict `[Observed]` | Vanilla TS + DOM + SVG Tab Plate | [Backcountry 101 (`?lesson=fire`)](https://backcountry-101.vercel.app/?lesson=fire) |
| **Topographic Map Ground & Spatial Clearing** | พื้นแผนที่เส้นชั้นความสูงโทนกระดาษอุ่น + ซ่อน prop รอบจุดฝึกตามรัศมี `clear` `[Observed]` | Canvas2D (`2048×1009`) + Three.js Plane & `mapSymbols` | [Backcountry 101 (`?lesson=fire`)](https://backcountry-101.vercel.app/?lesson=fire) |
| **Procedural Heightfield Terrain + Contours** | ภูมิประเทศ 3 มิติ 9 รูปแบบพร้อมเส้นชั้นความสูง `fwidth()` และก้อนหิน `InstancedMesh` `[Observed]` | WebGL2 (`onBeforeCompile` vertex + fragment shader) | [ER-6 Terrain Explorer (`fable-rover`)](https://fable-rover.vercel.app/) |
| **Ink-Outline Procedural 3D Props** | เส้นขอบหมึกแบบคู่มือภาคสนามด้วย Normal+Depth Pass (`uId`/`inkSubId`) หรือ Inverted-Hull `[Observed]` | WebGL2 Multi-pass `ShaderMaterial` / `BackSide` | [Backcountry 101](https://backcountry-101.vercel.app/?lesson=fire), [ER-6 Terrain Explorer](https://fable-rover.vercel.app/) |
| **3D Raycast & Safe-Area Auto-Framing** | คลิกเลือกสิ่งมีชีวิต/อุปกรณ์บนฉาก แล้วแพน/ซูมกล้องเข้ากรอบที่พ้นการ์ดด้านขวา `[Observed]` | Three.js `Raycaster` + Orthographic BoundingBox Projection | [Backcountry 101 (`?lesson=forage`)](https://backcountry-101.vercel.app/?lesson=fire) |
| **Time-Sliced `MessageChannel` + Atlas Thumbs** | สร้างฉากแบบ Generator ทีละส่วน (`6–12ms`) และตัดภาพตัวอย่างจาก WebP sprite atlas `[Observed]` | `MessageChannel` + Canvas2D -> `blob:` PNG URLs | [Backcountry 101 (`?lesson=fire`)](https://backcountry-101.vercel.app/?lesson=fire) |

---

## 7. ข้อจำกัดและความมั่นใจของข้อมูล

ข้อมูลในชุด Skill นี้สังเคราะห์จากรายงานวิเคราะห์ Phase 1–2 (`backcountry-101.md`, `fable-rover.md`, `visualization-taxonomy.md`) โดยมีข้อจำกัดและความมั่นใจดังนี้:
- **ส่วนที่ยืนยันจากหลักฐานจริง (`[Observed]`)**: โครงสร้าง Dual-mode ทั้ง 19 บทของ `backcountry-101` (14 Step-by-step + 5 Explore), การไม่ใช้ `.glb` หรือ Mapbox API, Time-sliced `MessageChannel` (`6ms`/`12ms`), LRU cache (`deviceMemory <= 4 ? 2 : 4`), `URLSearchParams` + `history.replaceState`, ระบบ Normal+Depth ink pass, และรูปแบบ procedural terrain + Inverted-Hull boulders จาก `fable-rover` `[Observed]`
- **ส่วนที่ยังเปิดเผยไม่ครบ (`[Unknown]`)**:
  - โค้ดปั้น geometry ละเอียดภายใน chunk `world-*.js` ทั้ง 19 บท และ `props-*.js` ของ `backcountry-101` ไม่ได้ดาวน์โหลดมาอ่านครบทุกไฟล์ `[Unknown]`
  - ในภาพ screenshot ทดสอบของ `?lesson=forage` (`backcountry-101`) ฉาก 3 มิติยังอยู่ในสถานะ `is-revealing` หลังรอ 2,500ms จึงยังไม่เห็นโมเดลพืชในภาพนิ่ง แต่ยืนยันกลไก raycast และข้อมูลบทเรียนจาก DOM และ bundle หลัก `[Observed]` / `[Unknown]`
  - การขับ/ลากเมาส์ต่อเนื่องและโหมดกลางคืน (`SOL`) ของ `fable-rover` ยืนยันจากตัวแปรใน bundle แต่ไม่ได้บันทึกเป็นวิดีโอ `[Unknown]` / `[Inferred]`
- **ส่วนที่เป็นข้อเสนอแนะเชิงสถาปัตยกรรม (`[Inferred]`)**: การรวมรูปแบบ `Float32Array` + `DataTexture` เพื่อรักษา CPU–GPU heightfield parity, การทำ procedural Canvas2D texture fallback ขนาด `512×512`, และการออกแบบ `FieldGuideEngine` ใน `templates/field-guide-engine.ts` เป็นโครงสร้างกลางที่นำไปประกอบต่อได้ง่าย `[Inferred]`

---

### ไฟล์ในชุด Skill นี้
- [`SKILL.md`](SKILL.md) — ขั้นตอนทำงาน กฎการตัดสินใจ และเกณฑ์ตรวจงานสำหรับ Agent
- [`references/field-guide-and-terrain-patterns.md`](references/field-guide-and-terrain-patterns.md) — คู่มือสถาปัตยกรรม Dual-Mode, Canvas2D Terrain, Ink-Outline, `MessageChannel` Time-Slicing, LRU Cache และ `URLSearchParams`
- [`templates/field-guide-engine.ts`](templates/field-guide-engine.ts) — TypeScript starter engine (เขียนใหม่ทั้งหมด, Zero-Dependency)
