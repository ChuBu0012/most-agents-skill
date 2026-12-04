# สรุปความขัดแย้ง ข้อจำกัดการตรวจ และช่องว่างข้อมูล (Gaps & Conflicts)

เอกสารนี้รวบรวมความแตกต่างที่ขัดกันระหว่างรายงานทั้ง 10 เว็บ, ข้อจำกัดทางเทคนิคระหว่างการตรวจสอบด้วย headless Chromium (`inspect-site.mjs`), ส่วนที่ยังไม่เปิดใช้งานจริง และรายการ `[Unknown]` ที่ยังต้องตรวจสอบเพิ่มเติม พร้อมแนวทางปิดช่องว่างอย่างเป็นระบบ `[Observed]`

---

## 1. ความขัดแย้งและความไม่สอดคล้องกันข้าม 10 เว็บไซต์ (Cross-Site Conflicts & Divergences)

แม้เว็บส่วนใหญ่จะมีลายเซ็นสถาปัตยกรรมใกล้เคียงกัน แต่เมื่อเทียบหลักฐานข้าม 10 รายงาน พบจุดที่แตกต่างหรือขัดกันอย่างมีนัยสำคัญดังนี้:

### 1.1 ความไม่ชัดเจนเรื่องผู้สร้าง (Author Attribution Gap)
- **9 จาก 10 เว็บ** (`backcountry-101`, `byte-sized-algorithms`, `designed-to-scale`, `electronics-101`, `how-its-wired`, `learn-arduino`, `protocol-explorer`, `spark-to-wheels`, `well-structured-queries`) ระบุผู้สร้างคือ **Dilum Sanjaya (`@DilumSanjaya`)** ชัดเจนใน meta tags หรือ UI header `[Observed]`
- **1 เว็บที่เหลือ** (`fable-rover` / *ER-6 Terrain Explorer*) **ไม่ปรากฏการระบุชื่อ `@DilumSanjaya`** ในรายงานวิเคราะห์ (ระบุเพียงรหัสแบบ `DWG VX-226` และ `Expedition Division`) `[Unknown]` — จึงไม่สามารถสรุปแบบเหมารวมได้ว่าทั้ง 10 เว็บมาจากผู้เขียนคนเดียวกันโดยปราศจากหลักฐานเพิ่ม

### 1.2 ความแตกต่างของรูปแบบ Routing และ Persistence
ไม่พบรูปแบบมาตรฐานเดียวแม้ในกลุ่มเว็บที่มาจากผู้สร้างเดียวกัน `[Observed]`:
- **4 ระบบ Routing ที่ต่างกัน**:
  1. Hash 2-segment (`#/<lesson>/<step>`): `byte-sized-algorithms`, `designed-to-scale` `[Observed]`
  2. Hash 1-segment (`#<lesson>`): `learn-arduino`, `spark-to-wheels` `[Observed]`
  3. Clean Path (`/:lesson/:step` หรือ `/{lang}/{lesson}` หรือ Hybrid `/#id` → `/id`): `well-structured-queries` (`pushState` + `popstate`), `how-its-wired` (`replaceState`), `electronics-101` (`replaceState`) `[Observed]`
  4. Query Params (`URLSearchParams`): `backcountry-101` (`?lesson=`, `replaceState` ไม่มี `popstate`), `fable-rover` (two-way state sync) `[Observed]`
  5. **ไม่ใช้ URL Routing เลย (In-Memory SPA)**: `protocol-explorer` เปิดมาที่ `http` เสมอเมื่อโหลดใหม่ `[Observed]`
- **Persistence Gap**: 9 เว็บใช้ `localStorage` (แต่ตั้งชื่อ prefix ไม่เหมือนกันเลย เช่น `algolab:*`, `sdt:*`, `vsql:*`, `electrical-101:*`, `learn-electronics:*`, `backcountry101.*`), ส่วน `fable-rover` ไม่พบการใช้ `localStorage` ในรายงาน (ซิงค์ state ลง URL แทน) `[Observed]` / `[Unknown]`

### 1.3 ความขัดแย้งในระบบ i18n (20 vs 21 vs 22 vs 1 ภาษา)
- **จำนวนภาษาไม่ตรงกัน**:
  - `0` ภาษาแปล (EN เท่านั้น): `fable-rover` `[Observed]`
  - `20` ภาษา: `electronics-101`, `how-its-wired` `[Observed]`
  - `21` ภาษา: `backcountry-101`, `byte-sized-algorithms`, `learn-arduino`, `spark-to-wheels`, `well-structured-queries` `[Observed]`
  - `22` ภาษา: `designed-to-scale`, `protocol-explorer` `[Observed]`
- **ความขัดแย้งระหว่าง UI/Metadata กับ Chunk จริงใน `learn-arduino`**:
  - `learn-arduino` ประกาศ 21 locales ใน `<meta>` และมีฟังก์ชันเมนู `render_language()`, แต่ไม่พบ dynamic locale `.js` chunks หรือ `/locales/*.json` แยกใน entry script `index-*.js` ต่างจากเว็บอื่นในชุดเดียวกัน `[Observed]` / `[Unknown]`
- **ความพร้อมใช้งานของ Chunk ใน `byte-sized-algorithms`**:
  - พบชื่อ chunk ครบ 20 ภาษาใน `__vite__mapDeps` แต่ระบบมี `ready` flag (`N.has(e.code)`) คุมอยู่ ซึ่งยังไม่ได้ตรวจสอบใน runtime ว่าเปิดครบทุกภาษาจริงหรือไม่ `[Observed]` / `[Unknown]`

### 1.4 ความขัดแย้งด้าน WebGL Pipeline และ CSS Responsive Behavior
- **3D Outline Technique & Camera Controller**:
  - `backcountry-101` และ `learn-arduino` ใช้ **Normal+Depth Post-Processing Shader** และ `backcountry-101` ใช้ `OrbitControls` ขณะที่ `learn-arduino` และ `how-its-wired` เขียน **Custom Camera Controller** (ไม่ใช้ `OrbitControls`) `[Observed]`
  - `electronics-101` และ `fable-rover` (เฉพาะก้อนหิน) ใช้ **Inverted-Hull `BackSide` Outline** แทน post-processing `[Observed]`
- **Responsive CSS กับผลจับภาพ Mobile จริงใน `how-its-wired`**:
  - ในไฟล์ CSS ของ `how-its-wired` มี `@media (width<=600px)` สำหรับสลับเข้าโหมด `html.compact` เพื่อเรียง layout แนวตั้ง, แต่ในภาพ `mobile-home.png` ที่จับด้วย script กลับไม่ติด class `html.compact` ทำให้แสดงเป็น desktop artboard แบบย่อสเกล `[Observed]`

---

## 2. จุดที่เข้าไม่ถึงหรือล้มเหลวระหว่างการตรวจสอบ (Inspection Access Failures & Stalls)

### 2.1 WebGL Headless Fallback (`3D VIEW UNAVAILABLE`)
| เว็บไซต์ | อาการที่พบใน Headless Chromium | ผลกระทบต่อหลักฐาน |
|---|---|---|
| **how-its-wired** | `WebGLRenderer` เกิด exception ขณะ init → เข้าโหมด `.no-webgl` (`3D VIEW UNAVAILABLE`), `<canvas id="board-canvas">` มีขนาด `0×0` `[Observed]` | เห็นเฉพาะ 2D Schematic, Charts, และ Inspector tabs ใน screenshot; สถาปัตยกรรม 3D ยืนยันจาก JS bundle แทน `[Observed]` |
| **spark-to-wheels** | `BoardStage` init ไม่ผ่านแม้จับการเรียก `getContext('webgl2')` ได้ 2 ครั้ง → แสดง `3D VIEW UNAVAILABLE`, `#board-canvas` ขนาด `0×0` `[Observed]` | ไม่สามารถประเมินคุณภาพแสง เงา โพลิกอน และ callouts 3D จริงจากภาพนิ่งได้ `[Observed]` |

### 2.2 Preloader / Boot Timeout และ Reveal Stalls
| เว็บไซต์ | สาเหตุความล่าช้า | อาการที่จับได้ใน Screenshot |
|---|---|---|
| **learn-arduino** | Pre-render 3D thumbnails 16 ภาพแบบ synchronous/sequential บน software WebGL `[Observed]` | ทั้ง `desktop-home.png` (`#board`) และ `lesson-desktop-home.png` (`#blink` แม้รอ `--wait 9000`) ติดค้างที่หน้า `"DRAWING THE LESSONS"` (`html.is-loading`) `[Observed]` |
| **electronics-101** | Pre-render 3D thumbnails 68 บทเรียนตอนเปิดหน้าแรกบน software WebGL `[Observed]` | ใช้เวลาเกิน fail-safe timeout `20,000 ms` (`cw = 2e4`) จึงต้องรอ 22 วินาทีกว่าจะปลดล็อก `#app` `[Observed]` |
| **fable-rover** | Boot shader compilation & warm-up (`T+5.42 S`) `[Observed]` | `desktop-home.png` แรกจับได้ระหว่างหน้า Boot Plotting Sheet (`51% FIRST LIGHT`), ต้องรอ 9,000 ms ใน `lesson-desktop-home.png` จึงเห็นฉาก 3D `[Observed]` |
| **backcountry-101** | Time-sliced scene reveal + async `blob:` thumbnail decode `[Observed]` | ใน `lesson-desktop-home.png` (`?lesson=forage`, รอ 2,500 ms) ฉากยังติดสถานะ `is-revealing` และรูปย่อยบางส่วนเป็น broken placeholder จึงยังไม่เห็นโมเดลพืช 3D `[Observed]` |

### 2.3 Chunks ภาษาและบทเรียนที่ไม่ได้โหลดครบ (Sampling & Rate-Limit Constraints)
เพื่อหลีกเลี่ยงการยิง request หนักไปยังเซิร์ฟเวอร์เป้าหมาย ทุกเว็บที่มีคลังบทเรียนและภาษาขนาดใหญ่ถูกตรวจแบบ **สุ่มตัวอย่างหน้าหลัก + 1–2 บทเรียน + Main Bundle Scan** เท่านั้น `[Observed]`:
- `backcountry-101`: ไม่ได้โหลด `world-*.js` ทั้ง 19 ไฟล์ และ `props-*.js` `[Unknown]`
- `byte-sized-algorithms`: เปิดดู rendered 3/86 บทเรียน (อีก 83 บท + `i18n-*.js` 20 ภาษาตรวจจาก bundle scan / ไม่ได้โหลดไฟล์ภาษา) `[Unknown]`
- `designed-to-scale`: เปิดดู rendered 3/40 บทเรียน; อีก 37 บท + `lessons-{lang}` chunks ยังไม่ได้เปิดดู `[Unknown]`
- `protocol-explorer`: เปิดดู rendered 2/39 โปรโตคอล (`HTTP`, `TLS/SSL`); โปรโตคอลซับซ้อน (`BGP`, `WebRTC`, `ICMP`) และ 18 locale chunks ยังไม่ได้เปิดดู `[Unknown]`
- `spark-to-wheels`: ตรวจเฉพาะ `index` และ `kit` (ตามโควตา 2 ไฟล์); ไม่ได้ดาวน์โหลด `stage`, `cycle`, `thumbs`, และ `i18n/*` (692 entries) `[Unknown]`
- `well-structured-queries`: เปิดดู rendered 3/57 บทเรียน; อีก 54 บท + 20 locale chunks ยังไม่ได้เปิดดู `[Unknown]` *(หมายเหตุ: พอร์ต CDP 9222 ชนกับ Chrome เดิมจึงสลับไปรันบนพอร์ต 9228 `[Observed]`)*
- `electronics-101`, `how-its-wired`, `learn-arduino`: ไม่ได้เปิดดูครบทั้ง 68, 37, และ 16 บทเรียนตามลำดับ และไม่ได้สลับทดสอบครบทุกภาษา `[Unknown]`

### 2.4 ฟีเจอร์ "Coming Soon" และ Subsystem ที่ถูกปิดใช้งาน
- **ปุ่ม `"coming soon"` / `data-soon` (3 เว็บ)**:
  - `byte-sized-algorithms`: `Practice`, `Cheatsheets`, `Challenges`, `Progress` `[Observed]`
  - `designed-to-scale`: `Practice`, `Design Lab`, `Cheatsheets` `[Observed]`
  - `well-structured-queries`: `Practice`, `Cheatsheets`, `Challenges`, `Progress` `[Observed]`
  - *ช่องว่าง*: ยังไม่ทราบสถาปัตยกรรมในอนาคตของโหมดเหล่านี้ (เช่น `Practice` ของ `well-structured-queries` จะเพิ่ม WASM SQL engine อย่าง `PGlite`/`sql.js` หรือไม่) `[Unknown]`
- **Dormant / Commented-Out Features**:
  - `designed-to-scale`: ระบบ Web Speech API (`speechSynthesis`, `.speak-wave`) ถูก compile ไว้แต่ปิดด้วย flag `readAloud: !1` `[Observed]`
  - `fable-rover`: แผง `#nav-card` (`NAV // HAZARD MAP`) และ `#power-card` (`POWER // REACTOR + BATTERY`) มีโค้ด Canvas 2D ครบใน JS bundle แต่ถูก comment ปิดใน `index.html` `[Observed]`

---

## 3. สรุปรายการ `[Unknown]` สำคัญที่ยังค้างอยู่

1. **Interactive Controls & Sub-Modals ที่ไม่ได้คลิกทดสอบ**:
   - `electronics-101`: เสียง Web Audio จริงของ `#tone`, การเรนเดอร์เต็มของ Breadboard Modal (`.bv-part`, `.bv-glow`, X-ray), และหน้าตาแท็บ `MATHS` / `COMPONENTS` `[Unknown]`
   - `learn-arduino`: หน้าตา Schematic Modal, พฤติกรรม Slider ใน Inspector, และแหล่งเก็บคำแปล 21 ภาษา `[Unknown]`
   - `fable-rover`: การตอบสนองของ Drag/Scroll/`W/S/A/D` ต่อเนื่อง, โหมดกลางคืน Sol + Floodlights และ Time-lapse (`3600×`) ในภาพจริง `[Unknown]`
2. **Metadata & Keys ที่ขาดหาย**:
   - ชื่อ key `localStorage` สำหรับเก็บ progress ของ `backcountry-101` `[Unknown]`
   - การใช้ `localStorage` (ถ้ามี) ใน `fable-rover` `[Unknown]`
   - เลขเวอร์ชัน `REVISION` ที่แน่นอนของ Three.js ใน `electronics-101` (ถูก tree-shake ออก) `[Unknown]`
   - Open-source License ของซอร์สโค้ดและเนื้อหาบทเรียนในเว็บต้นแบบส่วนใหญ่ (พบเพียงชื่อผู้สร้างและ license ของฟอนต์ open-source ที่อนุมานได้) `[Unknown]`

---

## 4. ข้อเสนอแนะเพื่อปิดช่องว่างในการตรวจสอบรอบถัดไป

1. **แก้ปัญหา WebGL Headless และ Boot Timeout**:
   - รัน Chrome ด้วย flag ที่เปิด GPU hardware/ANGLE acceleration จริง (เช่น `--use-gl=angle --use-angle=metal` บน macOS หรือรันแบบ headed off-screen) เพื่อจับภาพ 3D ของ `how-its-wired`, `spark-to-wheels`, `learn-arduino` และ `electronics-101` `[Inferred]`
   - เปลี่ยนจาก fixed `--wait` เป็น **State-Driven Wait Hooks** (รอจน `html:not(.is-loading)`, `:not(.is-revealing)`, หรือ `#loader.done` โดยมี timeout 25–30 วินาที) `[Inferred]`
2. **สร้าง Script ทดสอบ Interaction Matrix เฉพาะจุด**:
   - เขียนสคริปต์ CDP คลิกเปิดแท็บที่ยังไม่เห็น (`MATHS`, `COMPONENTS`, `PINOUT`, `SPECIFICATIONS`), เปิด Breadboard/Schematic Modal, สั่ง viewport resize เพื่อทดสอบ `html.compact` ของ `how-its-wired`, และดัก hook `AudioContext` ใน `#tone` ของ `electronics-101` `[Inferred]`
3. **ตรวจสอบ i18n Readiness & Sampling บทเรียนปลายทาง**:
   - สุ่มทดสอบสลับภาษา 1 ภาษาในกลุ่ม RTL (`ar`/`he`) และ CJK (`ja`) บนเว็บที่มี lazy chunks เพื่อตรวจยืนยัน `ready` flag และ font fallback จริง `[Inferred]`
   - สุ่มเปิดบทเรียนที่อยู่ใน lazy chunk (`later` ของ `byte-sized-algorithms`, `BGP`/`WebRTC` ของ `protocol-explorer`, `Window Functions`/`Concurrency` ของ `well-structured-queries`) เพื่อให้ครอบคลุมทุกตระกูล visualization `[Inferred]`
4. **ตรวจสอบ Attribution & Licensing อย่างเป็นทางการ**:
   - ตรวจสอบหน้าโปรไฟล์หรือ repository สาธารณะ (หากผู้สร้างเผยแพร่) เพื่อยืนยันผู้พัฒนาของ `fable-rover` และสถานะลิขสิทธิ์ก่อนนำไปอ้างอิงเชิงพาณิชย์ `[Inferred]`
