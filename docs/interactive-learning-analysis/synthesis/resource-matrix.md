# เมทริกซ์ทรัพยากรและแนวทางทดแทน Asset (Cross-Site Resource & Dependency Matrix)

> สังเคราะห์จากรายงานวิเคราะห์ทั้ง 10 เว็บใน `interactive-learning-skills/analysis/sites/*.md` โดยติดป้ายกำกับ `[Observed]`, `[Inferred]` หรือ `[Unknown]` ในทุกข้อสรุปสำคัญ

---

## 1. ภาพรวมการพึ่งพา Asset ข้ามเว็บ

- **Zero External 3D Models (`0/10`)**: ไม่มีเว็บใดเลยที่โหลดไฟล์ `.glb`, `.gltf` หรือ `.obj` จากภายนอก แม้เว็บ 3D ทั้ง 6 เว็บล้วนสร้างโมเดลด้วย Three.js Procedural Geometry ทั้งหมด `[Observed]`
- **Zero WASM & Zero Web Workers (`0/10`)**: ไม่พบไฟล์ `.wasm`, `WebAssembly` หรือ `Worker` ในเว็บใดๆ และไม่มีเว็บใดต้องการ header คู่ `COOP + COEP` สำหรับ `SharedArrayBuffer` `[Observed]`
- **Zero External API / Env Keys (`0/10`)**: ทั้ง 10 เว็บทำงานฝั่ง Client 100% เป็น Static SPA บน Vercel ไม่ต้องใช้ API key, Auth token หรือ Database ภายนอก `[Observed]`
- **External Raster Textures มีเพียง 1 เว็บ (`1/10`)**: มีเพียง `backcountry-101` ที่โหลดไฟล์ WebP Sprite Atlas ภายนอก (`/textures/textures.webp` ~1.1 MB และ `/thumbs/{id}.webp` ~129 KB) ส่วนอีก 9 เว็บใช้ Procedural `CanvasTexture`, Inline SVG `<feTurbulence>` data URI หรือ Vector ล้วน `[Observed]`

---

## 2. ตารางเมทริกซ์ เว็บ × Asset / Dependency (ครบทั้ง 10 เว็บ)

### ส่วนที่ 1: 3D Models, Textures, Fonts, Icons และ Audio

| เว็บ (Slug) | 3D `.glb`/`.gltf` | Texture / Raster Media | Fonts (Self-hosted `.woff2`) | Icons / Vector Graphics | Audio / WebAudio |
|---|---|---|---|---|---|
| **backcountry-101** | **ไม่มี** (Procedural Three.js ใน `world-*.js`/`props-*.js`) `[Observed]` | `/textures/textures.webp` (~1.1 MB atlas) + `/thumbs/{id}.webp` (~129 KB/บท) slice ผ่าน Canvas 2D → `blob:` PNGs + Canvas 2D topo map (`2048×1009`) `[Observed]` | `Barlow Condensed` (500, 600, 700), `Barlow` (400, 600) — 5 ไฟล์ WOFF2 (~111 KB) `[Observed]` | Inline SVG ~87–91 ชิ้น (ไม่มี Lucide/icon font) `[Observed]` | **ไม่มี** (`audioConstructed: false`) `[Observed]` |
| **byte-sized-algorithms** | **ไม่มี** (2.5D Isometric SVG `<path>`) `[Observed]` | Inline SVG Data URI `<feTurbulence type="fractalNoise">` grain (`0 B` network) + `/og.png` `[Observed]` | `Inter Variable` (~73 KB), `JetBrains Mono Variable` (~41 KB) — รวม ~114 KB + `--script-fonts` fallback `[Observed]` | Inline SVG 24×24 (`class="icon"`) + isometric `stairs` SVG (ไม่มี Lucide) `[Observed]` | **ไม่มี** (`audioConstructed: false`) `[Observed]` |
| **designed-to-scale** | **ไม่มี** (2.5D Isometric SVG 9 primitives) `[Observed]` | Inline SVG Data URI `<feTurbulence>` (`220×220`, `0 B` network) + `/icon-192.png` (4.8 KB) + `/og.jpg` `[Observed]` | `JetBrains Mono` Variable (`100–800`, ~40.7 KB) เพียงฟอนต์เดียว `[Observed]` | Inline SVG path arrays สไตล์ Lucide (ฝังใน JS bundle) `[Observed]` | **ไม่มีไฟล์เสียง** (`audioConstructed: false`); มีโค้ด `speechSynthesis` ปิดอยู่ (`readAloud: !1`) `[Observed]` |
| **electronics-101** | **ไม่มี** (Procedural Three.js primitives) `[Observed]` | Procedural `CanvasTexture` (`128×128`, `300×150`, `1024×512`) & `DataTexture` (ไม่มีไฟล์ภาพภายนอก) `[Observed]` | `Barlow` (400, 600), `Barlow Semi Condensed` (500–700), `JetBrains Mono` (400, 500) ฝังเป็น base64 WOFF2 ใน CSS (`~211 KB` decoded) `[Observed]` | Inline SVG (`.brand-logo`, `svg.traces` PCB, `svg.schematic`, Breadboard `.bv-part`, `svg.leaders`) `[Observed]` | **Web Audio API** (`AudioContext` + square `OscillatorNode` + `GainNode` สำหรับบท `#tone`, lazy) `[Observed]` |
| **fable-rover** | **ไม่มี** (Procedural Three.js `BufferGeometry` + `InstancedMesh`) `[Observed]` | Inline SVG Data URI `<feTurbulence>` grain + `favicon.svg` + `icon-192.png` + `og.jpg` (ไม่มี image texture 3D) `[Observed]` | `IBM Plex Mono` (400, 500, 600 — 3 ไฟล์ WOFF2 รวม ~46 KB) `[Observed]` | Inline SVG ขนาดเล็ก (logo, point-turn arrow, loader reticle) + dynamic `#overlay`/`#scalebar` `[Observed]` | **ไม่มี** (`audioConstructed: false`) `[Observed]` |
| **how-its-wired** | **ไม่มี** (Procedural Three.js `Box`/`Cylinder`/`Lathe`/`Extrude`/`TubeGeometry`) `[Observed]` | ไม่มี image texture ภายนอก; ใช้ `favicon.svg` (656 B), `site.webmanifest` `[Observed]` | `Sofia Sans`, `Sofia Sans Semi Condensed`, `JetBrains Mono` (3 ไฟล์ WOFF2 รวม ~123.5 KB) `[Observed]` | Inline SVG 47–54 ชิ้น (`svg.traces` 1440×900, `svg.schematic`, charts, icons) `[Observed]` | **ไม่มี** (`audioConstructed: false`) `[Observed]` |
| **learn-arduino** | **ไม่มี** (Procedural Three.js + `InstancedMesh` pins/holes) `[Observed]` | Procedural Canvas2D `CanvasTexture` (`2057×1600`, `1024×200`, `1364×350`, `256×256`, `128×128`) + 16 `blob:` PNG thumbnails `[Observed]` | `Asap` (400–600), `Asap Semi Condensed` (500–700), `JetBrains Mono` (400–500) — WOFF2 ~90.7 KB + 40.7 KB (~131 KB) `[Observed]` | Inline SVG (`svg.traces`, `svg.leaders`, `svg.insp-lines`, 2D schematic, UI icons) + `favicon.svg` `[Observed]` | **Web Audio API** (`AudioContext` + `createOscillator` สำหรับ buzzer & mini piano) `[Observed]` |
| **protocol-explorer** | **ไม่มี** (Master Isometric SVG + Sequence SVG) `[Observed]` | ไม่มีภาพประกอบบทเรียน (มีเพียง `/icon-192.png` ~4 KB + `/og.png`) `[Observed]` | `Noto Sans Mono` Variable (`400–800`, ~119.2 KB WOFF2) เพียงฟอนต์เดียว `[Observed]` | Inline SVG (929 DOM nodes ใน `svg.network` + `svg.seq-svg` + UI icons) `[Observed]` | **ไม่มี** (`audioConstructed: false`) `[Observed]` |
| **spark-to-wheels** | **ไม่มี** (Procedural Three.js `Extrude`/`Lathe`/`TubeGeometry`/`CatmullRomCurve3`) `[Observed]` | Procedural `DataTexture`/`CanvasTexture` (ไม่มี texture ภายนอก) + Offscreen 3D thumbnails + `favicon.svg` + `og-image.png` `[Observed]` | `Barlow` (400, 600), `Barlow Semi Condensed` (500–700), `Barlow Condensed` (700, 800), `JetBrains Mono` (400, 500) — 7 ไฟล์ WOFF2 (~160 KB) `[Observed]` | Inline SVG 44–56 ชิ้น (schematics, lightbox, `.insp-lines`, icons) `[Observed]` | **ไม่มี** (`audioConstructed: false`) `[Observed]` |
| **well-structured-queries** | **ไม่มี** (HTML/CSS DOM + SVG Overlay) `[Observed]` | ไม่มีภาพประกอบบทเรียน (มี `favicon.svg` 602 B, `icon-192.png` 6.4 KB, `og/*.jpg`) `[Observed]` | `Inter Variable` (~48.6 KB WOFF2) + `JetBrains Mono Variable` (~40.7 KB WOFF2) — รวม ~89.3 KB `[Observed]` | Inline SVG ~150 ชิ้น (`class="ico"`, `svg.sc-links` Bezier & B-tree edges) `[Observed]` | **ไม่มี** (`audioConstructed: false`) `[Observed]` |

### ส่วนที่ 2: WASM, Workers, Datasets, API/Env Keys และ Browser Requirements

| เว็บ (Slug) | WASM | Web Workers | Datasets & เนื้อหาบทเรียน | API / Env Keys | Browser Requirements (WebGL2 / COOP / COEP / APIs) |
|---|---|---|---|---|---|
| **backcountry-101** | ไม่มี `[Observed]` | ไม่มี (`workersCaptured: []`) `[Observed]` | 19 บทเรียนใน `app-*.js` + 20 lazy locale chunks (`world-*.js` ต่อบท) `[Observed]` | **ไม่ต้องใช้** (Static SPA) `[Observed]` | **ต้องมี WebGL2** + Hardware acceleration (มี `#boot` error fallback); ไม่ใช้ COOP/COEP; ใช้ `MessageChannel`, `URL.createObjectURL`, `localStorage`, `URLSearchParams`, `history.replaceState` `[Observed]` |
| **byte-sized-algorithms** | ไม่มี `[Observed]` | ไม่มี `[Observed]` | 86 บทเรียน (14 modules) เป็น JS objects (`index` 27 บท + `later` 59 บท) + 20 lazy i18n chunks `[Observed]` | **ไม่ต้องใช้** (Static SPA) `[Observed]` | **ไม่ต้องใช้ WebGL2/COOP/COEP**; ใช้ ES Modules, SVG 1.1 (`createElementNS`, `getScreenCTM`), `ResizeObserver`, `rAF`, `matchMedia('(prefers-reduced-motion)')`, `localStorage` `[Observed]` |
| **designed-to-scale** | ไม่มี `[Observed]` | ไม่มี `[Observed]` | 40 บทเรียน (9 modules) declarative scenes + 22 lazy locale chunks (`lessons-{lang}-*.js`) `[Observed]` | **ไม่ต้องใช้** (Static SPA) `[Observed]` | **ไม่ต้องใช้ WebGL2/COOP/COEP**; ใช้ ES Modules, SVG 1.1+, `ResizeObserver`, `rAF`, `localStorage`, CSS `light-dark()` (Chrome 123+, Safari 17.5+, Firefox 120+) `[Observed]` |
| **electronics-101** | ไม่มี `[Observed]` | ไม่มี (`workersCaptured: []`) `[Observed]` | 68 บทเรียน (10 chapters) + solver + 20 lazy locale chunks ใน bundle `[Observed]` | **ไม่ต้องใช้** (Static SPA) `[Observed]` | **ต้องการ WebGL2** สำหรับ 3D (มี `.no-webgl` fallback อ่าน/ใช้ Schematic & Maths ได้), **Web Audio API** (บท `#tone`), `ResizeObserver`, `localStorage`; ไม่ใช้ COOP/COEP `[Observed]` |
| **fable-rover** | ไม่มี `[Observed]` | ไม่มี (`workersCaptured: []`) `[Observed]` | สเปกรถ, ค่าคงที่ Mars/Lunar, 9 terrain profiles, 6 callouts ฝังใน JS/HTML `[Observed]` | **ไม่ต้องใช้** (Static SPA) `[Observed]` | **ต้องมี WebGL2** (มี `#lost` / error fallback), `KHR_parallel_shader_compile` (optional), CSS Grid / `clamp()` / `env(safe-area-inset-*)` / Media Queries Level 4; ไม่ใช้ COOP/COEP `[Observed]` |
| **how-its-wired** | ไม่มี `[Observed]` | ไม่มี (`workersCaptured: []`) `[Observed]` | 37 บทเรียน (7 chapters) + สูตรไฟฟ้าใน `app-*.js` + 20 lazy locale chunks `[Observed]` | **ไม่ต้องใช้** (Static SPA) `[Observed]` | **ต้องการ WebGL2** สำหรับ 3D (มี `.no-webgl` fallback ใช้ Schematic & Chart ได้), `localStorage`, `env(safe-area-inset-*)`, `prefers-reduced-motion`; ไม่ใช้ COOP/COEP `[Observed]` |
| **learn-arduino** | ไม่มี `[Observed]` | ไม่มี (`workersCaptured: []`) `[Observed]` | 16 บทเรียน (โค้ด, pinout, specs, schematics, `L_` engines) ใน `main-*.js` + 21 locales (`[Unknown]` รูปแบบโหลด chunk) `[Observed]` | **ไม่ต้องใช้** (Static SPA) `[Observed]` | **ต้องการ WebGL2** (4x MSAA render targets + custom outline shader), **Web Audio API**, ES Modules, `localStorage`; ไม่ใช้ COOP/COEP `[Observed]` |
| **protocol-explorer** | ไม่มี `[Observed]` | ไม่มี `[Observed]` | 39 โปรโตคอล + byte frame schemas ใน main bundle + lazy locale chunks `[Observed]` | **ไม่ต้องใช้** (Static SPA, `connect-src 'self'`) `[Observed]` | **ไม่ต้องใช้ WebGL2/COOP+COEP** *(หมายเหตุ: server ส่ง `coop: same-origin` แต่ไม่ส่ง COEP และไม่ใช้ `SharedArrayBuffer` `[Observed]`)*; ใช้ SVG2, `ResizeObserver`, `<dialog>`, `element.animate()`, `requestFullscreen`, `startViewTransition` (progressive enhancement) `[Observed]` |
| **spark-to-wheels** | ไม่มี `[Observed]` | ไม่มี (`workersCaptured: []`) `[Observed]` | 32 บทเรียน (8 chapters) + 692+ lazy i18n lesson chunks (`./i18n/<lang>/lessons/<slug>.js`) `[Observed]` | **ไม่ต้องใช้** (Static SPA) `[Observed]` | **ต้องการ WebGL2** + Hardware acceleration (มี `.no-webgl` fallback ใช้ 2D SVG/text ได้), `localStorage`; ไม่ใช้ COOP/COEP `[Observed]` |
| **well-structured-queries** | ไม่มี `[Observed]` | ไม่มี (`workersCaptured: []`) `[Observed]` | 57 บทเรียน (9 chapters, 278 steps) + sample tables + 20 lazy i18n chunks + `patterns-*.js` `[Observed]` | **ไม่ต้องใช้** (Static SPA) `[Observed]` | **ไม่ต้องใช้ WebGL2/WebAudio/COOP/COEP**; ใช้ ES Modules, History API, SVG, `ResizeObserver`, Web Animations API (`element.animate`) `[Observed]` |

---

## 3. ขนาด Bundle และภาระ Performance ที่ตรวจพบ

| เว็บ (Slug) | Requests หน้าแรก | Transfer Size เริ่มต้น | Decoded Size | ภาระ Performance และกลไกควบคุมที่ตรวจพบ |
|---|---|---|---|---|
| **well-structured-queries** | 7 requests `[Observed]` | **~245 KB** (JS 133.3 KB, CSS 14.7 KB, Fonts 89.3 KB) `[Observed]` | ~552+ KB (JS 402 KB, CSS 60.9 KB, Fonts 89.3 KB) `[Observed]` | เบาที่สุดใน 10 เว็บ ไม่มี WebGL/Canvas 60fps loop กิน CPU/RAM ต่ำ `[Observed]` `[Inferred]` |
| **fable-rover** | 10 requests `[Observed]` | **~276 KB** (JS ~226 KB, CSS ~6.4 KB, Fonts ~46 KB) `[Observed]` | ~869 KB (JS ~800 KB, CSS ~22.5 KB, Fonts ~46 KB) `[Observed]` | **จุดคอขวด Boot**: `compileAsync` 3 render modes + shadows ใช้เวลา **4–7 วินาที** บนเครื่องทดสอบ headless; **จุดรัน**: Dual WebGL2 renderers (`#gl` + `#mini`) + shadow map + raycast ทุก 3 เฟรม คุมด้วย Adaptive DPR Governor `[Observed]` |
| **byte-sized-algorithms** | 7 requests `[Observed]` | **~295 KB** (JS `index` 89.5 KB + `later` 75.5 KB, CSS 16 KB, Fonts ~114 KB) `[Observed]` | ~645+ KB (JS 255 + 220.5 KB, CSS 55.5 KB, Fonts ~114 KB) `[Observed]` | โหลดเร็วมาก แยก 59 บทเรียนหลังไว้ใน `later` chunk `[Observed]` |
| **designed-to-scale** | 7 requests `[Observed]` | **~300 KB** (JS 240.8 KB, CSS 13.3 KB, Font 40.7 KB, อื่นๆ ~6.1 KB) `[Observed]` | ~890+ KB (JS 792.2 KB, CSS 51.3 KB, Font 40.4 KB) `[Observed]` | โหลดจบใน ~100–250 ms; แยกชุดภาษาเป็น dynamic chunks `[Observed]` |
| **protocol-explorer** | 6 requests `[Observed]` | **~313 KB** (JS 172 KB, CSS 16.8 KB, Font 119.2 KB, Icon/Manifest ~4.9 KB) `[Observed]` | **~701 KB** (JS 506.5 KB, CSS 71.9 KB, Font 118.9 KB) `[Observed]` | โหลด 43–140 ms/request; `rAF` ทำงานเฉพาะตอนกดเล่น animation `[Observed]` `[Inferred]` |
| **learn-arduino** | ไม่ระบุจำนวนรวม (พบ 8+ รายการหลัก) `[Observed]` | **~405 KB** (JS `3.6 + 254.5 KB`, CSS 15.1 KB, Fonts ~131.4 KB) `[Observed]` | ~1.07+ MB (JS `7.2 + 874.2 KB`, CSS 61.9 KB, Fonts ~131.4 KB) `[Observed]` | **จุดคอขวด Boot รุนแรง**: Pre-render 3D thumbnails 16 ภาพบน main thread ตอนเปิดหน้า ทำให้ headless desktop ค้างหน้า `is-loading` เกิน 9,000 ms `[Observed]` |
| **how-its-wired** | 11 requests `[Observed]` | **~456 KB** (JS `4.4 + 258.3 + 150.4 KB`, CSS 17.7 KB, Fonts ~123.5 KB — *หมายเหตุ: รายงานระบุรวม ~456 KB ใน §E แต่เมื่อบวกตัวเลขรายไฟล์ใน §G.3 ได้ ~556 KB* `[Observed]`) | **~1.54 MB** (JS `9 + 741.8 + 587 KB`, CSS 80.4 KB, Fonts ~122.6 KB) `[Observed]` | แยก `three` chunk; ใน headless Chromium เกิด WebGL exception จึงเข้า fallback `.no-webgl` `[Observed]` |
| **electronics-101** | ไม่ระบุจำนวนรวม `[Observed]` | **~533 KB** (JS `225.7 + 149.7 KB`, Fonts CSS base64 `157.4 KB`, HTML 420 B) `[Observed]` | **~1.6 MB** (HTML 118.8 KB, JS `699.1 + 584.4 KB`, Fonts CSS 210.9 KB) `[Observed]` | **จุดคอขวด Boot รุนแรง**: Pre-render 3D thumbnails 68 บทเรียนชน timeout **20,000 ms** (`cw = 2e4`) บน software WebGL; เฟรมเรตตกทำให้กราฟ `#astable` หยักตาม `dt` `[Observed]` |
| **spark-to-wheels** | ไม่ระบุจำนวนรวม (JS 4 + CSS 1 + 7 Fonts + meta) `[Observed]` | **~810 KB** (JS `184 + 317 + 109 + 21 KB`, CSS 19 KB, 7 Fonts ~160 KB) `[Observed]` | **~2.2 MB** (JS `613 + 935 + 412 + 47 KB`, CSS 83 KB, Fonts ~154 KB) `[Observed]` | โหลด resource ละ 52–141 ms; แยก `thumbs` โหลดภายหลังไม่บล็อกเหมือน `learn-arduino`/`electronics-101` `[Observed]` |
| **backcountry-101** | ไม่ระบุจำนวนรวม `[Observed]` | **~1.6–1.7 MB** (JS `10 + 127 + 162 + world`, CSS 13 KB, Fonts 111 KB, `textures.webp` ~1.1 MB, `thumbs/fire.webp` ~129 KB) `[Observed]` | JS `10 + 363 + 632 + 10 KB`, CSS 53 KB `[Observed]` | หนักสุดที่ภาพ `textures.webp` (~1.1 MB) แต่ **จัดการ runtime ดีมาก**: Time-sliced generator (`MessageChannel` 6–12 ms/frame), LRU World Cache (2–4 ฉาก + `dispose()`), shader warmup, Adaptive DPR `[Observed]` |

> **ข้อสังเกตความขัดแย้งเล็กน้อยในตัวเลขของรายงาน `how-its-wired.md` `[Observed]`**: ในหัวข้อ E ระบุ "โหลดทั้งหมด 11 requests: โอนถ่ายจริง ~456 KB (decoded ~1.54 MB)" แต่เมื่อรวม Transfer Size รายไฟล์ในหัวข้อ G.3 (`4,397 + 258,267 + 150,391 + 17,696 + 41,956 + 40,804 + 40,704 ≈ 554 KB`) พบว่าสูงกว่า 456 KB ราว ~98 KB (คาดว่า 456 KB อาจนับเฉพาะ subset หรือ before/after font/overhead บางส่วน — จึงบันทึกทั้งสองตัวเลขไว้ตามจริง)

---

## 4. วิธีทดแทนเมื่อไม่มี Asset จริง (Zero-Asset & Fallback Playbook)

| ประเภท Asset ที่ขาด | เทคนิคทดแทนที่พิสูจน์แล้วจากทั้ง 10 เว็บ | รายละเอียดการนำไปใช้จริง |
|---|---|---|
| **โมเดล 3D (`.glb` / `.gltf`)** | **Procedural Geometry** (`Box`, `Cylinder`, `Lathe`, `Extrude`, `TubeGeometry`, `CatmullRomCurve3`) + หรือใช้ Blender Low-Poly `.glb` + Draco + `EdgesGeometry` | สำหรับชิ้นส่วนเรขาคณิต/วิศวกรรม (เพลา เฟือง ตัวต้านทาน บอร์ด รถ) ให้เขียน Factory Builders คืน `{ group, anchors, hitboxes }` (`spark-to-wheels`, `learn-arduino`, `fable-rover`) `[Observed]` `[Inferred]` |
| **Textures & Silkscreen / Labels** | **Procedural `CanvasTexture` / `DataTexture`** + **Inline SVG `<feTurbulence>`** | วาดแถบสีตัวต้านทาน หน้าปัดมิเตอร์ สเกลน้ำ และลาย PCB ลง Offscreen Canvas (`128×128` ถึง `2048×1009`) แล้วส่งเข้า `CanvasTexture`; ส่วนพื้นผิวกระดาษใช้ `data:image/svg+xml` `<feTurbulence type="fractalNoise">` (`0 B` network) `[Observed]` |
| **วัตถุซ้ำจำนวนมาก (หิน, ขาพิน, เม็ดกระแส)** | **`InstancedMesh` + `ShaderMaterial` / `onBeforeCompile`** | รวม mesh ชนิดเดียวกัน (ก้อนหินใน `fable-rover`, ขาพิน/รู breadboard ใน `learn-arduino`, เม็ดกระแสไฟใน `electronics-101`) เป็น `InstancedMesh` เดียวเพื่อลด draw calls `[Observed]` |
| **Thumbnails บทเรียน 3D จำนวนมาก** | **Pre-baked Sprite Atlas WebP (`backcountry-101`)** หรือ **Static Build-time Snapshots** | **หลีกเลี่ยง**การเรนเดอร์ 3D thumbnail 16–68 ภาพบน main thread ตอนเปิดเว็บแบบ `electronics-101`/`learn-arduino` (ซึ่งทำให้ค้าง 9–20 วิ) ให้ render เป็น WebP sprite sheet เดียวตอน build แล้ว slice ด้วย Canvas 2D แทน `[Observed]` `[Inferred]` |
| **Dataset จริง / Live DB / Packet Capture / MCU** | **Synthetic Dataset & Pre-authored Declarative Scene Schemas** | นิยาม JSON/TS schema ตายตัวต่อบทเรียน (`entities`, `links`, `flows`, `steps`, `byteFrames`) ใช้ documentation IPs (RFC 5737) และ IETF RFCs สำหรับ Network (`protocol-explorer`) หรือ Behavioral State Machine สำหรับ MCU (`learn-arduino`) `[Observed]` `[Inferred]` |
| **ไฟล์เสียง (`.mp3` / `.wav`)** | **Web Audio API (`OscillatorNode` + `GainNode`)** | สร้างเสียงสังเคราะห์สดด้วย square/sine wave + `setTargetAtTime` envelope + `visibilitychange` auto-mute (`electronics-101`, `learn-arduino`) `[Observed]` |
| **Icon Library & แผนภาพ 2D** | **Inline SVG Symbols** หรือ Open-source Vector Packs (`Lucide`, `Tabler`) | วาดสัญลักษณ์วงจร IEC/ANSI, แผนภาพ Isometric, และ UI icons เป็น inline SVG ผูกกับ CSS Theme Variables เพื่อสลับ Light/Dark อัตโนมัติ `[Observed]` `[Inferred]` |
| **Fonts (`.woff2` ลิขสิทธิ์/Self-hosted)** | **Open-Source OFL-1.1 Fonts** (`@fontsource/*` หรือ Google Fonts) | ใช้ตระกูลที่พบจริงทั้งหมดได้ฟรี: `Inter`, `JetBrains Mono`, `IBM Plex Mono`, `Barlow` / `Barlow Condensed`, `Asap`, `Sofia Sans`, `Noto Sans Mono` `[Observed]` `[Inferred]` |

---

## 5. Checklist "เตรียมอะไรก่อนเริ่มงานประเภทนี้" (แบ่งตามประเภทงาน)

### ประเภทที่ 1: 2D / Isometric Interactive Courseware
*(ตัวอย่างอ้างอิง: `byte-sized-algorithms`, `designed-to-scale`, `protocol-explorer`, `well-structured-queries`)* `[Observed]`

- [ ] **Isometric & Scene Coordinate Math**: กำหนดมุม projection คงที่ (เช่น `25°` หรือ `30°`) และระบบ layer ชัดเจน (`floor`, `links`, `packets`, `entities`, `overlay`, `hud`) `[Observed]`
- [ ] **Primitive Component Kit**: ออกแบบรูปทรงพื้นฐานใช้ซ้ำ 6–10 ชนิด (เช่น `plate`, `prism`, `db`, `queue`, `ring`, `table/row`) ที่คืนทั้ง SVG/DOM และ bounding box `[Observed]` `[Inferred]`
- [ ] **Z-Sorting & Collision-Aware Layout Solver**: เตรียมอัลกอริทึมจัดลำดับการซ้อนทับ (painter's algorithm) และ solver กันป้ายกำกับ/floating HUD ทับเส้นเชื่อมหรือโหนด `[Observed]`
- [ ] **Declarative Lesson & Diff Schema**: นิยามโครงสร้าง 1 บทเรียนที่มี `steps[]`, `activeLines`, `facts/metrics`, `whatChanged` diff และ stable entity `key` เพื่อทำ tween ข้ามขั้น `[Observed]`
- [ ] **Auto-Frame `viewBox` & Pan/Zoom + Accessibility**: เตรียม `ResizeObserver`, `getScreenCTM`/`rAF` smooth camera framing, keyboard shortcuts (`←`/`→`/`Space`/`⌘K`) และ `prefers-reduced-motion` `[Observed]`
- [ ] **Content Validation Script**: ถ้าไม่มี runtime SQL/Network emulator ให้เขียน unit test ตรวจความสอดคล้องของข้อมูล (เช่น ผลรวม `byteLength === hex.length` หรือจำนวน row ต่อ step) `[Inferred]`

### ประเภทที่ 2: 3D Mechanical Cutaway & Assembly
*(ตัวอย่างอ้างอิง: `spark-to-wheels`, `backcountry-101` props/knots/explore)* `[Observed]`

- [ ] **WebGL2 Stage + Camera Rig + `.no-webgl` Fallback**: เตรียม `WebGLRenderer`, `Perspective`/`OrthographicCamera`, Raycaster, Adaptive DPR และหน้าจอ fallback 2D (SVG schematics + text) เมื่อ WebGL ใช้ไม่ได้ `[Observed]`
- [ ] **Procedural Mechanical Kit / Low-Poly GLB Strategy**: เตรียม helper สร้างเฟือง เพลา ลูกสูบ สปริง ท่อโค้ง (`Extrude`/`Lathe`/`TubeGeometry`) หรือ pipeline แปลง `.glb` (Draco + `EdgesGeometry`) พร้อมกำหนด `anchor` และ `interior` flag `[Observed]` `[Inferred]`
- [ ] **Material Mode & Cutaway Shaders**: เตรียม preset สำหรับ `Shaded` / `Line` / `X-Ray` / `Ink-Outline` และระบบ `Explode` offset ต่อชิ้นส่วน `[Observed]`
- [ ] **Kinematic Timeline & Phase Sync**: ออกแบบฟังก์ชัน `update(phase, inputs)` ที่ซิงก์มุมหมุน/จังหวะเครื่องยนต์เข้ากับแท็บ `STEPS` และ interactive widgets (`gate`, `quadrant`, `slider`) `[Observed]`
- [ ] **3D-to-2D Projected Callout Leaders**: เตรียมระบบฉาย `Vector3.project(camera)` ลง SVG `<path>` พร้อม occlusion/collision handling `[Observed]`
- [ ] **Lazy Loading & Pre-baked Thumbnails**: แยก chunk ฉากหนักๆ (`world-*.js`) และใช้ `MessageChannel` time-slicing หรือ pre-baked sprite atlas แทนการค้าง main thread ตอนเปิดเว็บ `[Observed]` `[Inferred]`

### ประเภทที่ 3: Circuits / Electronics / Arduino Workbench
*(ตัวอย่างอ้างอิง: `electronics-101`, `how-its-wired`, `learn-arduino`)* `[Observed]`

- [ ] **Single Source of Truth สำหรับ Part ID & Pin Mapping**: ผูก ID ชิ้นส่วนและขาพิน (เช่น Breadboard `col, row`, Arduino pins) ให้ตรงกันทั้งในโมเดล 3D, 2D SVG Schematic และ Breadboard Modal `[Observed]` `[Inferred]`
- [ ] **Circuit / Behavioral Solver + Stability Guard**: เลือกระหว่าง Mathematical ODE/Circuit Solver (`solve()`, `step(dt)` + `dt` clamping + hysteresis) หรือ Behavioral State Machine (`L_`) + Serial Monitor ring buffer พร้อมรองรับ fault/burn states `[Observed]` `[Inferred]`
- [ ] **Multi-Layer Outline & Overlay Shader**: แยก `layers.set(1)` สำหรับเอฟเฟกต์โปร่งใส (เม็ดกระแสไฟบน `CatmullRomCurve3`, คลื่นอัลตราโซนิก, ความร้อน, ประกายไฟ, ควัน) ออกจาก Normal+Depth / Inverted-Hull Outline pass `[Observed]`
- [ ] **Procedural `CanvasTexture` สำหรับอุปกรณ์**: เตรียมตัววาดแถบสีตัวต้านทาน, silkscreen บอร์ด Uno, หน้าปัดมัลติมิเตอร์ และสเกลวัดระดับแบบ dynamic `[Observed]`
- [ ] **Live Chart + Interactive Schematic + Code Tracer**: เตรียม SVG chart (`time-series` circular buffer, `xy`, `truth` table) หรือ Lightweight Code Tokenizer ที่มีปุ่ม `button.param[data-param]` ปรับค่าในโค้ดได้ `[Observed]`
- [ ] **Web Audio Wrapper (ถ้ามีเสียง)**: เตรียม `AudioContext` lazy-init + `OscillatorNode` + `GainNode` soft ramp + auto-mute บน `visibilitychange` `[Observed]`
- [ ] **Pre-baked Thumbnails**: หลีกเลี่ยงการบังคับ render thumbnail 3D ทั้งหมดบน main thread ช่วง boot (`DRAWING THE LESSONS`) `[Observed]` `[Inferred]`

### ประเภทที่ 4: Procedural Field / Planetary Terrain & Autonomous Sim
*(ตัวอย่างอ้างอิง: `fable-rover`, `backcountry-101` topographic ground)* `[Observed]`

- [ ] **CPU–GPU Heightfield Parity**: เขียนสมการความสูงภูมิประเทศ $h(x, z)$ (FBM + analytical dunes/craters/channels) ให้ตรงกัน 100% ระหว่าง JS (สำหรับ physics/kinematics/A*) และ GLSL vertex displacement (`onBeforeCompile`) `[Observed]` `[Inferred]`
- [ ] **Kinematic / Terramechanics & Spatial Clearing Solver**: เตรียม solver สำหรับการสัมผัสพื้น (เช่น 6-wheel Rocker-Bogie + slip/sinkage/wheel loads) หรือ spatial radius clearing สำหรับซ่อน prop รอบจุดฝึก `[Observed]`
- [ ] **Hazard Grid & Path Planner**: เตรียม occupancy/slope grid (เช่น `73×73`) + A* planner ที่ replan เมื่อสแกนเจอสิ่งกีดขวางใหม่ด้วย LiDAR/Scout `[Observed]`
- [ ] **Shader Warm-up & Boot Plotting Sheet**: ใช้ `KHR_parallel_shader_compile` + `renderer.compileAsync` อุ่น shader ล่วงหน้าพร้อมหน้า boot progress เพื่อกัน frame stall เมื่อสลับโหมด `[Observed]`
- [ ] **Adaptive DPR Governor & Multi-Viewport**: เตรียมตัวลด/เพิ่ม `devicePixelRatio` อัตโนมัติตาม frame time (เช่น ขั้นละ `0.25`) และรองรับ Secondary Orthographic Views (`setViewport`/`setScissor`) + Dynamic Scalebar (`1-2-5` rounding) `[Observed]`
- [ ] **URL Query Two-Way State Sync**: เตรียม `URLSearchParams` ซิงก์พารามิเตอร์สนาม/เวลา/โหมดเพื่อแชร์สถานะจำลองผ่านลิงก์ได้ทันที `[Observed]`
