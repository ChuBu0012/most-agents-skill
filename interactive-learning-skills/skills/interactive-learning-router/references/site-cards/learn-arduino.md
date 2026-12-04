# Site Card — Learn Arduino (`learn-arduino`)

- **URL ต้นทาง:** `https://learn-arduino-red.vercel.app/` `[Observed]`

## แนวทางการสอนและโครงสร้าง
- **ขอบเขตหลักสูตร:** 16 บทเรียน (พื้นฐานบอร์ด Uno, LED, ปุ่มกด, Potentiometer, RGB, เซนเซอร์แสง/อัลตราโซนิก/อุณหภูมิ/แรงกด/ความชื้นดิน, Buzzer/Mini Piano, DC/Servo/Stepper Motor และโปรเจกต์ Parking Sensor) `[Observed]`
- **โหมดการสอน:** **Spatial 3D Workbench + Dual Side Cards** (การ์ดความรู้ 4 แท็บ: `OVERVIEW`, `PINOUT`, `EXAMPLE`, `SPECIFICATIONS` + การ์ดโค้ด `TRY IT YOURSELF` + Serial Monitor) ใช้ **Guided Parameter Tinkering** (คลิกปุ่ม `button.param[data-param]` แก้ค่าในโค้ด ซิงค์สองทางกับ 3D Part Inspector) + Live Execution Tracing และสลับดู 2D Schematic `[Observed]`
- **Routing & Persistence:** Hash-based SPA routing (`#<lesson-id>` เช่น `#board`, `#blink`, `#project` ผ่าน `history.replaceState`) + `localStorage` (`learn-arduino:done`, `learn-arduino:settings`, `learn-arduino:values`) `[Observed]`

## Tech Stack & Renderer
- **Core Stack:** Vanilla TypeScript/JS + Vite + LightningCSS (`--lightningcss-light`/`--lightningcss-dark`) ไม่ใช้ React, Vue, Svelte, Tailwind, `avr8js`, WASM หรือ Workers `[Observed]`
- **Renderer:** Three.js + **WebGL2** (`#board-canvas`) ด้วย procedural geometry + `InstancedMesh` + `CanvasTexture` silkscreen + **Custom Normal+Depth MSAA Outline Shader (`qf`)** โดยแยก glow/กระแสไฟ/คลื่นเซนเซอร์ไว้ `layers.set(1)` ร่วมกับ **Inline SVG** (`svg.traces`, `svg.leaders`, `svg.insp-lines`, Schematic 2D) `[Observed]`
- **Simulation, Audio & i18n:** Behavioral State Machines 16 โหมด (`L_`) + **Web Audio API** (`createOscillator` สำหรับ buzzer/piano); พบเมนูภาษาและ `og:locale:alternate` 20 ภาษา + `en_US` รวม **21 locales** `[Observed]`

## Visualization & UI เด่น
1. **Procedural 3D Arduino Uno, Breadboard & 16 Assemblies:** บอร์ดและอุปกรณ์ต่อพ่วงสไตล์คู่มือขอบหมึก `#151a2c` พร้อมคลิก/โต้ตอบชิ้นส่วน 3D โดยตรง `[Observed]`
2. **Current Flow Beads (`W_`) & Sensor Shaders:** จุดแสงกระแสไฟฟ้าวิ่งตามสายและ shader คลื่นอัลตราโซนิก/แสง/ความร้อน/ความชื้นบน `layers.set(1)` ไม่โดนเส้นขอบดำทับ `[Observed]`
3. **Live Code Tracer + Inline `button.param`:** ไฮไลต์บรรทัดโค้ดขณะรัน (`I_`) ซิงค์กับ LED, 3D Inspector, Web Audio และ Serial Monitor ที่ลากปรับความสูงได้ `[Observed]`
4. **2D Schematic Drawer & 3D Callout Leaders:** สลับดูผังวงจร 2D พร้อมป้ายชี้ชิ้นส่วน SVG projection `[Observed]`

## Resource ที่ต้องเตรียม
- **Assets & Fonts:** ไม่มี `.glb`/`.gltf`, `.mp3`/`.wav`, WASM หรือ external API; ลายบอร์ดวาดด้วย Canvas2D และไอคอน/schematic ใช้ inline SVG; ใช้ฟอนต์ `Asap` (400–600), `Asap Semi Condensed` (500–700) และ `JetBrains Mono` (400–500) self-hosted `.woff2` (~131 KB) `[Observed]`
- **Browser & Performance:** ต้องมี **WebGL2** (4x MSAA render targets + outline shader), Web Audio API, `localStorage` (ไม่ต้องใช้ COOP/COEP หรือ API key); initial ~405 KB transfer; ระวังคอขวด pre-render 3D thumbnails 16 บทใน main thread ตอนบูต `[Observed]`
- **วิธีทดแทนเมื่อไม่มีของจริง:** สร้าง component builder registry ด้วย Three.js primitives + `CanvasTexture` (หรือ low-poly `.glb` จาก Fritzing/KiCad), ใช้ `@fontsource/asap` + `asap-condensed` + `jetbrains-mono` (OFL-1.1), `lucide` icons, typed TS behavioral state machines (หรือเพิ่ม `avr8js` หากต้องการพิมพ์ C++ อิสระ) และ pre-bake thumbnails ล่วงหน้า `[Inferred]`

## Sub-skills ที่แนะนำเมื่ออยากสร้างแนวนี้
- `lesson-architecture` — ออกแบบ 16-lesson hash routing, `localStorage` persistence และ dual-card pedagogy
- `viz-circuits-and-hardware` — สร้าง per-lesson behavioral state machine (`L_`), current flow beads, 2D schematic drawer และ inline `button.param` code tracer
- `viz-3d-and-mechanical` — พัฒนา WebGL2 2-layer compositing (MSAA outline pass + `layers.set(1)` glow/sensor FX) และ 3D→2D callout leaders
- `ui-elements-and-design-system` — วาง 4-tab Info Card, Code Card + resizable Serial Monitor, Part Inspector และ collapsible icon rail/mobile nav
- `assets-and-resources` — จัดการ Web Audio API buzzer synthesis, Canvas2D silkscreen textures และหลีกเลี่ยง startup thumbnail blocking

## ความมั่นใจของข้อมูล
- โครงสร้าง 16 บทเรียน, behavioral state machines (`L_`), WebGL2 2-layer outline pipeline, `data-param` sync และ Web Audio API ยืนยันจาก bundle, telemetry และ mobile screenshot `[Observed]`; แนวทางสร้างซ้ำและ fallbacks เป็นข้อเสนอสังเคราะห์ `[Inferred]`
- **จุด `[Unknown]` ที่เหลือ:**
  - ภาพ desktop screenshot หลัง preloader เสร็จ (headless Chromium ติดหน้า `"DRAWING THE LESSONS"` เพราะ pre-render thumbnails 16 ภาพช้าบน software WebGL; ยืนยัน layout desktop จาก telemetry และ CSS) `[Unknown]`
  - แหล่งเก็บและวิธีโหลดข้อมูลคำแปล 21 ภาษา (พบเมนูภาษาและ meta alternates แต่ไม่พบ chunk แยกชัดเจน และยังไม่ได้คลิกสลับภาษาจริง) `[Unknown]`
  - พฤติกรรม runtime ของบทเรียนที่ไม่ได้เปิดดูครบทั้ง 16 บท รวมถึงการคลิกเปิด Modal Schematic และลาก Slider Inspector จริงในเบราว์เซอร์ `[Unknown]`
