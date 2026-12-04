# วิเคราะห์เชิงลึก: Backcountry 101 (`backcountry-101.vercel.app`)

รายงานวิเคราะห์สถาปัตยกรรม การออกแบบการสอน และระบบ Visualization 3 มิติของเว็บ **Backcountry 101** (`https://backcountry-101.vercel.app/?lesson=fire`) โดยอิงหลักฐานจริงจากการสำรวจหน้าเว็บ 3 จุด (`?lesson=fire`, `/`, `?lesson=forage`) และ bundle หลัก

---

## A. ภาพรวมและแนวทางการสอน

### แนวคิดหลักและอัตลักษณ์
- **แนวคิดหลัก**: แพลตฟอร์มเรียนรู้ทักษะเอาตัวรอดกลางแจ้ง (Wilderness / Backcountry Survival) แบบ Interactive 3D ที่จัดวางองค์ประกอบบนพื้นหลังแผนที่ภูมิประเทศ (Topographic Map) โทนกระดาษอุ่น (`#f2e8d5`) และสไตล์ลายเส้นหมึกแบบคู่มือภาคสนาม (Field Manual) `[Observed]`
- **ผู้สร้างและช่องทาง**: ระบุใน meta tags และ UI header ว่าออกแบบโดย Dilum Sanjaya (`@DilumSanjaya`) `[Observed]`
- **รองรับหลายภาษา**: มีเมนูเลือกภาษา 21 ภาษา (เช่น `en`, `es`, `pt`, `fr`, `it`, `de`, `nl`, `pl`, `tr`, `id`, `vi`, `el`, `uk`, `ru`, `hi`, `zh-CN`, `zh-TW`, `ja`, `ko`, `ar`, `he`) พร้อมระบบโหลด locale chunk แบบ lazy และเก็บค่าใน `localStorage` `[Observed]`

### แนวทางการสอน (Pedagogical Model)
แบ่งรูปแบบการเรียนออกเป็น **2 โหมดหลัก** ที่ชัดเจน `[Observed]`:
1. **โหมด Step-by-step (14 บทเรียน)**:
   - แบ่งเนื้อหาเป็น **Stages** (5–6 ขั้นใหญ่ต่อบท) และ **Steps** ย่อยภายในแต่ละ Stage (9–19 ขั้นย่อยต่อบท) `[Observed]`
   - เล่นแอนิเมชันสาธิต 3 มิติแบบอัตโนมัติ (auto-play) พร้อม Timeline player (`Play/Pause`, `Restart`, `1× / 1.5× / 2×` speed) และกลไกกดข้ามไปดูทีละขั้นตอน `[Observed]`
   - ประกอบด้วย 3 แท็บความรู้คู่กัน: **INSTRUCTIONS** (ลำดับปฏิบัติทีละขั้น + Progress ring), **EXPLANATION** (เหตุผลเชิงหลักการ/วิทยาศาสตร์เบื้องหลัง), และ **TIPS** (ข้อควรระวังและเทคนิคหน้างาน) `[Observed]`
   - มี Callout pin 3 มิติชี้ตำแหน่งอุปกรณ์สำคัญบนฉากเพื่อให้ผู้เรียนเชื่อมโยงคำศัพท์กับวัตถุจริง `[Observed]`
2. **โหมด Explore (5 บทเรียน)**:
   - เปลี่ยนจาก Timeline เป็นโหมดสำรวจอิสระ (เช่น จำแนกพืชกินได้ vs พิษ, เห็ดพิษ, สัตว์อันตราย vs ไม่อันตราย, รอยเท้าสัตว์, การจัดชุดยังชีพ) `[Observed]`
   - แท็บแรกเปลี่ยนชื่อจาก `INSTRUCTIONS` เป็น **`IDENTIFY`** และตัว Timeline controller กลายเป็นตัวเลือกหัวข้อ (Subject selector) แทนการเล่นเวลา `[Observed]`
   - ผู้เรียนคลิกเลือกวัตถุบนฉาก 3 มิติโดยตรง (3D Raycast picking) หรือเลือกจากรายการในการ์ดเพื่อซูมกล้องอัตโนมัติไปที่จุดสำคัญ พร้อมป้ายสถานะความปลอดภัย (`safe` / `caution` / `danger`) `[Observed]`

### รายการบทเรียนทั้งหมด (19 บทเรียน · 7 หมวดหมู่)
ข้อมูลทั้งหมดตรวจพบจากทั้ง DOM (`All19` lesson menu buttons) และตัวแปร array `Po` ใน bundle `[Observed]`:

| # | `?lesson=` ID | ชื่อบทเรียน | หมวดหมู่ (`topic`) | รูปแบบ | โครงสร้าง / ปริมาณ |
|---:|---|---|---|---|---|
| 1 | `fire` | Making fire | Fire | Step by step | 6 stages · 19 steps |
| 2 | `bowdrill` | Bow-drill fire | Fire | Step by step | 6 stages · 18 steps |
| 3 | `water` | Filtering water | Water | Step by step | 6 stages · 16 steps |
| 4 | `findwater` | Finding water | Water | Step by step | 6 stages · 18 steps |
| 5 | `shelter` | Building a lean-to | Shelter | Step by step | 6 stages · 15 steps |
| 6 | `knots` | Essential knots | Shelter | Step by step | 5 stages · 17 steps |
| 7 | `tarp` | Pitch a tarp shelter | Shelter | Step by step | 6 stages · 14 steps |
| 8 | `north` | Find north with a shadow stick | Navigation | Step by step | 6 stages · 9 steps |
| 9 | `stars` | Navigate by the stars | Navigation | Step by step | 6 stages · 17 steps |
| 10 | `map` | Map and compass | Navigation | Step by step | 6 stages · 17 steps |
| 11 | `forage` | Edible or poisonous | Food | Explore | 6 items to explore |
| 12 | `mushrooms` | Deadly mushrooms | Food | Explore | 6 items to explore |
| 13 | `wildlife` | Dangerous or harmless | Wildlife | Explore | 6 items to explore |
| 14 | `tracks` | Animal tracks | Wildlife | Explore | 6 items to explore |
| 15 | `lost` | Lost? Stop and stay put | Safety | Step by step | 6 stages · 18 steps |
| 16 | `signal` | Signal for rescue | Safety | Step by step | 6 stages · 19 steps |
| 17 | `wound` | Dressing a wound | Safety | Step by step | 6 stages · 15 steps |
| 18 | `hypothermia` | Hypothermia: spot it, warm up | Safety | Step by step | 6 stages · 18 steps |
| 19 | `kit` | Pack a survival kit | Safety | Explore | 6 items to explore |

---

## B. Tech stack และสถาปัตยกรรม

### Core Stack
- **Build & Runtime**: Vite SPA ใช้ **Vanilla TypeScript/JavaScript + DOM APIs** โดยตรง ไม่ใช้ React, Vue, Svelte หรือ Tailwind CSS (`hasVite: true`, `hasReactRootKey: false`, `hasVueApp: false`, `hasSvelteClass: false`) `[Observed]`
- **3D Engine**: **Three.js** (`three-Bm7gKq_H.js`) เรนเดอร์ผ่าน WebGL2 context (`antialias: false`, `alpha: true`, `preserveDrawingBuffer: true`, `outputColorSpace: SRGBColorSpace`, `shadowMap.enabled: true` แบบ manual update) `[Observed]`
- **Custom Ink/Toon Post-Processing**: คลาส renderer เฉพาะที่สลับ render target ไปยัง `normalTarget` + `depthTexture` ด้วย custom GLSL `ShaderMaterial` เพื่อตรวจจับขอบจาก View-space normals, depth discontinuities และ `inkSubId`/`uId` per-object/per-vertex แล้ววาดเส้นขอบหมึก (`thickness: 2.1`, `inkColor: #1f160f`-tone) ทับภาพสี `[Observed]`
- **Styling**: Custom CSS (`app-wLg0GNXM.css`) ใช้ CSS Custom Properties (`--bg`, `--sidebar`, `--brand`, `--orange`, `--card`, `--line`, `--f-cond`, `--f-body`, `--f-mono`) และรองรับ `@media (prefers-reduced-motion: reduce)` `[Observed]`

### สถาปัตยกรรมข้อมูลและ Code Splitting
- **Lesson Registry & Dynamic Import**: เมทาดาทาบทเรียนทั้ง 19 บท (โครงสร้าง stage/step/callout/shots) อยู่ใน bundle หลัก (`app-BfM7j8Cq.js`), ส่วนฉาก 3 มิติและรูปย่อถูกแยกเป็น code-split chunks ต่อบทเรียน (`./world-*.js` และ `./thumbs-*.js`) พร้อม shared props module (`props-*.js`) `[Observed]`
- **Time-Sliced Generator Scene Builder**: ฟังก์ชัน `createWorld(stage)` คืนค่าเป็น JavaScript Generator ที่สร้างโมเดล/เมชทีละส่วน ถูก schedule ผ่าน `MessageChannel` โดยจำกัดเวลาทำงานต่อเฟรม (`6ms` เมื่อมีฉากเล่นอยู่ / `12ms` ช่วงว่าง) เพื่อไม่ให้ UI ค้าง `[Observed]`
- **LRU World Cache & Preload**: เก็บฉาก 3 มิติที่สร้างแล้วไว้ใน `Map` สูงสุด 2 ฉาก (ถ้า `deviceMemory <= 4`) หรือ 4 ฉาก และทำ `dispose()` geometry/material เมื่อถูก evict; นอกจากนี้ยัง prefetch ฉากและรูปย่อล่วงหน้าเมื่อผู้ใช้ hover เหนือปุ่มบทเรียน (`onPreviewLesson`) `[Observed]`
- **Texture & Thumbnail Atlas Pipeline**:
  - โหลดไฟล์ sprite atlas `/textures/textures.webp` เพียงไฟล์เดียว แล้วตัดด้วย Canvas 2D (`drawImage`) เป็น canvas ย่อย พร้อม fallback เชิงขั้นตอน (procedural Canvas2D เช่น เปลือกไม้) `[Observed]`
  - โหลด `/thumbs/{id}.webp` แล้ว slice บน Canvas 2D แปลงเป็น `blob:` PNG URLs สำหรับปุ่มขั้นตอนและเมนูบทเรียน `[Observed]`

### ระบบ Routing และสถานะบทเรียน (`?lesson=...`)
- **กลไกหลัก (Query Param + `history.replaceState`)**:
  - แอปอ่านค่าเริ่มต้นจาก `new URLSearchParams(location.search)` ทันทีตอน boot (`index-C0Ksl-uG.js`) `[Observed]`
  - เรียก resolver `Fo(id)` (alias `l`) ซึ่งค้นหาจาก `Po.find(t => t.id === e) || Po[0]` — **เมื่อเข้าหน้า root `/` หรือส่งค่า `lesson` ที่ไม่มีอยู่ ระบบจะ fallback ไปที่ `Po[0]` (`fire`) แล้วเขียน URL ใหม่เป็น `/?lesson=fire` ผ่าน `history.replaceState(null, '', url)` ทันที** `[Observed]` (ยืนยันจากการทดสอบเปิด `/` แล้ว `finalUrl` กลายเป็น `https://backcountry-101.vercel.app/?lesson=fire` `[Observed]`)
  - เมื่อเปลี่ยนบทเรียนภายในแอป จะอัปเดต query param `lesson` ด้วย `history.replaceState` เช่นกัน (ไม่ใช้ `pushState` และไม่ใช้ hash `#` routing; ไม่พบ `popstate` listener ใน bundle หลัก) และจะลบพารามิเตอร์ชั่วคราว (`step`, `end`, `t`, `paused`) ออกเมื่อสลับบทหลัง boot เสร็จ `[Observed]`
- **Deep-Link & Debug Query Params อื่นๆ ที่รองรับตอนโหลดครั้งแรก** `[Observed]`:
  - `?lang=<code>`: กำหนดภาษา (sync กับ `localStorage` key `backcountry101.lang` และอัปเดตด้วย `history.replaceState`)
  - `?step=<stage>.<step>`: กระโดดไปยัง stage และ step ที่ระบุ (เช่น `?step=2.1`)
  - `?end`: แสดงสถานะจบของ step ที่เลือกทันที
  - `?t=<seconds>`: seek เวลาแอนิเมชันของ step
  - `?paused`: หยุด auto-play ตั้งแต่เริ่ม
  - `?heading=<degrees>`: ตั้งมุม azimuth เริ่มต้นของกล้อง
  - `?thumbs=live`: บังคับเรนเดอร์ thumbnail 3D แบบ live แทนการใช้ sprite atlas ที่ pre-bake ไว้

---

## C. รายการ UI element (Element Inventory)

| element | หน้าที่ | ตำแหน่ง/หน้าที่พบ | ทำงานอย่างไร (event/state) | ทำซ้ำได้ยากแค่ไหน |
|---|---|---|---|---|
| Left Icon Rail & Expandable Sidebar | นำทางด่วนไปยังบทเรียนเด่น (`fire`, `signal`, `kit`, `forage`) และปุ่ม `ALL LESSONS` | แถบซ้ายสุด (Desktop); ซ่อน/ยุบตามพื้นที่หรือ `data-sidebar="off"` บน Mobile `[Observed]` | คลิก `Expand sidebar` เพื่อกาง/หุบป้ายชื่อ; คลิกบทเรียนเรียก `onPickLesson(id)`; sync `aria-current="page"` `[Observed]` | ง่าย |
| Language Switcher (`EN`) | เปลี่ยนภาษา UI และบทเรียนทั้ง 21 ภาษา | มุมล่างซ้ายของ Sidebar `[Observed]` | คลิกเปิด popover เมนู 2 คอลัมน์, รองรับ Arrow/Home/End/Escape, โหลด locale module แบบ async และบันทึก `localStorage` `[Observed]` | กลาง |
| Brand Header & Progress Pill | แสดงโลโก้ `BACKCOUNTRY 101`, ชื่อหมวดคอร์ส (`FIRE BASICS`) และความคืบหน้า (`0/6`) + ลิงก์ผู้สร้าง | แถบบนซ้ายและบนขวา (Desktop/Mobile) `[Observed]` | อัปเดตแถบ progress ตามจำนวน stage/step ที่เรียนแล้ว; ปุ่มหนังสือเปิดเมนูรวมบทเรียน `[Observed]` | ง่าย |
| Camera & Playback Floating Pill | หมุนมุมกล้อง, รีเซ็ตทิศเหนือ (Compass), Restart, Play/Pause, ปรับสปีด `1×/1.5×/2×` | ลอยกึ่งกลางค่อนขวาด้านบนเหนือพื้นที่ 3D `[Observed]` | คลิก/คีย์บอร์ด (`Space` = Play/Pause, `ArrowLeft/Right` = หมุนมุมกล้อง, `Home` = reset); `setSpeed` วน `[1, 1.5, 2]` `[Observed]` | กลาง |
| Lesson Info Card (Tabbed Panel) | แสดงหัวข้อ stage, คำอธิบายย่อ, รายการ steps/subjects และแท็บ `INSTRUCTIONS`/`IDENTIFY`, `EXPLANATION`, `TIPS` + ปุ่ม Fullscreen | การ์ดด้านขวาบน Desktop; เลื่อนลงใต้แถบ stage บน Mobile `[Observed]` | `role="tab"` สลับ `aria-selected`; คลิก step card เพื่อ `jump` หรือ `selectSubject`; แสดง SVG progress ring รอบ thumbnail `[Observed]` | กลาง |
| Bottom Stage Strip & SVG Tab Plate | เลือก Stage (1–6) พร้อมปุ่ม `<` / `>` และปุ่มเปิด Lesson Picker (`LESSON: ... v`) | แถบล่างสุดทั้ง Desktop และ Mobile `[Observed]` | `x()` คำนวณ SVG `<path>` โค้งรับความกว้างชื่อบทเรียนแบบ dynamic; ปุ่ม `<`/`>` เปลี่ยน stage `[Observed]` | กลาง |
| All-Lessons Drawer / Modal (`Lessons`) | กรอง 19 บทเรียนตาม 7 หมวดหมู่ (`All19`, `Fire2`, `Water2`, `Shelter3`, `Navigation3`, `Food2`, `Wildlife2`, `Safety5`) | เปิดซ้อนเมื่อกด `ALL LESSONS` หรือป้ายชื่อบทเรียนด้านล่าง `[Observed]` | Tab category filter + ปุ่มบทเรียน 19 ปุ่ม; hover/focus เรียก `onPreviewLesson` เพื่อ preload; คีย์บอร์ด `KeyL` เปิด/ปิด `[Observed]` | ง่าย |
| 3D Callout Tags & Leader Lines | ชี้ระบุชื่อวัตถุสำคัญหรือป้ายสถานะความปลอดภัยบนฉาก 3 มิติ | Overlay เหนือ WebGL Canvas (`FUEL WOOD`, ฯลฯ) `[Observed]` | Project พิกัด world anchor 3D เป็น screen coordinates ทุกเฟรมใน render loop; มี pulse animation (`@keyframes tag-pulse`) `[Observed]` | กลาง |

---

## D. รูปแบบ Visualization (Visualization Catalog)

| ชื่อ | แนวคิดที่สื่อ | วิธี render (SVG/canvas/WebGL/DOM) | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
|---|---|---|---|---|---|---|---|
| **1. ระบบฉาก 3D และแผนที่ภูมิประเทศ** | | | | | | | |
| Topographic Map Ground & Dynamic Clearing | บริบทพื้นที่ป่าเขาและระยะปลอดภัยรอบจุดฝึก | Canvas 2D (`2048×1009`) + Three.js Plane & 3D `mapSymbols` (WebGL2) `[Observed]` | พิกัดเส้นชั้นความสูง (`contours`), พื้นที่ป่า/หิน (`wt`, `Tt`), รัศมี `clear` ของแต่ละบท `[Observed]` | หมุน/ลากมุมกล้องแล้วพื้นแผนที่และเข็มทิศหมุนตามแบบเรียลไทม์ `[Observed]` | Render on-demand เมื่อมุมกล้องหรือ focus เปลี่ยน; ซ่อนต้นไม้/หินรอบจุดตั้งแคมป์อัตโนมัติ `[Observed]` | มุมมองกล้อง (OrbitControls, ปุ่มหมุน 90°, Reset view, `?heading=`) `[Observed]` | สร้าง Canvas2D procedural map หนึ่งผืนเป็น ground texture แล้วใช้ spatial radius filter ซ่อน prop รอบบทเรียน |
| Custom Ink-Outline Toon Pipeline | ภาพประกอบเชิงเทคนิคที่อ่านง่ายเหมือนลายเส้นหนังสือคู่มือ | WebGL2 Multi-pass (`normalTarget` + `depthTexture` + GLSL `ShaderMaterial`) `[Observed]` | View-space normal, linear depth, `uId`, per-vertex `inkSubId`, `uInk`, `uFlat` `[Observed]` | ตอบสนองทันทีทุกการหมุน/ซูมกล้อง (เส้นขอบคมสม่ำเสมอไม่เพี้ยนตาม perspective) `[Observed]` | คำนวณทุกเฟรมที่ฉากขยับ (`(r||i||w?.active||E||S)`) + Adaptive DPR `[Observed]` | `prefers-reduced-motion` (ปิด/ลด motion บน UI และ reveal) `[Inferred]` | ใช้ Three.js `EffectComposer` หรือ custom normal+depth Sobel pass ที่รองรับ `objectId` buffer |
| **2. กลไกการสอนเชิงโต้ตอบ** | | | | | | | |
| Keyframe Procedural Props & Particle FX | ลำดับขั้นตอนการปฏิบัติจริง (ผ่าฟืน, จุดไฟ, กรองน้ำ, มัดเงื่อน, ปฐมพยาบาล) | WebGL2 Three.js procedural meshes + Particle sprites/rings (`fx.puffs`, `rings`) `[Observed]` | Array ของ `stages[].steps[].run(tl, ctx)` และ `poses` 3D (ตำแหน่ง/หมุน/สเกล) `[Observed]` | กด Play/Pause, Restart, เลือก Step โดยตรง หรือกดปุ่ม `<` / `>` `[Observed]` | Custom Timeline (`kn`): tween clamped ที่ `0.4s` (`On`), Easings (`linear`, `in`, `out`, `inOut`, `outBack`, `outBounce`), ค้างท้าย step (`hold = 1s`) `[Observed]` | ความเร็ว (`1×`, `1.5×`, `2×`), ขั้นตอนปัจจุบัน (`?step=`), seek เวลา (`?t=`) `[Observed]` | ออกแบบ Timeline wrapper ที่แยก logic `pose` กับ `tween` ออกจากกันเพื่อให้ replay/seek ย้อนหลังได้แม่นยำ |
| Interactive 3D Subject Explorer | การสังเกตจุดเด่นและแยกแยะอันตราย (พืช, เห็ด, สัตว์, รอยเท้า, ชุดยังชีพ) | WebGL2 Raycast picking + Auto-camera framing (`Me()`/`Z()`) + DOM/SVG callouts `[Observed]` | `stages[]` ในโหมด `explore` ที่มี `subject`, `verdict` (`safe`/`caution`/`danger`), `features[].anchor` `[Observed]` | Hover เพื่อ highlight วัตถุ (`is-pickable`), คลิกบนโมเดล 3 มิติหรือการ์ดเพื่อเลือกดู feature เฉพาะจุด `[Observed]` | กล้องแพน/ซูมอัตโนมัติให้พอดีกรอบ safe area (`room` bounds) ของ UI ที่เหลือ `[Observed]` | ตัววัตถุที่เลือก, feature ย่อยที่โฟกัส, มุมกล้องอิสระ `[Observed]` | คำนวณ BoundingBox projection ใน screen space เพื่อหา `zoom` และ offset หลบการ์ดด้านขวาโดยอัตโนมัติ |
| **3. ตัวช่วยประกอบ UI และ Thumbnail** | | | | | | | |
| Sprite-Atlas WebP Thumbnail Slicer | แสดงภาพตัวอย่างขั้นตอนและวัตถุ 3D ให้โหลดเร็วและคมชัด | Canvas 2D slicing -> `blob:` PNG URLs (`<img>`) + SVG progress ring `[Observed]` | `/thumbs/{id}.webp` และแผนที่พิกัด `SIZES` ใน chunk `thumbs-*.js` `[Observed]` | แสดงสถานะ active step, completed ring และ fallback `?thumbs=live` สำหรับ dev `[Observed]` | Decode 1 ครั้งแล้ว cache ใน `Map`; อัปเดต `stroke-dashoffset` ตาม `stepProgress` `[Observed]` | ไม่มี (ทำงานอัตโนมัติ; มีโหมด `?thumbs=live` สำหรับ dev) `[Observed]` | ใช้ sprite sheet WebP 1 ไฟล์ต่อบทแทนการส่ง HTTP request รูปย่อยหลายสิบครั้ง |

---

## E. ทรัพยากรที่ต้องเตรียม (Resource Requirements)

### Assets, Fonts, Icons และ 3D Models
- **3D Models**: **ไม่ใช้ไฟล์ `.glb` / `.gltf` ภายนอก** `[Observed]` — โมเดลทั้งหมดถูกสร้างขึ้นเชิงโปรแกรม (Procedural Three.js geometry builders) ใน `props-*.js` และ `world-*.js` ของแต่ละบทเรียน `[Observed]`
- **Textures**:
  - ไฟล์ภาพหลัก 1 ไฟล์: `/textures/textures.webp` (~1.1 MB) รวมพื้นผิวหลายชนิดใน atlas เดียว (เช่น เปลือกไม้ หิน ดิน) `[Observed]`
  - ไฟล์ thumbnail atlas รายบทเรียน: `/thumbs/{id}.webp` (เช่น `fire.webp` ~129 KB, `forage.webp`) `[Observed]`
- **Fonts (Self-hosted WOFF2)**:
  - `Barlow Condensed` (weights `500`, `600`, `700`) สำหรับหัวข้อและ UI ป้ายคำสั่ง `[Observed]`
  - `Barlow` (weights `400`, `600`) สำหรับเนื้อความคำอธิบาย `[Observed]`
  - ระบบ fallback สำหรับภาษาอื่น (เช่น CJK/Arabic/Devanagari) อาศัย system fonts หรือยังไม่ได้สังเกต webfont เพิ่มเติมในโหมด `en` `[Inferred]`
- **Icons**: Inline SVG icons จำนวน ~87–91 ชิ้น (โลโก้ภูเขา, เข็มทิศ, แท็บ, ไอคอนหมวดหมู่, ลูกศร) ไม่มี icon font หรือ Lucide library `[Observed]`
- **Audio / Video / WASM**: **ไม่มี** (`audioConstructed: false`, ไม่พบ `AudioContext`, `.wasm`, หรือ `<video>`) `[Observed]`
- **Datasets & i18n**: ข้อมูลเนื้อหาบทเรียน 19 บทฝังอยู่ใน bundle หลัก (`app-*.js`), ส่วนชุดคำแปล 20 ภาษาอื่นถูกแยกโหลดแบบ lazy `[Observed]`
- **API / Env Keys**: **ไม่ต้องใช้ API key หรือ backend** เป็น static client-side SPA ทั้งหมด (โฮสต์บน Vercel) `[Observed]`

### Browser Requirements
- **จำเป็นต้องมี**: **WebGL2** + Hardware acceleration (หากเบราว์เซอร์ปิด WebGL จะแสดงข้อความ fallback ใน `#boot` ว่าต้องเปิด hardware acceleration) `[Observed]`
- **API ที่ใช้งาน**: `URLSearchParams`, `history.replaceState`, `MessageChannel`, `CanvasRenderingContext2D`, `Image.decode()`, `URL.createObjectURL` (สำหรับ `blob:` thumbnails), `localStorage` `[Observed]`

### ประมาณการขนาด Bundle และ Performance
- **Initial Payload (บท `fire`)**:
  - JS หลัก: `index` (~10 KB) + `app` (~363 KB decoded / ~127 KB transfer) + `three` (~632 KB decoded / ~162 KB transfer) + `world-fire` (~10 KB) `[Observed]`
  - CSS: `app.css` (~53 KB decoded / ~13 KB transfer) `[Observed]`
  - Fonts (5 ไฟล์ WOFF2): ~111 KB `[Observed]`
  - Textures & Thumbnails: `textures.webp` (~1.1 MB) + `thumbs/fire.webp` (~129 KB) `[Observed]`
  - **รวม Transfer Size เริ่มต้น**: ประมาณ ~1.6–1.7 MB `[Observed]`
- **การคุม Performance**: Time-sliced scene construction (6–12 ms budget), shader warmup ล่วงหน้า (`b.warm()`), adaptive DPR (`[2, 1.5, 1.25, 1]`), demand-driven rendering และ LRU cache disposal `[Observed]`

### วิธีสร้างทดแทนเมื่อไม่มี Asset จริง (Reconstruction Fallbacks)
1. **ไม่มี `/textures/textures.webp`**: แอปเองมีฟังก์ชัน procedural Canvas2D generator (`Ze()` สำหรับ bark เป็นต้น) อยู่แล้ว — สามารถสร้าง procedural noise/wood/stone textures ด้วย Simplex/Perlin noise บน Canvas2D ขนาด `512×512` ทดแทนได้ทันที `[Observed / Inferred]`
2. **ไม่มี `/thumbs/*.webp`**: ใช้ offscreen Three.js WebGL renderer ขนาดเล็ก (`240×240`) ถ่ายภาพโมเดลแต่ละ prop ด้วย orthographic camera ตอน build-time (หรือ runtime แบบ `?thumbs=live`) `[Observed]`
3. **ไม่มี Font Barlow / Barlow Condensed**: ใช้ Google Fonts (`Barlow` & `Barlow Condensed`) หรือ fallback เป็น `Oswald`/`Roboto Condensed` + `Inter` พร้อม CSS variables เดิม `[Inferred]`

---

## F. ข้อมูลสำหรับสร้างซ้ำ

### โครงสร้างโปรเจกต์ขั้นต่ำที่แนะนำ
```text
src/
├── core/
│   ├── stage.ts          # Three.js WebGL2, OrthographicCamera, OrbitControls, adaptive DPR
│   ├── inkPass.ts        # Normal+Depth ShaderMaterial & outline post-process
│   ├── mapGround.ts      # Procedural topographic Canvas2D + 3D mapSymbols
│   ├── timeline.ts       # Keyframe tween engine (0.4s clamp, easings, play/pause/speed)
│   └── scheduler.ts      # MessageChannel time-sliced generator runner & LRU world cache
├── lessons/
│   ├── registry.ts       # 19 lesson metadata (id, topic, kind, stages, steps, shots)
│   ├── props/            # Shared procedural 3D geometry builders
│   └── worlds/           # Lazy-loaded world-*.ts per lesson (createWorld generator)
├── ui/
│   ├── shell.ts          # Sidebar, header, bottom SVG-cutout stage strip, drawer
│   ├── infoCard.ts       # Tabs (Instructions/Identify, Explanation, Tips), progress rings
│   └── callouts.ts       # 3D-to-2D projected callout pins & leader lines
├── i18n/                 # Language resolver + lazy locale chunks
└── main.ts               # URLSearchParams routing, boot progress, RAF loop
```

### ลำดับการสร้างที่แนะนำ
1. **Stage & Camera Foundation**: ตั้งค่า `OrthographicCamera` มุม isometric (`azimuth: 45°`, `elevation: 41°`), ระบบ layout safe-area (`room` bounds) ที่กันพื้นที่ให้การ์ดด้านขวาและแถบล่าง
2. **Ink Outline Shader & Procedural Topographic Map**: ทำ custom normal/depth outline pass และพื้นแผนที่ภูมิประเทศ + ระบบ `clear` radius
3. **Timeline Engine & Procedural Props**: สร้างตัวจัดการ keyframe (`Timeline`), easings, particle puffs และสร้างโมเดลชิ้นส่วนพื้นฐาน (ไม้, หิน, เชือก, ผ้าใบ)
4. **Lesson State & Dual-Mode UI**: รองรับทั้ง Step-by-step player และ Explore raycasting + camera auto-framing พร้อม URL sync (`?lesson=`)
5. **Performance & Polish**: เพิ่ม time-sliced generator loader, LRU cache, sprite-atlas textures/thumbs และ `prefers-reduced-motion`

### ความเสี่ยง / จุดที่ซับซ้อนที่สุด
1. **Custom Ink-Outline Post-Processing**: การจัดการ edge detection บนวัตถุที่ซ้อนกันและชิ้นส่วนเล็กๆ (เช่น กิ่งไม้/เส้นใยเชือก) ต้องใช้ `uId` + `inkSubId` per-vertex มิฉะนั้นเส้นขอบจะเลอะหรือหาย `[Observed]`
2. **Procedural 3D Artistry (Zero GLB)**: การปั้นรูปทรง 3 มิติที่ดูสวยมีสไตล์เฉพาะตัวด้วยโค้ดล้วน (ทั้งไฟ พืช เห็ด สัตว์ เงื่อนเชือก) ใช้ความเชี่ยวชาญด้าน 3D math และ spline/extrude geometry สูงมาก `[Inferred]`
3. **Auto-Framing หลบ Overlay UI**: การคำนวณ BoundingBox projection ในมุมกล้อง Orthographic เพื่อซูมวัตถุในโหมด Explore ให้ไม่โดนการ์ดขวาหรือแถบล่างบังบนทุกขนาดหน้าจอ `[Observed]`
4. **Preventing Main-Thread Jank**: หากสร้าง geometry หลายร้อยชิ้นพร้อมกันตอนเปลี่ยนบทจะกระตุก จึงจำเป็นต้องมี generator time-slicing + shader warmup `[Observed]`

- **ระดับความยากรวมในการสร้างซ้ำ**: **สูง (Hard — 8.5/10)** (แม้ UI DOM จะไม่ซับซ้อน แต่ระบบ Custom Ink Shader, Procedural 3D Models ทั้ง 19 บท, และ Time-sliced Scene Lifecycle ต้องใช้ทักษะ Three.js/GLSL ระดับสูง) `[Inferred]`

---

## G. ภาคผนวก

### URLs ที่เปิดตรวจสอบ
1. `https://backcountry-101.vercel.app/?lesson=fire` — บทเรียนตัวอย่างโหมด Step-by-step (`Making fire`) `[Observed]`
2. `https://backcountry-101.vercel.app/` — หน้า root (ระบบเขียน URL เป็น `/?lesson=fire` อัตโนมัติ) `[Observed]`
3. `https://backcountry-101.vercel.app/?lesson=forage` — บทเรียนตัวอย่างโหมด Explore (`Edible or poisonous`) `[Observed]`

### Screenshots และ Evidence ใน `interactive-learning-skills/analysis/evidence/backcountry-101/`
- `desktop-home.png` (`1440×900`) และ `mobile-home.png` (`390×844`) สำหรับ `?lesson=fire`
- `root-desktop-home.png` สำหรับ `/` (ยืนยันว่าแสดงผลเหมือน `?lesson=fire`)
- `lesson-desktop-home.png` สำหรับ `?lesson=forage` (โหมด Explore)
- `telemetry.json`, `root-telemetry.json`, `lesson-telemetry.json`
- `network-resources.json`, `root-network-resources.json`, `lesson-network-resources.json`

### Network Resources สำคัญ
- `assets/index-C0Ksl-uG.js` (~10 KB): Bootstrap, `URLSearchParams` routing, RAF loop, scheduler, LRU cache `[Observed]`
- `assets/app-BfM7j8Cq.js` (~363 KB): App logic, 19 lesson definitions, Stage/Ink shader, Timeline, UI `[Observed]`
- `assets/three-Bm7gKq_H.js` (~632 KB): Three.js core & controls `[Observed]`
- `assets/world-*.js` / `assets/props-*.js`: Lazy chunks เฉพาะบทเรียน (เช่น `world-DPe5GPjV.js`, `world-6c8TvH_k.js`, `props-BregpitZ.js`) `[Observed]`
- `assets/app-wLg0GNXM.css` (~53 KB): Theme tokens และ layout styles `[Observed]`
- `textures/textures.webp` (~1.1 MB) และ `thumbs/*.webp`: Sprite atlases `[Observed]`

### ข้อจำกัด / Unknowns
- `[Unknown]` รายละเอียดโค้ดการปั้น geometry ภายใน chunk `world-*.js` ทั้ง 19 ไฟล์และ `props-*.js` ไม่ได้ดาวน์โหลดครบทุกไฟล์เพื่อเลี่ยงการยิงเว็บหนัก จึงทราบโครงสร้างหลักจาก `app-*.js` และ `index-*.js`
- `[Observed/Note]` ในภาพ `lesson-desktop-home.png` ที่รอโหลด 2,500ms ฉาก 3 มิติของ `forage` ยังอยู่ในสถานะ `is-revealing` และรูปย่อยบางส่วนยังเป็น broken placeholder ระหว่างการ decode `blob:` URLs จึงยังไม่เห็นโมเดลพืช 3 มิติใน screenshot นั้น แต่ยืนยันกลไก 3D picking และรายชื่อสิ่งมีชีวิตได้ครบจาก DOM และ bundle `[Observed]`
