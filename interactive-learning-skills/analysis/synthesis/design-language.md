# การสังเคราะห์ภาษาดีไซน์ร่วมข้าม 10 เว็บไซต์ (Cross-Site Design Language)

เอกสารนี้สกัดรูปแบบระบบภาพ (Visual Design Language) ร่วมกันจากรายงานวิเคราะห์ทั้ง 10 เว็บ และแปลงเป็นชุด **Design Tokens ที่ออกแบบขึ้นใหม่เอง** เพื่อใช้เป็นมาตรฐานกลางในการสร้างแพลตฟอร์มเรียนรู้เชิงโต้ตอบ (ห้ามคัดลอกโค้ด CSS หรือ asset ต้นฉบับ) `[Observed]` / `[Inferred]`

---

## 1. ภาพรวมอัตลักษณ์ร่วม: "Tactile Technical Manual & Paper Craft"

แม้ทั้ง 10 เว็บจะสอนโดเมนต่างกันตั้งแต่งานกลางแจ้ง วงจรไฟฟ้า รถยนต์ ไปจนถึงฐานข้อมูลและโปรโตคอลเครือข่าย แต่มีแก่นภาษาดีไซน์ร่วมกันอย่างชัดเจน:
- **9 ใน 10 เว็บ** ใช้พื้นผิวโทน **กระดาษอุ่น / กระดาษเขียนแบบ (Warm Parchment / Drafting Paper)** แทนสีขาวจ้าแบบ SaaS ทั่วไป (ค่า hex อยู่ในช่วง `#ebe5d4` ถึง `#fbfaf6`) `[Observed]`
- **1 ใน 10 เว็บ** (`protocol-explorer`) เลือกใช้ **Crisp Blueprint White (`#fdfdfe`) คู่หมึกน้ำเงิน (`#0032a0`)** เพื่อให้ Hex Dump และ Packet Inspector อ่านคมชัดระดับเครื่องมือวิศวกรรมเครือข่าย `[Observed]`
- **Zero-Framework CSS + LightningCSS**: เว็บส่วนใหญ่ใช้ Vanilla CSS ร่วมกับ CSS Custom Properties (และคอมไพล์ด้วย LightningCSS พร้อม `light-dark()` หรือ `[data-theme="dark"]`) โดยไม่พึ่ง Tailwind CSS `[Observed]`

---

## 2. Typography (การจับคู่ฟอนต์และสเกล)

จากการสำรวจทั้ง 10 เว็บ พบ **3 รูปแบบการจัดคู่ฟอนต์ (Typography Pairings)** ชัดเจน `[Observed]`:

| รูปแบบ (Archetype) | ตัวอย่างเว็บที่พบ | โครงสร้างการจับคู่ฟอนต์ | จุดประสงค์ทางสายตา |
|---|---|---|---|
| **1. Condensed Manual + Sans + Mono** *(Triad)* | `backcountry-101` (`Barlow Condensed` + `Barlow`), `electronics-101` & `spark-to-wheels` (`Barlow` + `Barlow Semi/Condensed` + `JetBrains Mono`), `how-its-wired` (`Sofia Sans` + `Semi Condensed` + `JetBrains Mono`), `learn-arduino` (`Asap` + `Semi Condensed` + `JetBrains Mono`) `[Observed]` | Display/HUD Badges ใช้ **Condensed Sans** (`500–800`), คำอธิบายใช้ **Humanist/Grotesque Sans** (`400–600`), ตัวเลขค่าไฟฟ้า/โค้ดใช้ **Monospace** `[Observed]` | Condensed ประหยัดพื้นที่บนป้าย callout 3D และการ์ดควบคุมที่ข้อมูลแน่น `[Inferred]` |
| **2. Clean UI Sans + Technical Mono** *(Dual)* | `byte-sized-algorithms`, `well-structured-queries` (`Inter Variable` + `JetBrains Mono Variable`) `[Observed]` | เนื้อหาบทเรียนใช้ **Inter** (`400–600`), Pseudocode / SQL / Readout / Step Index ใช้ **JetBrains Mono** `[Observed]` | แยก "คำอธิบายเชิงแนวคิด" ออกจาก "รหัสและข้อมูล" ได้ชัดเจนในสายตาเดียว `[Inferred]` |
| **3. Monospace-Only Technical Sheet** *(Single)* | `designed-to-scale` (`JetBrains Mono` 100–800), `fable-rover` (`IBM Plex Mono` 400–600), `protocol-explorer` (`Noto Sans Mono` 400–800) `[Observed]` | ใช้ **Monospace Variable** ตลอดทั้งหน้า (ตั้งแต่หัวข้อจนถึง KPI และตาราง) `[Observed]` | สร้างอารมณ์ "เอกสารเขียนแบบวิศวกรรม / Terminal Lab" ที่สม่ำเสมอ `[Inferred]` |

### ข้อกำหนดด้าน Typography ที่สังเคราะห์ได้
- **Self-Hosted Variable `.woff2`**: ทุกเว็บโหลดฟอนต์แบบ self-hosted `.woff2` (1–7 ไฟล์ รวม ~40–160 KB) เพื่อกัน FOUT และไม่พึ่ง CDN ภายนอก `[Observed]`
- **Tabular Numerals**: ค่าตัวเลขสดที่อัปเดตระหว่าง simulation (เช่น `RPS`, `Latency`, `Wheel Loads`, `Time`, `mA`) ใช้ `font-variant-numeric: tabular-nums` เพื่อไม่ให้ตัวเลขสั่นซ้าย-ขวาขณะเปลี่ยนค่า `[Observed]`
- **Non-Latin Fallback Stack**: เว็บที่รองรับ ~20–22 ภาษา (รวม CJK, Devanagari, Arabic, Hebrew) ใช้ `--script-fonts` หรือ system fallback stack สำหรับสคริปต์ที่ไม่ใช่ Latin `[Observed]`

---

## 3. Color System (Light/Dark, `light-dark()`, Semantic & Status Accents)

### 3.1 การจัดการ Light / Dark Theme
- **6 เว็บ** (`byte-sized-algorithms`, `designed-to-scale`, `how-its-wired`, `learn-arduino`, `spark-to-wheels`, `well-structured-queries`) มีสัญญาณการคอมไพล์ `light-dark()` ของ LightningCSS (`--lightningcss-light`, `--lightningcss-dark`) และหลายเว็บ (`byte-sized-algorithms`, `designed-to-scale`, `protocol-explorer`, `well-structured-queries`) มีปุ่มสลับ Light/Dark theme ชัดเจน (เช่นพื้นมืด `#0b0c0e` หรือ `#0b1020`) `[Observed]`
- **เว็บ 3D Workbench บางส่วน** (`backcountry-101`, `fable-rover`, `electronics-101`, `spark-to-wheels`) เน้นธีมกระดาษอุ่นสว่างเป็นหลักในการแสดงผลฉาก 3D `[Observed]` *(หมายเหตุ: `fable-rover` มีฟิลเตอร์ `#night` สำหรับจำลองเวลา Sol กลางคืนในฉาก 3D แทน dark UI theme `[Observed]`)*

### 3.2 Semantic & Domain Accent Roles
เมื่อสังเคราะห์สีเน้นจากทั้ง 10 เว็บ พบการใช้สีเพื่อแยกหน้าที่ทางความหมายอย่างเคร่งครัดมากกว่าการใช้สีตกแต่ง `[Observed]`:
1. **Primary Ink / Dark Structural Anchor**: สีหมึกเข้มอมน้ำเงินหรือน้ำตาลเข้ม (`#18213d`, `#1f160f`, `#1f1d1a`, `#24211d`, `#0032a0`) สำหรับตัวอักษรหลัก เส้นขอบ และลายเส้น Ink Outline `[Observed]`
2. **Primary Action / Focus Accent**: โทนส้มอิฐ/คอรัล/แดงช่าง (`#e2705a`, `#e8714f`, `#b3281f`, orange telemetry) สำหรับปุ่ม `Next`, active step, ตารางหลัก (`--a`), และการเน้นจุดโฟกัส `[Observed]`
3. **Secondary / Paired Entity Accent**: โทนเขียวอมฟ้า (`#1aa3a1`, `#2e9387`) สำหรับตาราง/ชุดข้อมูลคู่เปรียบเทียบ (`--b`), ลิงก์, หรือตัวแปรระบบไฟฟ้า `[Observed]`
4. **Status Semantic Colors**:
   - `Safe / Healthy / OK`: เขียว (`#3f9a62` ใน `well-structured-queries`, `safe` badge ใน `backcountry-101`, `good` ใน `designed-to-scale`) `[Observed]`
   - `Caution / Warn / Active Telemetry`: เหลืองอำพัน/ส้ม (`#e0a030` ใน `well-structured-queries`, `caution` ใน `backcountry-101`, `.warn` ใน `fable-rover` & `designed-to-scale`) `[Observed]`
   - `Danger / Error / Trip / Lost`: แดงเข้ม (`danger` ใน `backcountry-101`, `failed request` ใน `designed-to-scale`, `lost` ใน `protocol-explorer`, `onBurn`/short circuit ใน `electronics-101`/`how-its-wired`) `[Observed]`
   - `Muted / Null / Ghost`: เทาอุ่น (`#9f998d` สำหรับ `NULL` ใน `well-structured-queries`, `ghost` node ใน `designed-to-scale`) `[Observed]`

---

## 4. Spacing, Dual-Pane Density & Responsive Strategy

### 4.1 โครงสร้าง Spatial Layout หลัก
1. **3-Column Engineering Workbench**: พบใน `byte-sized-algorithms`, `designed-to-scale`, `protocol-explorer`, `fable-rover` (Left Curriculum/Systems Rail + Center Visual Stage + Right Narrative/Inspector/Telemetry) `[Observed]`
2. **2-Pane Spatial + Tabbed Inspector + Bottom Dock**: พบใน `backcountry-101`, `electronics-101`, `how-its-wired`, `learn-arduino`, `spark-to-wheels`, `well-structured-queries` (Left Icon Rail หรือ Drawer + พื้นที่ Stage ขนาดใหญ่ + การ์ดขวาแบบ 3–4 แท็บ + แถบ Stepper/Carousel ด้านล่าง) `[Observed]`

### 4.2 Floating HUD & Safe-Area Framing
- **HUD Pill Isolation**: ปุ่มควบคุมกล้องและ Playback (`Play/Pause`, `Speed`, `Fit`, `Zoom`, `Reset`, `Fullscreen`) มักแยกเป็น Floating Pill เหนือหรือใต้ Stage เพื่อไม่ให้แย่งพื้นที่ Stage หลัก `[Observed]`
- **UI Collision Avoidance**: ทั้ง `backcountry-101` (auto-framing หลบการ์ดขวา/แถบล่าง), `designed-to-scale` (`cardClear` ย้ายมุม HUD panel 4 มุมอัตโนมัติ), และ `electronics-101`/`learn-arduino`/`how-its-wired` (ซ่อน/หลบ callout เมื่อทับปุ่มกล้อง) ต่างออกแบบให้ Diagram รู้จักขอบเขตของ UI Overlay `[Observed]`

### 4.3 Responsive Collapse Rules
- จุดตัดความกว้างที่พบข้ามเว็บอยู่ในช่วง `<= 600px` (`how-its-wired`), `<= 860px` (`well-structured-queries`), `<= 999px` (`fable-rover`), และ `>= 1360px` (`protocol-explorer`) `[Observed]`
- รูปแบบการยุบตัวบนมือถือ (`390×844`):
  - Sidebar ด้านซ้ายเปลี่ยนเป็น **Slide-over Drawer** หรือ **Bottom Tab Bar** (`electronics-101`, `learn-arduino`) หรือ **Bottom Drawers `SYSTEMS`/`VEHICLE`** (`fable-rover`) `[Observed]`
  - เรียงลำดับจากบนลงล่าง: Top Header → Visual Stage → Timeline/Controls (หรือ Sticky Footer Bar สำหรับ `Back`/`Next`) → Narrative & Code Cards `[Observed]`

---

## 5. Motion & Reduced-Motion

| กลไก Motion | เว็บที่ใช้งาน | ลักษณะการใช้งาน |
|---|---|---|
| **`requestAnimationFrame` Loop** | `byte-sized-algorithms`, `designed-to-scale`, `electronics-101`, `fable-rover`, `how-its-wired`, `learn-arduino`, `protocol-explorer`, `spark-to-wheels`, `well-structured-queries`, `backcountry-101` `[Observed]` | คุม Camera tween/orbit, 3D kinematics, Packet flight `[0..1]`, `beads` flow, Auto-fit `viewBox` interpolation (620–860ms easeInOut ใน `byte-sized-algorithms`; clamped `0.4s` ใน `backcountry-101`; `170ms` cubic-out ใน `how-its-wired`) `[Observed]` |
| **Web Animations API (`element.animate`)** | `protocol-explorer` (20 จุด), `well-structured-queries` (6 จุด) `[Observed]` | ขับเคลื่อน DOM/SVG transition แบบ imperative ระหว่าง step diffing `[Observed]` |
| **View Transitions API (`startViewTransition`)** | `protocol-explorer` `[Observed]` | ทำ circular `clip-path` reveal ตอนสลับธีม Light/Dark และ fade ตอนเปลี่ยนภาษา `[Observed]` |
| **CSS `@keyframes`** | `backcountry-101` (`tag-pulse`), `designed-to-scale` (`value-in`, `chip-flash`, `fx-burst`), `well-structured-queries` (9 ชุด เช่น `pop-in`, `lk-flow`, `gh-shake`), `protocol-explorer` (12 ชุด) `[Observed]` | เน้น micro-feedback เมื่อตัวเลขเปลี่ยน, packet วิ่ง, หรือเตือน error `[Observed]` |
| **`prefers-reduced-motion` Dual Guard** | ตรวจพบทั้ง CSS `@media (prefers-reduced-motion: reduce)` และ JS `matchMedia` / Settings toggle (เช่น `byte-sized-algorithms` 8 rules, `protocol-explorer` 3 rules + JS, `well-structured-queries` 2 rules, `how-its-wired`, `learn-arduino`, `spark-to-wheels`, `fable-rover`, `backcountry-101`, `designed-to-scale`, `electronics-101`) `[Observed]` | ลดระยะเวลา transition เป็น near-instant, ปิด auto-rotate/particle flow, และข้าม camera interpolation ไปยังตำแหน่งปลายทางทันที `[Observed]` |

---

## 6. Elevation, Stroke และ Ink-Outline Aesthetic

ภาษาพื้นผิวและเส้นสายเป็นเอกลักษณ์สำคัญที่สุดที่เชื่อมโยงเว็บทั้ง 10 เข้าด้วยกัน `[Observed]` / `[Inferred]`:
1. **Procedural Paper Grain (0 Network Bytes)**: `byte-sized-algorithms`, `designed-to-scale`, และ `fable-rover` ใช้ Inline SVG Data URI ที่มี `<feTurbulence type="fractalNoise">` ซ้อนบนพื้นหลังด้วย blend mode เพื่อสร้างผิวกระดาษจริงโดยไม่โหลด PNG `[Observed]`
2. **Hard-Edge Tactile Elevation**: แทนที่จะใช้เงาฟุ้ง (`box-shadow: 0 10px 30px rgba(...)`) เว็บอย่าง `designed-to-scale` (`--pop-shadow`) และ `well-structured-queries` (`--edge` ขอบล่างหนา + แถวข้อมูลยกตัว) ใช้ **Hard-offset / Stepped Borders** ที่ให้สัมผัสเหมือนการ์ดกระดาษแข็งหรือบล็อก 2.5D `[Observed]`
3. **Drafting Chrome & Ambient Grid Frames**:
   - กรอบกระดาษเขียนแบบมี Zone Grid `1–6` / `A–D` และรอยพับ (`fable-rover`) `[Observed]`
   - พื้นหลังลาย PCB traces จางๆ (`electronics-101`, `how-its-wired`, `learn-arduino`) `[Observed]`
   - พื้นแผนที่ภูมิประเทศ Procedural Topographic Map (`backcountry-101`) หรือ Isometric Diamond/Dot Grid (`byte-sized-algorithms`, `designed-to-scale`, `well-structured-queries`) `[Observed]`
4. **Ink-Outline 3D & 2.5D Cel Shading**:
   - เว็บ 3D ใช้ 2 เทคนิคหลักเพื่อเลียนแบบลายเส้นหนังสือคู่มือ: **Normal+Depth Post-Processing Shader** (`backcountry-101`, `learn-arduino`) และ **Inverted-Hull `BackSide` Outline** (`electronics-101`, `fable-rover` boulders) `[Observed]`
   - เว็บ 2.5D SVG (`byte-sized-algorithms`, `designed-to-scale`) ใช้เส้นขอบคม 1–2px คู่กับ SVG `<pattern>` ลายแรเงาเส้นทแยง (diagonal hatch) `[Observed]`

---

## 7. ชุด Design Tokens ที่ออกแบบขึ้นใหม่ (Original Synthesized Token System)

ชุดโทเค็น CSS ต่อไปนี้ออกแบบใหม่ทั้งหมดโดยกลั่นจากหลักฐานของทั้ง 10 เว็บ (สามารถนำไปปรับใช้กับทั้งระบบ `light-dark()` หรือ `[data-theme="dark"]` ได้ทันที) `[Inferred]`:

```css
/* ==========================================================================
   Synthesized Interactive Learning Design System Tokens (Original)
   Aesthetic: Tactile Technical Manual & Inked Blueprint
   ========================================================================== */

:root {
  color-scheme: light dark;

  /* 1. Typography Scale & Pairings */
  --font-display: 'Barlow Condensed', 'Barlow Semi Condensed', system-ui, sans-serif;
  --font-body: 'Inter', 'Barlow', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace;

  --text-xs: 0.75rem;    /* 12px - Badges, axis ticks, hex byte offsets */
  --text-sm: 0.8125rem;  /* 13px - Dense inspector specs, table cells */
  --text-base: 0.9375rem;/* 15px - Narrative explanations */
  --text-lg: 1.125rem;   /* 18px - Card & step headings */
  --text-xl: 1.5rem;     /* 24px - Lesson title */

  /* 2. Surfaces (Warm Parchment Light <-> Deep Ink Slate Dark) */
  --surface-canvas: light-dark(#f4ede0, #0d1017);
  --surface-paper: light-dark(#fbf8f2, #151a24);
  --surface-sunken: light-dark(#eae1cf, #090b10);
  --surface-overlay: light-dark(rgba(251, 248, 242, 0.92), rgba(21, 26, 36, 0.92));

  /* 3. Ink & Hairline Strokes */
  --ink-primary: light-dark(#1a1f2e, #ede8dd);
  --ink-secondary: light-dark(#525866, #9aa2b1);
  --ink-muted: light-dark(#8b8579, #646c7a);
  --ink-outline: light-dark(#18213d, #05070b); /* 3D/2.5D ink edge stroke */

  --stroke-hairline: light-dark(#dcd3c1, #272e3f);
  --stroke-strong: light-dark(#1f1d1a, #414b63);
  --grid-line: light-dark(rgba(26, 31, 46, 0.06), rgba(237, 232, 221, 0.06));

  /* 4. Semantic & Pedagogical Accents */
  --accent-primary: light-dark(#d95d43, #f0765c); /* Focus, primary CTA, Entity A */
  --accent-secondary: light-dark(#1c8c89, #34b3af); /* Paired Entity B, live circuit */
  --accent-blueprint: light-dark(#0032a0, #5c8dff); /* Technical schematic / byte focus */

  --status-safe: light-dark(#2f855a, #48bb78);
  --status-warn: light-dark(#c97a16, #ecc94b);
  --status-danger: light-dark(#c53030, #fc8181);
  --status-ghost: light-dark(#9f998d, #5a6270);

  /* 5. Elevation & Tactile Geometry */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-pill: 999px;
  --border-width: 1px;
  --shadow-tactile: 2px 3px 0 var(--stroke-strong); /* Hard-edge neo-manual lift */
  --shadow-card: 0 2px 0 var(--stroke-hairline);

  /* 6. Dual-Pane / 3-Column Density Tokens */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --rail-width: 68px;
  --sidebar-width: 260px;
  --inspector-width: 380px;
  --topbar-height: 52px;

  /* 7. Motion & Timing Curves */
  --ease-snappy: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-micro: 150ms;
  --dur-step: 360ms;
  --dur-camera: 640ms;
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --dur-micro: 1ms;
    --dur-step: 1ms;
    --dur-camera: 1ms;
  }
}
```
