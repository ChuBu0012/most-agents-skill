# การสังเคราะห์สถาปัตยกรรมบทเรียนข้าม 10 เว็บไซต์ (Lesson Architecture Synthesis)

เอกสารนี้สังเคราะห์โครงสร้างหลักสูตร โหมดการสอน ลำดับการเรียนรู้ ระบบ Routing, Client-side Persistence และระบบ Lazy i18n จากรายงานการวิเคราะห์ทั้ง 10 เว็บใน `interactive-learning-skills/analysis/sites/*.md` พร้อมเสนอ **Unified Lesson Content Schema** ที่ออกแบบขึ้นใหม่เพื่อรองรับการสร้างซ้ำข้ามโดเมน `[Observed]`

---

## 1. ตารางเปรียบเทียบโครงสร้างบทเรียนและระบบหลัก (10 เว็บไซต์)

| เว็บไซต์ | จำนวนบท / หมวด | โหมดการสอนหลัก | Routing Pattern | Persistence (`localStorage`) | ระบบ i18n (ภาษา & การโหลด) |
|---|---|---|---|---|---|
| **backcountry-101** | 19 บท · 7 หมวด `[Observed]` | Dual: `Step by step` (14 บท) + `Explore` (5 บท) `[Observed]` | Query param `?lesson=<id>` + `history.replaceState` + debug params (`?step=`, `?t=`, `?lang=`, `?heading=`, `?paused`, `?end`, `?thumbs=live`) `[Observed]` | เก็บภาษาใน `backcountry101.lang`; UI มี progress counter (`0/6`) `[Observed]` *(ชื่อ key progress เฉพาะ: `[Unknown]`)* | 21 ภาษา (รวม RTL `ar`, `he`), lazy locale chunks `[Observed]` |
| **byte-sized-algorithms** *(Algo Lab)* | 86 บท · 14 หมวด `[Observed]` | `Step-through` (5–7 ขั้น/บท) + 4 แท็บ `soon` (`Practice`, `Cheatsheets`, `Challenges`, `Progress`) `[Observed]` | Hash `#/<lesson-id>/<step>` + `hashchange` `[Observed]` | `algolab:done`, `algolab:recent` (5 รายการ), `algolab:lang`, `algolab:theme` `[Observed]` | 21 ภาษา (รวม RTL `ar`, `he`), lazy chunks `i18n-{lang}.js` & `i18n-{lang}-later.js` + `ready` flag `[Observed]` |
| **designed-to-scale** | 40 บท · 9 หมวด `[Observed]` | `Step-through` (~10–12 ขั้น/บท) + 3 แท็บ `coming soon` (`Practice`, `Design Lab`, `Cheatsheets`) `[Observed]` | Hash `#/<lesson-slug>/<step-number>` + `hashchange` `[Observed]` | Prefix `sdt:` (`sdt:done`, `sdt:recent`, `sdt:lang`, สถานะเปิดโมดูล) `[Observed]` | 22 ภาษา (รวม RTL `ar`, `he`), lazy chunk `lessons-{lang}-*.js` `[Observed]` |
| **electronics-101** | 68 บท · 10 หมวด `[Observed]` | `What-if` Circuit Simulation + Analogy-to-Circuit + 3D/2D Inspector `[Observed]` | Hybrid Hash + Path (`/#cap-tank` → `/cap-tank`) ผ่าน `history.replaceState` + `?lang=` `[Observed]` | Prefix `learn-electronics:*` (ความคืบหน้า, พารามิเตอร์, การตั้งค่า) `[Observed]` | 20 ภาษา (รวม RTL `ar`, `he`), lazy locale JS chunks `[Observed]` |
| **fable-rover** *(ER-6)* | 1 Living Blueprint (9 ภูมิประเทศ · 6 Callouts) `[Observed]` | `Engineering Sandbox` (Simulation-first + Guided Experiments `"THINGS TO TRY"` + Blueprint X-ray/Explode) `[Observed]` | Two-way `URLSearchParams` (`?terrain=`, `?on=`, `?off=`, `?view=`, `?mode=`, `?hour=`, `?auto=`, `?dpr=`) `[Observed]` | ไม่พบการใช้ `localStorage` ในรายงาน (ซิงค์ state ผ่าน URL แทน) `[Unknown]` | ภาษาอังกฤษภาษาเดียว `[Observed]` |
| **how-its-wired** | 37 บท · 7 หมวด `[Observed]` | `What-if` / Learning by Breaking (Fault injection + Global mains `100–240V` + 4-Tab Inquiry) `[Observed]` | Clean Path `/{lang}/{lessonId}` (ไม่มี prefix สำหรับ `en`) via `history.replaceState` + `?flow=` `[Observed]` | `electrical-101:done`, `electrical-101:settings`, `electrical-101:values` `[Observed]` | 20 locales (`en_US` + 19 `og:locale:alternate`, 20 lazy chunks), รองรับ `dir="rtl"` `[Observed]` |
| **learn-arduino** | 16 บท · (ชุดพื้นฐานต่อเนื่อง) `[Observed]` | `What-if` Parameter Tinkering (Read-only C++ + inline `button.param` + Live Line Tracer + Serial Monitor) `[Observed]` | Hash `#<lesson-id>` via `history.replaceState` `[Observed]` | `learn-arduino:done`, `learn-arduino:settings`, `learn-arduino:values`, ความสูง Serial Monitor `[Observed]` | มี 21 locales ใน metadata + เมนู `render_language()` แต่ไม่พบแหล่งโหลด chunk แยก `[Unknown]` |
| **protocol-explorer** | 39 โปรโตคอล · 3 หมวด (`CORE`, `APPLICATION`, `SECURITY`) `[Observed]` | Dual-View `Step-through` (`NETWORK` / `SEQUENCE`) + `Explore` Packet Byte Inspector `[Observed]` | **In-Memory SPA** (ไม่ใช้ URL routing; เปิดมาที่ `http` เสมอ) `[Observed]` | 5 keys: `protocol-explorer:progress:v1`, `:lang`, `:theme`, `:view`, `:speed` `[Observed]` | 22 ปุ่มภาษา (มี `AR`, `HE`), 18 lazy locale chunks (`<lang>-*.js` + `shared-*.js`) `[Observed]`/`[Inferred]` |
| **spark-to-wheels** | 32 บท · 8 หมวด `[Observed]` | Dual-Pane Spatial + 3+1 แท็บ (`OVERVIEW`, `KEY PARTS` Explore, `STEPS` Step-through, `Controls` What-if) `[Observed]` | Hash `#<lesson-id>` `[Observed]` | `spark-to-wheels:settings` + คีย์ความคืบหน้า (`Reset progress`) `[Observed]` | 21 ภาษา (รวม `rtl: true` สำหรับ `ar`/`he`), lazy chunks `./i18n/<lang>/lessons/<slug>.js` (692 รายการ) `[Observed]` |
| **well-structured-queries** | 57 บท · 9 หมวด (278 steps) `[Observed]` | `Step-through` 3 โซนเชื่อมโยง (`DATABASE` → `QUERY RESULT` → `APP`) + 4 แท็บ `data-soon` `[Observed]` | History API Clean Path `/:lessonId/:step` (1-indexed บน URL) via `pushState`/`replaceState` + `popstate` `[Observed]` | Prefix `vsql:*` (theme, lang, progress) `[Observed]` | 21 ภาษา (รวม `ar`, `he`), 20 dynamic chunks + `patterns-*.js` regex substitution `[Observed]` |

---

## 2. การจำแนกโหมดการสอน (Pedagogical Modes Taxonomy)

จากการวิเคราะห์ทั้ง 10 เว็บ สามารถจัดกลุ่มกลไกการสอนออกเป็น **4 โหมดหลัก** ที่มักถูกนำมาประกอบร่วมกัน (Hybrid Pedagogy) `[Inferred]`:

### 2.1 โหมด `step-through` (Curated Guided Storytelling)
- **เว็บตัวแทน**: `byte-sized-algorithms`, `designed-to-scale`, `well-structured-queries`, `protocol-explorer`, `backcountry-101` (14 บท), `spark-to-wheels` (แท็บ `STEPS`) `[Observed]`
- **ลักษณะเฉพาะ**:
  - เนื้อหาถูกแบ่งเป็นลำดับขั้นตายตัว (`steps[]`) ที่มีจำนวนไม่มากต่อบท (เช่น 4–7 ขั้นใน `byte-sized-algorithms` / `well-structured-queries`, 10–12 ขั้นใน `designed-to-scale`, 9–19 ขั้นใน `backcountry-101`) `[Observed]`
  - ทุกขั้นมี **Semantic Step Badge** กำกับบทบาททางการสอน เช่น `CONCEPT`, `PROBLEM`, `IDEA`, `GROW`, `TECHNIQUE`, `QUERY` เพื่อให้ผู้เรียนเข้าใจโครงสร้างเหตุผล `[Observed]`
  - ใช้ **Scene Diffing & Visual Choreography**: แทนที่จะให้ผู้เรียนป้อนโค้ด/สมการเอง ระบบจะซิงก์ 3–4 มุมมองพร้อมกันในทุกขั้น (Diagram/3D Stage + Narrative/Diff + Highlighted Code/Pseudocode + Live State Readout/Result Set) `[Observed]`
  - มีตัวควบคุมลำดับมาตรฐาน: Timeline strip (`IN THIS LESSON`), `Back` / `Next: <ชื่อขั้นถัดไป>`, `Play`/`Pause`/`Replay` และคีย์ลัด (`←`, `→`, `Space`, `R`) `[Observed]`

### 2.2 โหมด `explore` (Spatial & Structural Discovery)
- **เว็บตัวแทน**: `backcountry-101` (5 บท Explore), `spark-to-wheels` (แท็บ `KEY PARTS` + 3D Callout Inspector), `protocol-explorer` (Packet Byte Inspector), `electronics-101` / `learn-arduino` / `how-its-wired` (3D Raycast & Pinout/Components discovery) `[Observed]`
- **ลักษณะเฉพาะ**:
  - ยกเลิกลำดับเวลา (timeline) แล้วเปลี่ยนเป็นการเลือกสำรวจ **Subjects / Parts / Frames** อย่างอิสระ `[Observed]`
  - เชื่อมโยง **2-Way Focus Sync**: คลิกที่ชิ้นส่วน 3D (via `Raycaster`) หรือคลิกที่รายการ/แถวตารางใน Sidebar แล้วกล้องจะซูม/แพนอัตโนมัติ (auto-framing หลบ overlay UI) พร้อมเปิดการ์ดรายละเอียดหรือป้ายสถานะ (`safe`/`caution`/`danger` ใน `backcountry-101`; `E.G.`/`··` ใน `protocol-explorer`) `[Observed]`

### 2.3 โหมด `what-if` (Constrained Parameter Tinkering & Fault Injection)
- **เว็บตัวแทน**: `electronics-101`, `how-its-wired`, `learn-arduino`, `spark-to-wheels` (แท็บ `Controls`) `[Observed]`
- **ลักษณะเฉพาะ**:
  - **ไม่เปิด Free-form Coding/Sandbox ที่ซับซ้อนเกินไปสำหรับผู้เริ่มต้น**: เช่น `learn-arduino` ใช้โค้ด C++ แบบ read-only แล้วฝังปุ่ม `button.param[data-param]` เฉพาะค่าพารามิเตอร์ที่ปลอดภัย (delay, resistance, LED color) แทนการใช้ Monaco/CodeMirror `[Observed]`
  - **Cause-and-Effect & Learning by Breaking**: `how-its-wired` และ `electronics-101` เปิดให้ผู้เรียนเปลี่ยนค่าโหลด, ลัดวงจร, หรือลดค่าตัวต้านทานจนเกิดเอฟเฟกต์พัง/ตัดวงจร (`onBurn`, MCB trip, ประกายไฟ, ควัน) พร้อมกราฟเวลาจริง (`Time-Series`, `Trip Curve`, `Truth Table`) เพื่อสร้างความเข้าใจเชิงลึกโดยไม่เสี่ยงต่อฮาร์ดแวร์จริง `[Observed]`
  - **Real-World Context Controls**: `how-its-wired` ให้ปรับแรงดันไฟบ้านตามประเทศ (`100–240 V`, `50/60 Hz`) และ `spark-to-wheels` มี mechanical controls เฉพาะโดเมน (H-gate shifter, PRNDL quadrant, shift paddles) `[Observed]`

### 2.4 โหมด `engineering-sandbox` (Simulation-First Living Blueprint)
- **เว็บตัวแทน**: `fable-rover` `[Observed]`
- **ลักษณะเฉพาะ**:
  - ไม่มีบทเรียนแบบแบ่งบทหรือตัวนับ `0/N` แต่เปิดฉากเข้าสู่ **Single-Canvas Simulation** ทันทีที่โหลดเสร็จ `[Observed]`
  - ใช้ **Causal Experiment Prompts (`THINGS TO TRY`)** ในหน้าต่าง Help แทนการบังคับเดินตาม step `[Observed]`
  - เปิดให้ผู้เรียนควบคุมตัวแปรสิ่งแวดล้อมและระบบย่อยแบบขนาน (9 ภูมิประเทศ × 7 สวิตช์ระบบย่อย × โหมดเรนเดอร์ `SHADED`/`LINE`/`X-RAY` × `EXPLODE` × เวลา Sol × การขับแบบ Autonomous A* หรือ Manual) โดยที่ตัว **Boot Plotting Sheet** 12 ขั้นตอนทำหน้าที่สอนสถาปัตยกรรมจำลองตั้งแต่ก่อนเข้าหน้าหลัก `[Observed]`

---

## 3. ลำดับ Flow การเรียนและรูปแบบสถาปัตยกรรมข้อมูล (Learning Flow & Data Patterns)

### 3.1 รูปแบบการไหลของการเรียน (Macro → Micro Flow)
1. **Boot & Onboarding Framing**:
   - เว็บที่เบา (SVG/DOM) เช่น `byte-sized-algorithms`, `designed-to-scale`, `protocol-explorer`, `well-structured-queries` เปิดเข้าสู่บทเรียนแรกทันที (`# /big-o/1`, `http`, `/app-db/1`) `[Observed]`
   - เว็บ WebGL2 หนักกว่าบางส่วนใช้ Preloader เป็นตัวสร้างบริบท เช่น `fable-rover` แสดงขั้นตอน pipeline 12 ขั้น (`Plotting Sheet 1 of 2`) `[Observed]`, ส่วน `electronics-101` และ `learn-arduino` Pre-render 3D thumbnails ของทุกบทเรียนล่วงหน้าระหว่าง loading (ซึ่งก่อให้เกิดคอขวดบนเครื่องช้า/headless) `[Observed]`
2. **Curriculum Entry & Discovery**:
   - ใช้ Sidebar Tree / Accordion (`byte-sized-algorithms`, `designed-to-scale`, `protocol-explorer`, `well-structured-queries` Drawer) หรือ Horizontal Lesson Carousel ด้านล่าง (`electronics-101`, `how-its-wired`, `learn-arduino`, `spark-to-wheels`) หรือ Drawer Modal + Quick Rail (`backcountry-101`) `[Observed]`
   - เว็บที่มี 39–86 บทเรียน (`byte-sized-algorithms`, `designed-to-scale`, `protocol-explorer`, `well-structured-queries`) จะเพิ่ม **Command Search Palette (`⌘K` / `/`)** เพื่อให้ค้นหาข้ามบทและข้าม step ได้ทันที `[Observed]`
3. **Micro-Learning Loop ภายใน 1 บทเรียน**:
   - **แบบ Narrative-Driven**: Overview/Step 1 → Step 2..N (ดูการเปลี่ยนแปลงบน Stage + อ่าน `WHAT CHANGED` / `Pseudocode` / `Result Set`) → ถึง Step สุดท้ายบันทึก `done` `[Observed]`
   - **แบบ Workbench-Driven (4-Tab Inquiry)**: `OVERVIEW` (เข้าใจภาพรวม) → `COMPONENTS` / `KEY PARTS` / `PINOUT` (รู้จักชิ้นส่วน) → `CIRCUIT` / `Controls` / `TRY IT YOURSELF` (ทดลองปรับค่า/ดูผล) → `MATHS` / `SPECIFICATIONS` (เข้าใจสมการ/สเปกเชิงลึก) `[Observed]`
4. **Placeholder Future Modes (`Coming Soon`)**:
   - ใน 3 เว็บ (`byte-sized-algorithms`, `designed-to-scale`, `well-structured-queries`) พบแถบนำทางด้านบนที่วางโครงสร้างต่อยอดจาก `Learn` ไปสู่ `Practice`, `Cheatsheets`, `Challenges`/`Design Lab`, และ `Progress` แต่ยังถูกปิดไว้ด้วย toast `"coming soon"` `[Observed]`

### 3.2 สถาปัตยกรรมการจัดเก็บและแบ่งโหลดเนื้อหา (Content Packaging & Splitting)
- **100% Client-Side Static Data (Zero Backend API)**: ทั้ง 10 เว็บฝังเนื้อหาบทเรียนทั้งหมดไว้เป็น Declarative JS/TS Objects ใน build bundle ไม่มีการเรียก REST/GraphQL API ภายนอก `[Observed]`
- **กลยุทธ์ Code Splitting**:
  - *Single Main Bundle*: `designed-to-scale`, `fable-rover`, `learn-arduino`, `protocol-explorer`, `well-structured-queries` รวมเนื้อหาหลัก (ภาษาอังกฤษ) ไว้ใน main chunk `[Observed]`
  - *Curriculum Eager + Lazy Split*: `byte-sized-algorithms` แยก 27 บทแรก (Modules 01–04) ใน `index` และ lazy-load อีก 59 บท (Modules 05–14) ใน `later` `[Observed]`
  - *Per-Lesson 3D World Lazy Chunks*: `backcountry-101` แยกเมทาดาทา 19 บทไว้ใน `app`, แต่แยก `world-*.js` (Time-sliced Generator + LRU Cache สูงสุด 2–4 ฉาก) และ `thumbs-*.js` โหลดตามบทเรียน พร้อม prefetch เมื่อ hover (`onPreviewLesson`) `[Observed]`
  - *Stage/Kit Engine Split*: `spark-to-wheels` แยก `index` (shell + EN content), `kit` (Three.js + builders), `stage` (`BoardStage`), `cycle` และ `thumbs` `[Observed]`

---

## 4. ระบบ Routing, Persistence และ Lazy i18n

### 4.1 เปรียบเทียบรูปแบบ Routing (4 แนวทางที่พบ)
1. **Hash Routing (`#/<lesson>/<step>` หรือ `#<lesson>`)**: พบใน 4 เว็บ (`byte-sized-algorithms`, `designed-to-scale` แบบ 2 segment และ `learn-arduino`, `spark-to-wheels` แบบ 1 segment) `[Observed]`
   - *ข้อดี*: ทำงานบน static hosting ได้ทันทีโดยไม่ต้องตั้งค่า server fallback rewrite `[Inferred]`
   - *ข้อสังเกต*: `byte-sized-algorithms` และ `designed-to-scale` ฟัง `hashchange` เพื่อรองรับ browser back/forward `[Observed]`, ส่วน `learn-arduino` อัปเดตผ่าน `history.replaceState` `[Observed]`
2. **Clean Path Routing (`/:lesson/:step` หรือ `/{lang}/{lessonId}`)**: พบใน `well-structured-queries` (`pushState`/`replaceState` + `popstate` + `hashchange`), `how-its-wired` (`replaceState`), และ `electronics-101` (Hybrid `/#id` → `/id` via `replaceState`) `[Observed]`
   - *ข้อสังเกต*: เหมาะกับ SEO และ URL ที่อ่านง่าย (เช่นรวม `/{lang}/` ใน `how-its-wired`) แต่ต้องอาศัย SPA rewrite rule บนโฮสต์ (Vercel) `[Inferred]`
3. **Query Param State Routing (`URLSearchParams`)**: พบใน `backcountry-101` (`?lesson=fire&step=2.1&lang=...` อัปเดตด้วย `replaceState` โดยไม่มี `popstate`) และ `fable-rover` (Two-way sync ทุกพารามิเตอร์ซิมูเลชัน `?terrain=...&on=...&mode=...` เพื่อแชร์ state ฉาก 3D) `[Observed]`
4. **In-Memory State (No URL Routing)**: พบใน `protocol-explorer` (ไม่แตะ `location` หรือ `history` เลย; รีเฟรชหน้าจะกลับมาที่ `http` เสมอ) `[Observed]`

### 4.2 ระบบ Persistence (`localStorage`)
- **รูปแบบมาตรฐานที่พบใน 9/10 เว็บ** (ยกเว้น `fable-rover` ที่ไม่พบในรายงาน): ใช้ Namespace Prefix เฉพาะโปรเจกต์ เช่น `algolab:*`, `sdt:*`, `learn-electronics:*`, `electrical-101:*`, `learn-arduino:*`, `protocol-explorer:*`, `spark-to-wheels:*`, `vsql:*`, `backcountry101.*` `[Observed]`
- **หมวดหมู่ข้อมูลที่บันทึก**:
  1. `done` / `progress`: `Set` หรือ Array/Map ของ lesson IDs ที่เรียนจบ (บางเว็บเช่น `protocol-explorer:progress:v1` เก็บละเอียดระดับ step เพื่อแสดงจุดสีสถานะ: ยังไม่เริ่ม / กำลังเรียน / จบแล้ว) `[Observed]`
  2. `recent`: ประวัติการเรียนล่าสุดพร้อมเลข step (เช่น 5 รายการล่าสุดใน `algolab:recent` และ `sdt:recent`) `[Observed]`
  3. `values`: ค่าพารามิเตอร์ที่ผู้เรียนปรับค้างไว้ในบทเรียน (`learn-arduino:values`, `electrical-101:values`, `learn-electronics:*`) `[Observed]`
  4. `settings` / UI preferences: `lang`, `theme`, `view` (`network`/`sequence`), `speed`, `labels`, `grid`, `flow`, `turntable`, `reducedMotion`, ความสูง Serial Monitor `[Observed]`

### 4.3 ระบบ Lazy i18n (การรองรับ ~20–22 ภาษา)
- **ขอบเขตภาษา**: เว็บของ `@DilumSanjaya` ส่วนใหญ่ (8–9 จาก 10 เว็บ) รองรับ **20–22 ภาษา** ได้แก่กลุ่ม Latin (`en`, `es`, `pt`/`pt-BR`, `fr`, `it`, `de`, `nl`, `pl`, `tr`, `id`, `vi`, รวมถึง `sq` ใน `protocol-explorer`), Cyrillic/Greek (`el`, `uk`, `ru`), Asian/Indic (`zh-CN`/`zh-Hans`, `zh-Hant`/`zh-TW`, `ja`, `ko`, `hi`), และ **RTL** (`ar`, `he`) `[Observed]`
- **กลไกการจัดเก็บและโหลด**:
  - *Monolithic-per-Language Chunk*: `designed-to-scale`, `how-its-wired`, `electronics-101`, `backcountry-101` โหลดไฟล์คำแปลของภาษานั้น 1 ก้อนเมื่อผู้ใช้สลับภาษา `[Observed]`
  - *Split-Sync with Content Chunks*: `byte-sized-algorithms` แยกเป็น `i18n-{lang}.js` (สำหรับ 27 บทแรก) และ `i18n-{lang}-later.js` (สำหรับ 59 บทหลัง) พร้อม `ready` flag `[Observed]`
  - *Granular Lang × Lesson Matrix*: `spark-to-wheels` แยกถึงระดับ `./i18n/<lang>/lessons/<slug>.js` (692 dynamic import entries) เพื่อไม่ให้โหลดคำแปลทั้ง 32 บทเมื่อเปิดดูแค่บทเดียว `[Observed]`
  - *Template & Unit Helpers*: `well-structured-queries` มี chunk `patterns-*.js` สำหรับ regex template substitution และ `electronics-101` มี formatter ไฮไลต์ตัวเลขพร้อมหน่วยที่สอดคล้องกับภาษา `[Observed]`
- **การตรวจจับและเปลี่ยนภาษา**: เช็ก `?lang=` → `localStorage` → fallback `en`, รองรับ `dir="rtl"` บน root, และใน `protocol-explorer` ใช้ `document.startViewTransition` ทำ fade transition `[Observed]`

---

## 5. Unified Lesson Content Schema (ข้อเสนอสำหรับการสร้างซ้ำ)

โครงสร้าง TypeScript/JSON กลางต่อไปนี้ออกแบบขึ้นใหม่ทั้งหมดโดยสังเคราะห์จากรูปแบบการสอนทั้ง 4 โหมด (`step-through`, `explore`, `what-if`, `sandbox`) เพื่อแยก **เนื้อหาบทเรียน (Data)** ออกจาก **เอนจินแสดงผล (Renderer/Solver)** อย่างสมบูรณ์ `[Inferred]`:

```typescript
// ============================================================================
// Unified Lesson Content Schema (Synthesized Original Specification)
// รองรับโหมด: 'step-through' | 'explore' | 'simulation' (what-if / sandbox)
// ============================================================================

export type PedagogyMode = 'step-through' | 'explore' | 'simulation';
export type LocaleCode = string; // e.g., 'en', 'th', 'ja', 'ar', 'he'

export interface CourseManifest {
  id: string;
  title: string;
  defaultLocale: LocaleCode;
  supportedLocales: Array<{ code: LocaleCode; label: string; rtl?: boolean }>;
  routingStrategy: 'hash' | 'path' | 'query' | 'memory';
  storageNamespace: string; // e.g. 'my-course:v1'
  chapters: ChapterMeta[];
}

export interface ChapterMeta {
  id: string;
  order: number;
  titleKey: string;
  accentToken?: string;
  lessonIds: string[];
}

export interface UnifiedLesson {
  id: string;
  chapterId: string;
  mode: PedagogyMode;
  meta: {
    titleKey: string;
    summaryKey: string;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    estimatedMinutes?: number;
    tags?: string[];
    prerequisites?: string[];
  };
  /** ข้อมูลตั้งต้นสำหรับ Scene/Stage (ใช้ได้ทั้ง SVG 2D/2.5D, DOM Graph, หรือ WebGL 3D) */
  scene: {
    engine: 'svg-iso' | 'dom-svg-graph' | 'webgl-3d' | 'hybrid';
    chunkId?: string; // สำหรับ lazy-load asset/procedural builder ประจำบท
    viewportPreset?: { azimuthDeg?: number; elevationDeg?: number; zoom?: number };
    entities: SceneEntity[];
    connections?: SceneLink[];
  };
  /** ชุดแท็บอธิบายความรู้ด้านขวา (รองรับทั้ง Narrative, Parts, Schematic, Maths, Specs) */
  panels: {
    overview?: RichBlock[];
    concepts?: Array<{ titleKey: string; bodyKey: string; diagramRef?: string }>;
    parts?: InspectablePart[];
    maths?: Array<{ labelKey: string; formulaTex: string; liveBindingKey?: string }>;
    codeTemplate?: ReadOnlyCodeSpec;
  };
  /** โหมด A: Step-through (สำหรับ Algorithms, System Design, SQL, Network Protocols) */
  steps?: LessonStep[];
  /** โหมด B: Explore (สำหรับจำแนกวัตถุ, ชิ้นส่วนเครื่องกล, Packet Dissector) */
  exploreItems?: ExploreSubject[];
  /** โหมด C: Simulation / What-if / Sandbox (สำหรับวงจรไฟฟ้า, Arduino, ฟิสิกส์/กลศาสตร์) */
  simulation?: SimulationSpec;
}

export interface SceneEntity {
  id: string;
  kind: string; // e.g., 'node' | 'table' | 'resistor' | 'block' | 'rover-part'
  labelKey?: string;
  anchor3D?: [number, number, number];
  props?: Record<string, string | number | boolean>;
}

export interface SceneLink {
  id: string;
  fromEntityId: string;
  toEntityId: string;
  kind?: 'wire' | 'fk' | 'network' | 'pointer';
  waypoints?: Array<[number, number, number]>;
}

export interface InspectablePart {
  id: string;
  entityId: string;
  nameKey: string;
  roleKey: string;
  specs?: Record<string, string | number>;
  calloutSide?: 'left' | 'right' | 'top' | 'bottom';
}

export interface ReadOnlyCodeSpec {
  language: 'pseudocode' | 'sql' | 'cpp' | 'http' | 'json';
  lines: string[];
  /** ฝังตัวแปรปรับค่าในบรรทัดโค้ด (แบบ Learn Arduino) */
  inlineParams?: Array<{
    paramKey: string;
    lineIndex: number;
    tokenMatch: string;
    controlId: string;
  }>;
}

// ---------- Mode A: Step-Through ----------
export interface LessonStep {
  id: string;
  index: number;
  badge: 'CONCEPT' | 'PROBLEM' | 'IDEA' | 'TECHNIQUE' | 'QUERY' | 'EXECUTION' | 'SUMMARY';
  titleKey: string;
  bodyKey: string;
  callout?: {
    tone: 'info' | 'key-idea' | 'watch-out' | 'rule-of-thumb';
    textKey: string;
  };
  /** สรุปความเปลี่ยนแปลงเชิงโครงสร้างจาก step ก่อนหน้า (แบบ Designed to Scale) */
  diffNotes?: Array<{ op: 'add' | 'update' | 'remove'; textKey: string }>;
  /** สถานะของฉากในขั้นนี้สำหรับ Scene Diff Engine */
  sceneState: {
    visibleEntityIds: string[];
    highlightedEntityIds?: string[];
    entityOverrides?: Record<string, Record<string, unknown>>;
    activeFlows?: Array<{ linkId: string; flowType: string; speed?: number; lost?: boolean }>;
    cameraFocusEntityIds?: string[];
  };
  /** ซิงค์กับ Code / Readout / Metrics / Checklist */
  highlightedCodeLines?: number[];
  metrics?: Array<{ key: string; labelKey: string; value: string | number; status?: 'neutral' | 'good' | 'warn' | 'danger' }>;
  facts?: Array<{ labelKey: string; value: string; tone?: 'default' | 'muted' | 'accent' }>;
  unlockedObjectiveIds?: string[];
}

// ---------- Mode B: Explore ----------
export interface ExploreSubject {
  id: string;
  entityId: string;
  titleKey: string;
  verdict?: 'safe' | 'caution' | 'danger' | 'neutral';
  summaryKey: string;
  features: Array<{
    id: string;
    labelKey: string;
    detailKey: string;
    anchor3D?: [number, number, number];
  }>;
}

// ---------- Mode C: Simulation / What-if / Sandbox ----------
export interface SimulationSpec {
  solverType: 'steady-state' | 'transient-ode' | 'behavioral-fsm' | 'kinematic-physics';
  fixedDtSeconds?: number;
  maxSubsteps?: number;
  controls: SimControl[];
  charts?: Array<{
    id: string;
    kind: 'time-series' | 'xy' | 'truth-table' | 'bar-load';
    titleKey: string;
    unit: string;
    windowSeconds?: number;
    thresholds?: Array<{ value: number; labelKey: string }>;
  }>;
  guidedExperiments?: Array<{
    id: string;
    promptKey: string;
    targetStateHint?: Record<string, unknown>;
  }>;
}

export type SimControl =
  | { id: string; key: string; kind: 'toggle'; labelKey: string; defaultValue: boolean }
  | { id: string; key: string; kind: 'range'; labelKey: string; min: number; max: number; step: number; unit?: string; defaultValue: number }
  | { id: string; key: string; kind: 'choice' | 'quadrant'; labelKey: string; options: Array<{ value: string; labelKey: string }>; defaultValue: string }
  | { id: string; key: string; kind: 'press'; labelKey: string; actionName: string };

export interface RichBlock {
  type: 'paragraph' | 'schematic-ref' | 'callout' | 'list';
  contentKey: string;
  diagramId?: string;
}
```

### ข้อกำหนดสำหรับสร้างซ้ำ (Replication Requirements)
1. **Strict Separation of Locale Strings**: ห้ามฝังข้อความอธิบายภาษาอังกฤษตายตัวในโค้ดตรรกะของฉาก ให้ใช้ `titleKey`/`bodyKey` อ้างอิงพจนานุกรมภาษา (`locales/{lang}/{chapter}.json`) เพื่อให้สลับภาษาและเปิด `dir="rtl"` ได้โดยไม่แตะ engine `[Inferred]`
2. **Deterministic Scene Identity**: ทุก entity ใน `scene.entities` ต้องมี `id` คงที่ข้าม `steps[]` เพื่อให้ Engine ทำ Position/Opacity Tweening (`enter` / `update` / `exit`) หรือซิงก์ Raycast ↔ 2D Schematic ↔ Code Token ได้แบบ 1:1 `[Observed]` / `[Inferred]`
3. **Time-Step Clamping & Fallback Contract**:
   - ในโหมด `simulation` ต้องจำกัดค่า `dt` (clamping) เพื่อไม่ให้สมการ transient (`RC`, `555`, `Rocker-Bogie`) เพี้ยนเมื่อเฟรมเรตตก `[Observed]`
   - หาก `engine === 'webgl-3d'` ล้มเหลวในการสร้าง context ต้องเตรียม `2D SVG Schematic / Read-only Fallback` ที่อ่าน `panels` และ `simulation.controls` ชุดเดียวกันมาแสดงผลได้ทันที `[Observed]` / `[Inferred]`
4. **Lazy Thumbnail Strategy**: หลีกเลี่ยงการเรนเดอร์ thumbnail WebGL ของทุกบทเรียนพร้อมกันตอนบูต (ปัญหาที่พบใน `learn-arduino` และ `electronics-101`) ให้เปลี่ยนเป็น pre-baked sprite atlas (`backcountry-101`) หรือ lazy-render เฉพาะบทเรียนที่อยู่ใน viewport แทน `[Observed]` / `[Inferred]`
5. **Schema Validation Before Build**: สำหรับบทเรียนที่มีข้อมูลเชิงเทคนิค (เช่น Byte offset ของ `protocol-explorer` หรือ Step diff ของ `well-structured-queries`) ควรมี build-time validator ตรวจความสอดคล้องของ ID, line number, และ length ของข้อมูลก่อนออก production `[Inferred]`
