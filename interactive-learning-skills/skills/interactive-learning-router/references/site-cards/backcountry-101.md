# Site Card — Backcountry 101 (`backcountry-101`)

- **URL ต้นทาง:** `https://backcountry-101.vercel.app/?lesson=fire` `[Observed]`

## แนวทางการสอนและโครงสร้าง
- **ขอบเขตหลักสูตร:** 19 บทเรียน ใน 7 หมวดหมู่ (`Fire` 2, `Water` 2, `Shelter` 3, `Navigation` 3, `Food` 2, `Wildlife` 2, `Safety` 5) `[Observed]`
- **โหมดการสอน 2 รูปแบบ:**
  1. **Step-by-step (14 บท):** แบ่ง 5–6 Stages และ 9–19 Steps ย่อย มี Timeline player (`Play/Pause`, `Restart`, `1×/1.5×/2×`) พร้อม 3 แท็บ (`INSTRUCTIONS`, `EXPLANATION`, `TIPS`) และ progress ring `[Observed]`
  2. **Explore (5 บท):** เปลี่ยนแท็บแรกเป็น `IDENTIFY` และเปลี่ยน Timeline เป็น Subject selector คลิกวัตถุ 3D โดยตรง (Raycast) เพื่อซูมดูจุดเด่นและป้ายสถานะ (`safe`/`caution`/`danger`) `[Observed]`
- **Routing & Persistence:** Query-param routing ผ่าน `URLSearchParams` + `history.replaceState` รองรับ `?lesson=`, `?step=`, `?lang=`, `?end`, `?t=`, `?paused`, `?heading=`, `?thumbs=live` (เข้า `/` fallback ไป `?lesson=fire`) เก็บภาษาใน `localStorage` (`backcountry101.lang`) `[Observed]`

## Tech Stack & Renderer
- **Core Stack:** Vanilla TypeScript/JS + Vite + Custom CSS (`prefers-reduced-motion`) ไม่ใช้ React, Vue, Svelte, Tailwind, WASM หรือ Web Audio `[Observed]`
- **Renderer:** Three.js + **WebGL2** ร่วมกับ **Custom Multi-Pass Ink/Toon Post-Processing** (`normalTarget` + `depthTexture` + per-object `uId`/`inkSubId` เส้นขอบ `#1f160f`) + **Canvas 2D** (แผนที่ภูมิประเทศ `2048×1009` และตัด sprite thumbnails) + **Inline SVG** (`87–91` icons, callouts, dynamic tab cutout, progress rings) `[Observed]`
- **Performance & i18n:** แยก chunk ฉาก (`world-*.js`, `props-*.js`) โหลดแบบ **Time-sliced Generator (`MessageChannel` 6–12 ms budget)** + LRU world cache (`2–4` worlds); รองรับ 21 ภาษาแบบ lazy locale chunks `[Observed]`

## Visualization & UI เด่น
1. **Topographic Map Ground & Dynamic Clearing:** พื้นแผนที่เส้นชั้นความสูง Canvas2D + สัญลักษณ์ 3D ที่ซ่อนต้นไม้/หินอัตโนมัติรอบรัศมีจุดฝึก (`clear` radius) `[Observed]`
2. **Custom Ink-Outline Toon Pipeline:** Post-process shader ตรวจจับขอบจาก normal, depth และ `inkSubId` ให้ลายเส้นคู่มือภาคสนามคมสม่ำเสมอทุกมุมกล้อง `[Observed]`
3. **Keyframe Procedural Props & Particle FX:** Timeline engine (`0.4s` clamped tweens + easings) ขับเคลื่อนการสาธิต (ผ่าฟืน จุดไฟ มัดเงื่อน กรองน้ำ) พร้อม `fx.puffs`/`rings` `[Observed]`
4. **Interactive 3D Subject Explorer:** Raycast picking + auto-camera framing ที่คำนวณ `room` bounds หลบการ์ด UI ด้านขวาและแถบล่าง `[Observed]`
5. **Sprite-Atlas WebP Thumbnail Slicer:** โหลดภาพเดียว (`/thumbs/{id}.webp`) แล้วตัดผ่าน Canvas 2D เป็น `blob:` PNG URLs พร้อมโหมด `?thumbs=live` `[Observed]`

## Resource ที่ต้องเตรียม
- **Assets & Fonts:** ไม่มี `.glb`/`.gltf`/audio/WASM; ใช้ `/textures/textures.webp` (~1.1 MB), `/thumbs/{id}.webp` (~129 KB/บท), inline SVG icons และ self-hosted `.woff2` `Barlow Condensed` (500–700) + `Barlow` (400, 600) (~111 KB) `[Observed]`
- **Browser & Performance:** ต้องมี **WebGL2 + Hardware acceleration**, `MessageChannel`, `URLSearchParams`, `createObjectURL`, `localStorage`; initial payload ~1.6–1.7 MB transfer ไม่ต้องใช้ API key/backend `[Observed]`
- **วิธีทดแทนเมื่อไม่มีของจริง:** สร้าง procedural Canvas2D textures (เปลือกไม้/หิน/ดินด้วย Simplex noise) `[Observed]`/`[Inferred]`, ถ่ายภาพ thumbnails ด้วย offscreen orthographic Three.js (`?thumbs=live`) `[Observed]`, ใช้ Google Fonts `Barlow` / `Barlow Condensed` และเขียน procedural prop builders เอง `[Inferred]`

## Sub-skills ที่แนะนำเมื่ออยากสร้างแนวนี้
- `lesson-architecture` — ออกแบบ dual-mode curriculum (`step-by-step` vs `explore`), query-param deep linking และ time-sliced chunk loading
- `viz-outdoor-and-procedural` — สร้าง topographic map ground, dynamic clearing radius, sprite-atlas slicer และ subject explorer auto-framing
- `viz-3d-and-mechanical` — พัฒนา normal+depth+objectId ink outline pass, keyframe timeline engine และ particle puffs
- `ui-elements-and-design-system` — สร้าง field-manual UI, floating playback pill, dynamic SVG stage plate และ tabbed info card
- `assets-and-resources` — จัดการ texture/thumbnail sprite atlases, LRU geometry disposal และ procedural Canvas2D fallbacks

## ความมั่นใจของข้อมูล
- แผนการสอน 19 บท, Dual-mode UI, URL query routing, WebGL2 ink shader pipeline และ time-sliced scheduler ยืนยันจาก DOM/telemetry และ bundle หลัก `[Observed]`; แนวทางสร้างโมเดล 3D ทดแทนเป็นการอนุมาน `[Inferred]`
- **จุด `[Unknown]` ที่เหลือ:**
  - รายละเอียดโค้ดปั้น geometry ภายใน lazy chunks `world-*.js` ทั้ง 19 ไฟล์และ `props-*.js` (ไม่ได้ดาวน์โหลดครบทุกไฟล์) `[Unknown]`
  - ภาพเรนเดอร์ 3D ของโหมด Explore (`?lesson=forage`) ใน `lesson-desktop-home.png` ที่ยังติดสถานะ `is-revealing` ช่วงโหลด 2.5s (ยืนยันกลไก picking จาก DOM/bundle แทน) `[Unknown]`
