# Site Card — ER-6 Terrain Explorer (`fable-rover`)

- **URL ต้นทาง:** `https://fable-rover.vercel.app/` `[Observed]`

## แนวทางการสอนและโครงสร้าง
- **ขอบเขตหลักสูตร:** ไม่มีบทเรียนแบ่งหน้า/สไลด์ แต่เป็น **Single-Canvas Living Blueprint** จำลองรถสำรวจดาวเคราะห์ 6 ล้อ (ER-6) บนภูมิประเทศ procedural 9 รูปแบบ (ดาวอังคาร 8 + ดวงจันทร์ 1) ถ่ายทอด Rocker-Bogie kinematics, Autonomous LiDAR/A* hazard planning, Power/Thermal balance และ Terramechanics `[Observed]`
- **โหมดการสอน:** **Simulation-First Guided Discovery** ชวนสำรวจผ่านโจทย์ `"THINGS TO TRY"` ใน `? HELP`, Progressive Disclosure ด้วย Blueprint Modes (`LABELS [K]`, `HAZARDS [H]`, `DIMS [M]`, `EXPLODE [E]`, `HOVER SPEC [O]`, `SHADED/LINE/X-RAY [V]`) และการบังคับรถ (`AUTONOMOUS [G]`, `POINT TURN [T]`, Manual `W/S/A/D`, ดับเบิลคลิกพื้นส่ง waypoint) `[Observed]`
- **Routing & Persistence:** Two-way **URL Query State Sync** (`?terrain=&on=&off=&view=&mode=&hour=&auto=&dpr=`) ผ่าน `URLSearchParams` เพื่อแชร์สถานะจำลองผ่านลิงก์ได้ทันที (ไม่พึ่ง `localStorage` สำหรับเนื้อหาคอร์ส) `[Observed]`

## Tech Stack & Renderer
- **Core Stack:** Vanilla TypeScript/JS + Vite + CSS Grid/Custom Properties (ไม่ใช้ React, Vue, Svelte, Tailwind, WASM, Workers หรือ Web Audio) `[Observed]`
- **Renderer:** Three.js + **WebGL2 คู่ขนาน** (`#gl` หลัก: `ACESFilmicToneMapping`, Shadow Map, `onBeforeCompile` terrain/outline shaders, `InstancedMesh` boulders, track ribbons/dust; `#mini` รอง: 3 Orthographic views ผ่าน `setViewport`/`setScissor`) + **Canvas 2D** (`#susp`, `#loads`) + **Dynamic SVG Overlay** (`#overlay`, `#scalebar`) พร้อม Adaptive DPR Governor `[Observed]`
- **i18n:** ภาษาอังกฤษเท่านั้น (ไม่มีระบบสลับภาษา) `[Observed]`

## Visualization & UI เด่น
1. **Multi-Mode 3D Vehicle (`SHADED`/`LINE`/`X-RAY`) & Boot Plotting Sheet:** สลับโหมดภาพวาดพร้อม `EXPLODE` แยกชิ้นส่วน, `X-RAY` เผยโครงสร้างภายใน และหน้าจอโหลดวาดลายเส้นรถ 12 ขั้นตอน `[Observed]`
2. **CPU–GPU Synced Planetary Terrain & Tracks:** Heightfield + contour shader + `InstancedMesh` หินขอบหมึก + ribbon รอยล้อและฝุ่นฟุ้งตามแรงโน้มถ่วง/ชนิดดิน `[Observed]`
3. **LiDAR Sweep, 73×73 Hazard Grid & Scout Rotorcraft:** สแกนความชัน/หินรอบตัวรถแบบ real-time วางเส้นทาง A* หลบโซนอันตรายและส่งโดรนลาดตระเวน `[Observed]`
4. **Live Engineering Telemetry Widgets:** Orthographic Tri-View (`#mini`), แผนภาพช่วงล่าง Rocker-Bogie (`#susp`) และกราฟแรงกด 6 ล้อ (`#loads`) อัปเดต 60fps `[Observed]`
5. **Dynamic SVG Blueprint Overlay:** เส้นบอกขนาด, callout leader lines (เปลี่ยนเป็นเส้นประเมื่อ occluded), scale bar ปรับตามซูม และกรอบกระดาษเขียนแบบ `#frame` `[Observed]`

## Resource ที่ต้องเตรียม
- **Assets & Fonts:** ไม่มี `.glb`/`.gltf`, รูปภาพพื้นผิวภายนอก, audio หรือ WASM; ใช้ `IBM Plex Mono` (400, 500, 600; 3 ไฟล์ `.woff2` ~46 KB) และ inline SVG `feTurbulence` สำหรับ noise กระดาษ `[Observed]`
- **Browser & Performance:** ต้องมี **WebGL2** (มี fallback `#lost`), `KHR_parallel_shader_compile` (optional) และ CSS Grid/`clamp()`/Media Query range syntax; initial transfer ~276 KB (10 requests) ไม่มี API key; ต้องเผื่อเวลา shader warm-up ~4–7s ตอน boot `[Observed]`
- **วิธีทดแทนเมื่อไม่มีของจริง:** ปั้น modular low-poly rover แยก node ใน Blender (`.glb`) + `EdgesGeometry` แทน procedural geometry ล้วน, ใช้ `IBM Plex Mono` / `JetBrains Mono` จาก Google Fonts และใช้ `simplex-noise` FBM heightfield เดียวกันทั้ง CPU (ฟิสิกส์/A*) และ GPU (GLSL) `[Inferred]`

## Sub-skills ที่แนะนำเมื่ออยากสร้างแนวนี้
- `lesson-architecture` — ออกแบบ single-canvas guided discovery, `"THINGS TO TRY"` prompts และ two-way URL query state sync
- `viz-3d-and-mechanical` — สร้าง Rocker-Bogie kinematics, 3-mode materials (`Shaded/Line/X-Ray`), `EXPLODE`, `#mini` ortho tri-view และ adaptive DPR
- `viz-outdoor-and-procedural` — พัฒนา CPU–GPU synced heightfield terrain, contour shader, instanced boulders, LiDAR hazard grid และ A* planner
- `ui-elements-and-design-system` — วาง drafting paper frame, 2D Canvas kinematics/load charts, dynamic SVG callouts/scalebar และ mobile drawers
- `assets-and-resources` — จัดการ shader warm-up boot sheet, single-font `.woff2` และ zero-GLB procedural fallback strategies

## ความมั่นใจของข้อมูล
- Stack, URL state sync, 9 terrain profiles, 2 WebGL2 renderers, Canvas 2D widgets และ boot warm-up ยืนยันจาก screenshots, telemetry และ bundle `[Observed]`; รายละเอียดการแก้สมการภายในและแนวทางปั้น `.glb` ทดแทนเป็น `[Inferred]`
- **จุด `[Unknown]` ที่เหลือ:**
  - ประสบการณ์ตอบสนองต่อเนื่องของ pointer drag, scroll zoom, hover spec และ `W/S/A/D` บนเบราว์เซอร์จริง (ทดสอบผ่าน URL state snapshots) `[Unknown]`
  - ภาพเรนเดอร์จริงของโหมดกลางคืน + Floodlights และ Time-lapse Solar (`lapseScale: 3600`) (ยืนยันจากตัวแปรใน bundle/help ยังไม่ได้จับภาพกลางคืน) `[Unknown]`
  - หน้าตาจริงของ `#nav-card` และ `#power-card` (มีโค้ดวาด Canvas 2D ใน bundle แต่ถูก comment ปิดไว้ใน `index.html`) `[Unknown]`
