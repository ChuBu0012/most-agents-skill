---
name: viz-outdoor-and-procedural
description: สร้างสื่อการเรียนรู้ทักษะภาคปฏิบัติและคู่มือภาคสนาม 3 มิติแบบ Dual-Mode (Step-by-step Timeline + Explore Gallery Raycast) พร้อมแผนที่ภูมิประเทศ Canvas2D และโมเดลลายเส้นหมึกเชิงขั้นตอน (Ink-Outline Procedural 3D) โดยไม่ต้องพึ่งไฟล์ .glb หรือ Mapbox API ใช้เมื่อผู้ใช้ขอสร้าง คู่มือภาคสนาม, outdoor/survival skill, ทักษะภาคปฏิบัติ, how-to ทีละขั้น, explore gallery, terrain map, procedural field guide, แผนที่ภูมิประเทศพร้อมจุดฝึก หรือเว็บสอนจำแนกวัตถุ 3 มิติที่มี deep-link URLSearchParams
---

# Viz: Outdoor, Field Guide & Procedural Terrain

Skill สำหรับออกแบบและสร้าง **Procedural Field Guide & Interactive Terrain Stage** ที่รวมโหมดฝึกปฏิบัติทีละขั้นตอน (**Step-by-step Timeline**) และโหมดสำรวจจำแนกวัตถุ (**Explore Gallery + 3D Raycast**) ไว้ในโลก 3 มิติลายเส้นหมึก (Ink-Outline) บนพื้นแผนที่ภูมิประเทศเชิงขั้นตอน โดยไม่ต้องใช้ไฟล์ `.glb` หรือ Mapbox API `[Observed]`

> คู่มือเทคนิคเชิงลึกดูที่ [`references/field-guide-and-terrain-patterns.md`](references/field-guide-and-terrain-patterns.md) และไฟล์เริ่มต้น TypeScript ดูที่ [`templates/field-guide-engine.ts`](templates/field-guide-engine.ts)

## เมื่อไหร่ควรใช้ / ไม่ควรใช้

### ควรใช้เมื่อ
- ต้องการสอน **ทักษะภาคปฏิบัติ / คู่มือภาคสนาม (Field Guide / Survival / How-to ทีละขั้น)** ที่ต้องเห็นท่าทาง เครื่องมือ และลำดับการลงมือจริงในพื้นที่ 3 มิติ `[Observed]`
- เนื้อหามีทั้งส่วน **สอนเป็นขั้นตอน (Step-by-step)** และส่วน **สำรวจเปรียบเทียบ/จำแนก (Explore Gallery)** เช่น แยกพืช/เห็ดมีพิษ สัตว์อันตราย รอยเท้า หรือจัดชุดอุปกรณ์ พร้อมป้าย `safe` / `caution` / `danger` `[Observed]`
- ต้องการ **แผนที่ภูมิประเทศ (Topographic / Heightfield Terrain)** แบบโหลดเร็วและไม่มีค่าลิขสิทธิ์ Mapbox API หรือไม่มีไฟล์โมเดล `.glb` โดยสร้างด้วย Canvas2D, Procedural Three.js Geometry และ Ink-Outline Shader `[Observed]` `[Inferred]`

### ไม่ควรใช้เมื่อ
- งานเป็นแผนภาพอัลกอริทึม 2.5D, SQL table, หรือ Sequence Diagram ที่ไม่ต้องการมุมกล้อง 3 มิติและภูมิประเทศ — ให้ใช้ `Inline SVG` + `DOM` แทน เพื่อไม่ต้องแบก WebGL2 (~160+ KB Three.js) `[Observed]`
- งานเป็นเครื่องจักรกลที่เน้นมุมฉายวิศวกรรม Front/Side/Top (`Orthographic Tri-View`) หรือผ่าซีก (`X-RAY`) เป็นหลัก — ให้ดู `viz-3d-and-mechanical` แทน `[Observed]` `[Inferred]`
- ต้องการภาพถ่ายดาวเทียมจริงหรือข้อมูลถนน/GIS ระดับโลกแบบ Real-world Routing — งานลักษณะนั้นเหมาะกับ Mapbox/MapLibre + Tile Server มากกว่า Procedural Canvas2D Terrain `[Inferred]`

## ขั้นตอนทำงาน

1. **ออกแบบ Dual-Mode Lesson Schema และ `URLSearchParams` Routing**
   - แยกบทเรียนเป็น 2 `kind` ชัดเจน: `'step'` (แบ่งเป็น Stages -> Steps พร้อมแท็บ `INSTRUCTIONS` / `EXPLANATION` / `TIPS`) และ `'explore'` (เปลี่ยนแท็บแรกเป็น `IDENTIFY`, ใช้ตัวเลือกหัวข้อแทน Timeline และติดป้าย `safe` / `caution` / `danger`) `[Observed]`
   - กำหนด Query Params ตั้งแต่ boot ด้วย `URLSearchParams` + `history.replaceState` (รองรับ `?lesson=`, fallback เป็นบทแรกเมื่อเข้า `/`, ลบ params ชั่วคราว `?step`/`?end`/`?t`/`?paused` เมื่อเปลี่ยนบท, รองรับ `?heading=`, `?thumbs=live`, `?lang=`) `[Observed]`
2. **สร้าง Procedural Terrain Map และ Spatial Clearing (Zero Mapbox API)**
   - วาดแผนที่ภูมิประเทศโทนกระดาษอุ่นบน **Canvas2D** (เช่น `2048×1009` สำหรับเส้นชั้นความสูง ป่า หิน) เป็น ground texture และใช้ **spatial `clear` radius** ซ่อนต้นไม้/หินอัตโนมัติรอบจุดฝึก `[Observed]`
   - หากต้องการภูมิประเทศสูงต่ำแบบ 3 มิติจริง ให้ใช้สูตร heightfield เดียวกันทั้งบน CPU (`Float32Array` / pathfinding) และ GPU (`onBeforeCompile` + `fwidth()` contour lines หรือ `DataTexture`) เพื่อรักษา CPU–GPU parity `[Observed]` `[Inferred]`
3. **ประกอบ Procedural 3D Props และ Ink-Outline Pass (Zero `.glb`)**
   - สร้างชิ้นส่วนด้วย Three.js geometry builders และจัดกลุ่มตามบทเรียนใน module แยก (`world-*.ts` / `props.ts`) พร้อม Canvas2D procedural texture fallback (เช่น ลายเปลือกไม้/หิน) `[Observed]`
   - เรนเดอร์ขอบลายเส้นหมึกแบบคู่มือภาคสนามด้วย Normal+Depth ShaderMaterial (`uId` + per-vertex `inkSubId`) หรือ Inverted-Hull `BackSide` บน `InstancedMesh` และวาง fallback แจ้งเตือนเมื่อ WebGL2 ใช้ไม่ได้ `[Observed]` `[Inferred]`
4. **เชื่อม Dual-Mode Interaction: Timeline Playback vs Raycast Auto-Framing**
   - ในโหมด **Step-by-step**: สร้าง Timeline engine ที่ clamp delta time (`<= 0.4s`), รองรับความเร็ว `1× / 1.5× / 2×`, `Play/Pause`, `Restart`, `hold` ท้ายขั้น และ 3D-to-2D projected callout tags `[Observed]`
   - ในโหมด **Explore**: เปิด 3D `Raycaster` picking บนโมเดลและรายการในการ์ด พร้อมคำนวณ BoundingBox projection เพื่อแพน/ซูมกล้องอัตโนมัติให้อยู่ใน **safe `room` bounds** หลบการ์ดด้านขวาและแถบล่าง `[Observed]`
   - รองรับ `@media (prefers-reduced-motion: reduce)` สำหรับการเปลี่ยนมุมกล้องและแอนิเมชัน UI `[Observed]`
5. **คุม Performance ด้วย Time-Sliced `MessageChannel`, LRU Cache และ Atlas Thumbnails**
   - สร้างฉากแบบ Generator ผ่าน `MessageChannel` โดยแบ่งงบประมาณ `6ms` (ขณะมีฉากเล่นอยู่) หรือ `12ms` (ช่วงว่าง) เพื่อไม่ให้ main thread ค้าง และทำ shader warm-up ล่วงหน้า (`compileAsync`) `[Observed]`
   - ใช้ **LRU Chunk Cache** จำกัด 2 ฉากเมื่อ `navigator.deviceMemory <= 4` (หรือ 4 ฉากเมื่อมากกว่า) พร้อมเรียก `dispose()` เมื่อ evict และทำ hover prefetch (`onPreviewLesson`) `[Observed]`
   - ใช้ pre-baked WebP sprite atlas ตัดบน Canvas2D เป็น `blob:` PNG URLs สำหรับ thumbnails (และเก็บ `?thumbs=live` ไว้สำหรับโหมดพัฒนา) `[Observed]`

## สิ่งที่ต้องเตรียม

- **3D & Build Stack**: `three` (WebGL2 + `OrthographicCamera` / `OrbitControls`), TypeScript, และ Vite สำหรับ code-split chunks ต่อบทเรียน (`world-*.ts`) `[Observed]`
- **Starter Engine**: ใช้ [`templates/field-guide-engine.ts`](templates/field-guide-engine.ts) เป็นแกนกลางจัดการ Dual-mode registry, `URLSearchParams` sync, `MessageChannel` time-sliced queue และ `LruResourceCache` `[Inferred]`
- **ไม่มี `.glb` / Mapbox**: เตรียมเฉพาะ spec สัดส่วนวัตถุ (รัศมี ความสูง สีหลัก รัศมี `clear` ของฉาก) และพารามิเตอร์เส้นชั้นความสูง/biome สำหรับ Canvas2D + Three.js builders `[Inferred]`
- **Browser Requirements**: WebGL2 + Hardware acceleration (พร้อม `#boot` / `.no-webgl` fallback), `MessageChannel`, `URLSearchParams`, `history.replaceState`, `CanvasRenderingContext2D`, `URL.createObjectURL` `[Observed]`

## ข้อผิดพลาดที่พบบ่อย

1. **สร้าง Geometry หลายร้อยชิ้นรวดเดียวตอนสลับบท**: ทำให้ UI ค้างหลายร้อยมิลลิวินาที — ต้องซอยการสร้างผ่าน Generator + `MessageChannel` time-slicing (`6–12ms`) `[Observed]`
2. **Pre-render Thumbnail 3D หลายสิบภาพตอน Boot**: บล็อกการเริ่มต้นหน้าเว็บ (โดยเฉพาะบน software WebGL) — ควรใช้ sprite atlas WebP 1 ไฟล์ + Canvas2D slicing และเปิด `?thumbs=live` เฉพาะตอน dev `[Observed]` `[Inferred]`
3. **ไม่ลบ Query Params ชั่วคราวเมื่อสลับบทเรียน**: ทำให้ `?step=4.2` หรือ `?t=3.5` ค้างไปใช้กับบทใหม่จนหลุดขอบ — ต้อง strip `step`, `end`, `t`, `paused` ทุกครั้งที่เปลี่ยนบทหลัง boot `[Observed]`
4. **ป้าย 3D Callout หรือโมเดลโหมด Explore ถูกการ์ดด้านขวาบัง**: ต้องคำนวณ `room` safe-area bounds ของ viewport ที่เหลือจริงมาคุม Auto-Camera Framing และ 2D label offset `[Observed]` `[Inferred]`
5. **ลืม `dispose()` Geometry/Material เมื่อ Evict ออกจาก Cache**: ทำให้ WebGL memory พุ่งเมื่อสลับหลายบทเรียน — ต้องผูก cleanup hook ใน LRU Cache เสมอ `[Observed]`

## เกณฑ์ตรวจว่างานเสร็จ

- [ ] เปิด `/` แล้ว fallback ไปยังบทเริ่มต้นด้วย `history.replaceState` (`?lesson=<default>`) และ deep-link `?lesson=...&step=...&t=...&paused&heading=...` ทำงานถูกต้อง
- [ ] สลับระหว่างบทเรียนโหมด **Step-by-step** (มี Timeline, Play/Pause, `1×/1.5×/2×`, แท็บ `INSTRUCTIONS`/`EXPLANATION`/`TIPS`) และ **Explore** (มี Filterable deck, 3D Raycast picking, Auto-framing หลบ UI, ป้าย `safe`/`caution`/`danger`) ได้ลื่นไหล `[Observed]`
- [ ] แผนที่ภูมิประเทศ Canvas2D + spatial `clear` radius และโมเดล 3D ลายเส้นหมึกทำงานได้โดยไม่พึ่งไฟล์ `.glb` หรือ Mapbox API ภายนอก `[Observed]`
- [ ] การสลับบทเรียนทำงานแบบ time-sliced ผ่าน `MessageChannel` พร้อม LRU Cache ที่เรียก `dispose()` เมื่อ evict และมีข้อความ fallback กรณีไม่รองรับ WebGL2 `[Observed]`
- [ ] ลิงก์ภายในชี้ตรงกับ [`references/field-guide-and-terrain-patterns.md`](references/field-guide-and-terrain-patterns.md) และ [`templates/field-guide-engine.ts`](templates/field-guide-engine.ts)
