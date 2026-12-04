# รายงานการวิเคราะห์เว็บ Interactive Learning: `designed-to-scale`

- **URL เป้าหมาย:** `https://designed-to-scale.vercel.app/` `[Observed]`
- **ชื่อคอร์ส / ผู้สร้าง:** System Design — an interactive course โดย Dilum Sanjaya (`@DilumSanjaya`) `[Observed]`
- **วันที่เก็บหลักฐาน:** 2026-12-04 `[Observed]`

---

## A. ภาพรวมและแนวทางการสอน

### 1. แนวคิดหลักและกลุ่มเป้าหมาย
- `[Observed]` เป็นคอร์สเรียน **System Design แบบ Interactive Step-by-Step** ครอบคลุม 40 บทเรียน แบ่งเป็น 9 โมดูล (01. Foundations 3 บท, 02. Scaling 5 บท, 03. Data & Storage 11 บท, 04. Communication 4 บท, 05. Reliability 4 บท, 06. Architecture 4 บท, 07. Security 3 บท, 08. Shipping 2 บท, 09. Whole Systems 4 บท)
- `[Observed]` บทเรียนมีเมตาดาต้าบอกระยะเวลาเรียน (เช่น `10 min`, `12 min`), ระดับความยาก (เช่น `Beginner`, `Intermediate`) และจำนวน step (เช่น `10 steps`, `12 steps`) ซึ่งออกแบบมาเพื่อผู้เรียนตั้งแต่ระดับเริ่มต้นจนถึงผู้เตรียมออกแบบระบบขนาดใหญ่ (`HLD & LLD`, `Design a URL Shortener`, `Design a News Feed`, `Design a Chat System`)

### 2. โครงสร้างการเรียนรู้ (Pedagogical Flow)
- `[Observed]` ใช้รูปแบบ **Guided Step-Through Narrative + Live Isometric Diagram** แบ่งหน้าจอ Desktop เป็น 3 คอลัมน์หลัก:
  1. **ซ้าย (Course Sidebar):** แผนผังหลักสูตรแบบ Folder/Tree แยกสีตามโมดูล พร้อมตัวนับความคืบหน้า (`0/3`, `0/5`, ...) และแถบสรุป `PROGRESS 0 / 40` ด้านล่าง
  2. **กลาง (Interactive Stage):** แสดงหัวข้อบทเรียน, แถบ KPI Metrics (เช่น `USERS`, `REQUESTS / S`, `P95 LATENCY`, `ERRORS`, `HEALTHY SERVERS` หรือ `SERVERS ON RING`, `KEYS MOVED`, `BIGGEST SHARE`), ปุ่มควบคุม (`Fit`, `Replay`, `Pause`, `Fullscreen`), เวทีแผนภาพ Isometric SVG ขนาดใหญ่, Legend สัญลักษณ์ packet, และแถบ Stepper (`IN THIS LESSON`) ด้านล่าง
  3. **ขวา (Narrative & Learning Outcomes):** แสดง Step ปัจจุบัน พร้อมป้ายหมวดบทบาทของ step (เช่น `PROBLEM`, `TECHNIQUE`), คำอธิบายสั้นกระชับ, กล่องเน้นประเด็น (`KEY IDEA` / `GOOD TO KNOW` / `WATCH OUT` / `COMING UP`), ส่วน `WHAT CHANGED` ที่สรุปการเปลี่ยนแปลงในแผนภาพระหว่าง step ก่อนหน้ากับ step นี้แบบ diff (`+`, `~`), ปุ่ม `Back` / `Next: ...` พร้อม hint คีย์ลัด และรายการ `YOU'LL LEARN` แบบ checklist ด้านล่าง
- `[Observed]` **Progress Tracking:** เมื่อผู้เรียนกดเดินหน้าถึง step สุดท้ายของบทเรียน (`step === steps.length - 1`) ระบบจะบันทึกสถานะจบลง `localStorage` และติ๊กถูกที่บทเรียนใน sidebar รวมถึงเช็กบ็อกซ์ใน `YOU'LL LEARN` ตามความคืบหน้าของ step `[Observed]`
- `[Observed]` แถบนำทางด้านบนมี 4 เมนู (`Learn`, `Practice`, `Design Lab`, `Cheatsheets`) โดยปัจจุบันใช้งานได้เฉพาะ `Learn` ส่วนอีก 3 เมนูแสดง toast แจ้งว่า `"coming soon"`

### 3. ความแตกต่างของเวอร์ชันมือถือและเดสก์ท็อป
- `[Observed]` จาก `mobile-home.png` (และ `desktop-home.png`) พบว่าในมุมมองแคบ/มือถือ แถบ metadata ด้านบนบางส่วนถูกซ่อน (เช่นเครดิต `@DilumSanjaya` และปุ่มเปลี่ยนภาษา/ธีมย้ายหรือพับ) และมีปุ่มเปิด/ปิด Course Drawer (`Open the course menu` / `Close the course menu`) สำหรับพับ sidebar ในหน้าจอเล็ก `[Inferred]` จากการมีปุ่มเฉพาะสำหรับเปิด/ปิดเมนูคอร์สและ layout ที่เรียงคอลัมน์จากซ้ายไปขวาในภาพมือถือแบบ full-page capture

---

## B. Tech Stack และสถาปัตยกรรม

### 1. Core Stack & Build Tooling
- `[Observed]` **Zero-Framework Vanilla TypeScript/JavaScript + Vite:** ไม่มี React, Vue, Svelte, Solid, D3, GSAP หรือ Framer Motion ใน bundle (ตรวจไม่พบ React internals, `useState`, `useEffect` และ `telemetry.json` รายงาน `hasVite: true`, `hasReactRootKey: false`)
- `[Observed]` **DOM Construction:** ใช้ `document.createElement` + `template literals` ร่วมกับ `innerHTML` และการสร้าง SVG ผ่าน `document.createElementNS`
- `[Observed]` **CSS & Styling:** CSS เดียวขนาด ~50 KB (`51,252` bytes decoded) ใช้ `LightningCSS` รองรับ `light-dark()` theme variables (`--lightningcss-light`, `--lightningcss-dark`) และมี `prefers-reduced-motion` media query รองรับการลดแอนิเมชัน `[Observed]`
- `[Observed]` **Typography & Paper Aesthetic:** โหลดฟอนต์ตัวเดียวคือ `JetBrains Mono` (variable weight `100–800`, `.woff2` ขนาด ~40 KB) เป็นทั้ง body, heading และ label พร้อมพื้นหลังสีครีมกระดาษ (`--paper: #f4ebe0`) ทับด้วย noise texture จาก inline SVG `feTurbulence` data URI (`220x220`) และเส้นขอบสไตล์ neo-brutalist drop shadow (`--pop-shadow: 1.5px 2.5px 0 var(--drop)`)

### 2. Routing, State & Persistence
- `[Observed]` **Hash-Based SPA Routing:** ใช้ `location.hash` และ `hashchange` event ในรูปแบบ `#/<lesson-slug>/<step-number>` (เช่น `#/load-balancing/3`, `#/consistent-hashing/3`) และอัปเดต `document.title` ตามชื่อบทเรียน
- `[Observed]` **Client-Side Persistence (`localStorage`):** เก็บ state ภายใต้ prefix `sdt:` ได้แก่รายการบทเรียนที่เรียนจบ (`sdt:done`), ประวัติการเข้าเรียนล่าสุด (`sdt:recent`), ภาษา (`sdt:lang`) และสถานะการเปิดโมดูล `[Observed]`
- `[Observed]` **Internationalization (i18n) แบบ Lazy Chunking:** รองรับ 22 ภาษา (รวม `en`, `es`, `pt`, `fr`, `it`, `de`, `nl`, `pl`, `tr`, `id`, `vi`, `el`, `uk`, `ru`, `zh-Hans`, `zh-Hant`, `ja`, `ko`, `hi`, `ar`, `he` และโหมด RTL สำหรับภาษา `ar`/`he`) โดยแยกไฟล์ข้อมูลบทเรียนเป็น JS chunk รายภาษา (เช่น `lessons-ja-*.js`, `lessons-ar-*.js`) แล้วโหลดแบบ dynamic `import()` เฉพาะเมื่อผู้ใช้สลับภาษา
- `[Observed]` **Dormant Read-Aloud Subsystem:** ใน bundle มีโค้ดเชื่อมต่อ Web Speech API (`window.speechSynthesis` และ `SpeechSynthesisUtterance`) พร้อม keyframes สำหรับแอนิเมชันคลื่นเสียง (`.speak-wave`) แต่ถูกปิดไว้ด้วย feature flag (`readAloud: !1`)

### 3. สถาปัตยกรรม Data-Driven Diagram Engine
- `[Observed]` ข้อมูลบทเรียนทั้งหมดไม่ได้ใช้รูปภาพ bitmap หรือโมเดล 3D จากภายนอก แต่เขียนเป็น **declarative scene definitions** (entities, links, flows, metrics, legend, callouts, diffs) แล้วส่งให้ SVG Engine (`Stage` class) คำนวณ layout, หลบการชนของป้ายกำกับอัตโนมัติ และ render เป็น SVG เชิงโต้ตอบแบบ real-time ด้วย `requestAnimationFrame`
- `[Observed]` มีระบบ Search (`⌘K`) ที่ preload โมดูลบทเรียนทั้งหมดเมื่อเปิด dialog เพื่อค้นหาได้ทั้งระดับชื่อบทเรียนและระดับ step ย่อย `[Observed]`

---

## C. รายการ UI Element (Element Inventory)

| Element | หน้าที่ | ตำแหน่ง/หน้าที่พบ | ทำงานอย่างไร (Event / State) | ทำซ้ำได้ยากแค่ไหน |
| :--- | :--- | :--- | :--- | :--- |
| **Course Header & Top Nav** (`Learn`, `Practice`, `Design Lab`, `Cheatsheets`) | สลับโหมดการใช้งานของแพลตฟอร์ม | แถบ Topbar ทุกหน้า | คลิกปุ่ม `Learn` แสดงมุมมองบทเรียน; ปุ่มอื่นทริกเกอร์ toast `"coming soon"` พร้อมอัปเดตสถานะ `is-active` | **ง่าย** |
| **Global Search Trigger & Command Palette (`⌘K`)** | ค้นหาบทเรียน แนวคิด และ step เฉพาะจุด | Topbar ขวาบน + Modal overlay (`role="dialog"`) | กดปุ่มหรือ `⌘K`/`Ctrl+K` เปิด dialog, โหลดดัชนีบทเรียน, กรองตาม input, ใช้ `ArrowUp`/`ArrowDown`/`Tab` เลือก และ Enter เพื่อเปลี่ยน `location.hash` | **กลาง** |
| **Language Switcher Dropdown** | สลับภาษา UI และเนื้อหาบทเรียน (22 ภาษา) | Topbar ขวาบน (และใน drawer) | คลิกเปิดเมนู `menuitemradio`, รองรับ keyboard arrow navigation, เปลี่ยนค่าใน `localStorage` (`sdt:lang`) และ dynamic `import()` chunk ภาษาใหม่ + สลับ RTL เมื่อเลือก `ar`/`he` | **กลาง** |
| **Dark/Light Theme Toggle** | สลับโหมดสีสว่างและมืด | Topbar ขวาบน (`Switch to dark theme`) | คลิกสลับ theme attribute/class บน root เพื่อเปลี่ยนตัวแปร `--lightningcss-light`/`--lightningcss-dark` และชุดสีของ SVG `<defs>` | **ง่าย–กลาง** |
| **Collapsible Course Tree Sidebar** | นำทางระหว่าง 9 โมดูลและ 40 บทเรียน พร้อมแสดงสถานะเรียนจบ | คอลัมน์ซ้ายบน Desktop / Drawer บน Mobile | คลิกหัวโมดูลเพื่อ expand/collapse (`X.open`), คลิกลิงก์บทเรียนเปลี่ยน `location.hash`, อ่าน `X.done` เพื่อแสดงเครื่องหมายถูก | **ง่าย** |
| **Progress Footer Bar & Summary** | แสดงความก้าวหน้ารวม (`PROGRESS 0 / 40`) | มุมซ้ายล่างของ Sidebar | คำนวณสัดส่วนจาก `Set` ใน `X.done`; คลิกเพื่อเปิด/ดูรายละเอียดความคืบหน้ารายโมดูล | **ง่าย** |
| **Lesson Header & Metadata Pills** | แสดง Breadcrumb, ชื่อบทเรียน, คำอธิบาย, เวลา, ระดับ, จำนวน step | ส่วนบนของคอลัมน์กลางทุกหน้าบทเรียน | อัปเดต DOM แบบ reactive เมื่อเปลี่ยนบทเรียน (sync กับ `lesson` metadata) | **ง่าย** |
| **KPI Metric Strip** | แสดงค่าตัวเลขจำลองของระบบใน step นั้นๆ (เช่น Latency, RPS, Healthy Servers) | เหนือเวทีแผนภาพทุกบทเรียน | รับ array ของ metrics ประจำ step แสดงผลพร้อม animation (`value-in`, `chip-flash`) และสีสถานะ (`good`/`warn`) | **ง่าย** |
| **Stage Controls (`Fit`, `Replay`, `Pause`, `Fullscreen`)** | ควบคุมมุมมองและการเล่นแอนิเมชันของแผนภาพ | มุมขวาบนเหนือเวทีแผนภาพ | `Fit` รีเซ็ต pan/zoom ให้พอดีจอ; `Replay` รีเซ็ตเวลาแอนิเมชันกลับจุดเริ่ม step; `Pause` (`Space`) หยุด/เล่น `requestAnimationFrame` loop; `Fullscreen` ขยาย stage เต็มจอ | **กลาง** |
| **Interactive Isometric SVG Stage** | แสดงสถาปัตยกรรมระบบและแพ็กเก็ตข้อมูลที่เคลื่อนไหว | พื้นที่หลักกลางจอทุกหน้าบทเรียน | รองรับ touch pinch-to-zoom, 1-finger pan, gesture swipe, auto-fit `ResizeObserver`, และ smooth camera blend ระหว่าง step | **ยาก** |
| **Packet Legend Strip** | อธิบายความหมายของสี/รูปทรงจุดวิ่งบนเส้นเชื่อม | มุมซ้ายล่างใต้เวทีแผนภาพ | ดึง key จาก `flows` ของ step ปัจจุบันมา map กับพจนานุกรม legend (`request`, `response`, `health check`, `failed request`, `moving data / copies`, ฯลฯ) | **ง่าย** |
| **Step Timeline Bar (`IN THIS LESSON`)** | แสดงทุก step ในบทเรียนและให้กระโดดข้ามไปมาได้ | ด้านล่างคอลัมน์กลางทุกหน้าบทเรียน | แสดงปุ่มวงกลมมีเลข step + ชื่อสั้น; คลิกเพื่อเปลี่ยน `location.hash` ไปยัง step นั้นโดยตรง | **ง่าย** |
| **Narrative & Diff Panel (`STEP X/N`, `KEY IDEA`, `WHAT CHANGED`)** | อธิบายเหตุการณ์ของ step พร้อมเปรียบเทียบสิ่งที่เพิ่ม/เปลี่ยน | คอลัมน์ขวาบนทุกหน้าบทเรียน | อัปเดตเนื้อหาทุกครั้งที่เปลี่ยน step; แสดง tag (`PROBLEM`, `TECHNIQUE`, ฯลฯ), callout box 4 ประเภท, และรายการ diff (`+`, `~`) | **ง่าย** |
| **Back / Next Navigation & Keyboard Hints** | เลื่อน step ถอยหลัง/ถัดไป พร้อมปุ่มลัด `←` `→` `R` `Space` | คอลัมน์ขวาตรงกลาง | คลิกหรือกดคีย์บอร์ด `ArrowLeft`/`ArrowRight` เปลี่ยน `step`, `R` replay, `Space` toggle pause; แสดงชื่อ step ถัดไปบนปุ่ม `Next` | **ง่าย** |
| **You’ll Learn Checklist** | สรุปวัตถุประสงค์การเรียนรู้และติ๊กอัตโนมัติตาม step | มุมขวาล่างทุกหน้าบทเรียน | แสดงรายการ checkpoint ที่ผูกกับ index ของ step เมื่อผู้เรียนเดินถึงจุดนั้น checkbox จะถูกติ๊กอัตโนมัติ | **ง่าย** |

---

## D. รูปแบบ Visualization (Visualization Catalog)

จากการตรวจสอบ DOM (`telemetry.json`, `lesson-telemetry.json`, `lesson2-telemetry.json`), screenshots 3 หน้า และ SVG Stage Engine ใน bundle พบว่าเว็บนี้ใช้ **Unified Isometric SVG Visualization Engine** เพียงตัวเดียวแต่ประกอบร่างจาก primitive 9 ชนิด (`block`, `crowd`, `ghost`, `device`, `db`, `zone`, `queue`, `panel`, `ring`) เพื่อสร้างรูปแบบการสื่อสารที่หลากหลาย:

| ชื่อ | แนวคิดที่สื่อ | วิธี Render | ข้อมูลที่ขับเคลื่อน | รูปแบบ Interaction | Animation และ Timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **หมวด 1: Network & Request Flow Isometric Diagram** | | | | | | | |
| **Single-User Request Lifecycle** *(How a Request Travels)* | การเดินทางของ HTTP request ตั้งแต่ผู้ใช้พิมพ์ URL บนแล็ปท็อป ไป DNS, Server, Database จนได้หน้าเว็บกลับ | SVG (`stage-svg`, `179` nodes) บนพื้นหลัง isometric grid แบบ radial mask | นิยาม `entities` (`device`, `block`, `db`), `links` (waypoint paths) และ `flows` ประจำแต่ละ step | Step-by-step navigation (`Next`/`Back`/Timeline), Pan/Zoom/Fit, Pause/Replay, Fullscreen | วิ่งแบบ continuous `requestAnimationFrame` loop; แพ็กเก็ตเคลื่อนตามความยาว polyline ของ `links` พร้อม fade/burst effect และ camera viewBox blend เมื่อเปลี่ยน step | ไม่มี slider ปรับค่าตัวเลข; ผู้เรียนควบคุมจังหวะ (Pause/Replay) และเลือก step/zoom เอง | แยก layer SVG (`floor`, `links`, `packets`, `ents`, `over`, `hud`) เพื่อให้แพ็กเก็ตวิ่งใต้/เหนือขอบโหนดได้ถูกต้องตามลำดับการซ้อนทับ |
| **Load-Balanced Multi-Server Topology** *(Load Balancing)* | การกระจายทราฟฟิกจากกลุ่มผู้ใช้ (`crowd`) ผ่าน Load Balancer ไปยัง Server A/B/C ตามอัลกอริทึม (Round Robin, Least Conns) และ Health Check/Failover | SVG (`stage-svg`, `339` nodes) ใช้ entity `crowd`, `block` ซ้อนระดับ, `badge` แสดง `%` โหลด, และเส้นลูกศรเชื่อมแบบ 2D projected isometric | สถานะของแต่ละ server (healthy/load %), อัตราการส่งแพ็กเก็ตแต่ละประเภท (`request`, `heavy request`, `health check`, `failed request`) และป้ายกำกับกลยุทธ์ (`round robin`) | เลือก step ดูการเปลี่ยนกฎการ routing (`1`–`12`), Pause เพื่อสังเกตแพ็กเก็ตทีละลูก, Replay, Pan/Zoom | ชะลอความเร็วแพ็กเก็ตใน step สอน round robin เพื่อให้ตามทันตา; แสดง progress meter ที่หัวแต่ละ server แบบ real-time | ปรับจังหวะการเล่น (Pause/Replay) และมุมมอง (Pan/Zoom/Fit); โหมดปรับพารามิเตอร์อิสระยังไม่เปิด (`Design Lab` coming soon) | ใช้ฟังก์ชัน projection isometric `(x, y, z) -> (sx, sy)` กลางชุดเดียว พร้อม solver จัดตำแหน่ง badge/label ไม่ให้ทับเส้นทางวิ่ง |
| **หมวด 2: Distributed Data Structure & Ring Diagram** | | | | | | | |
| **Consistent Hashing Ring** *(Consistent Hashing)* | การ map เซิร์ฟเวอร์และ key ลงบน hash ring (`0 -> 2³²`), การหาเจ้าของ key ตามเข็มนาฬิกา และการย้ายข้อมูลเฉพาะช่วงเมื่อเพิ่ม/ลดโหนด | SVG (`stage-svg`, `199` nodes) ใช้ entity `ring` ที่ฉายวงกลม 2D ลงบนระนาบ isometric (วงรี) พร้อม colored arc segments, key dots และ `block` เซิร์ฟเวอร์ A/B/C/D | มุมองศาของโหนดบนวงแหวน, ช่วง arc ที่แต่ละโหนดครอบครอง, รายการ key dots และทิศทาง lookup/data-migration (`moving data / copies`) | Step-through (`1`–`10`) เพื่อเห็นผลลัพธ์ทีละขั้นจาก `hash % N` ไปยัง Virtual Nodes; Pan/Zoom/Pause/Replay | จุด lookup วิ่งตามแนวโค้งวงรีตามเข็มนาฬิกาจากตำแหน่ง key ไปยังเซิร์ฟเวอร์เป้าหมายอย่างต่อเนื่อง | ควบคุม step, Pause/Replay, Zoom/Pan | สร้าง helper แปลงมุมองศา `θ` บนวงรี isometric เพื่อคำนวณทั้งตำแหน่งหมุดเซิร์ฟเวอร์, `<path d="A...">` ของช่วงสี และจุด key ให้ตรงกันแม่นยำ |
| **หมวด 3: System State & HUD Metrics Overlay** | | | | | | | |
| **Floating HUD Panel & Live KPI Strip** | ผลกระทบเชิงปริมาณของสถาปัตยกรรม (เช่น P95 Latency, RPS, Errors, Biggest Share) และ callout context บนแผนภาพ | DOM (`#hud` KPI cards) ร่วมกับ SVG `panel` entity ใน `layer-hud` | Object `metrics` และ `panel` ที่ผูกกับแต่ละ step | อ่านค่าเปลี่ยนตาม step; ระบบ layout solver ย้ายมุม HUD panel ภายใน SVG อัตโนมัติเมื่อแผนภาพขยาย | CSS keyframe `value-in` และ `chip-flash` เมื่อค่าหรือสถานะเปลี่ยนระหว่าง step | ปรับไม่ได้โดยตรง (ขับเคลื่อนตาม scenario ของ step) | ทำ collision check (`cardClear`) ระหว่าง bounding box ของแผนภาพกับ HUD panel 4 มุม เพื่อไม่ให้การ์ดลอยบังโหนดสำคัญ |
| **หมวด 4: Infrastructure Primitives Library** *(สังเกตจาก Registry ใน Bundle)* | | | | | | | |
| **Isometric Component Primitives (`9` Types)** | แทนองค์ประกอบระบบต่างๆ ใน 40 บทเรียน เช่น Database, Message Queue, Client Device, Network Zone, Ghost/Removed Node | SVG procedural shapes (`block`, `crowd`, `ghost`, `device`, `db`, `zone`, `queue`, `panel`, `ring`) | พิกัด 3D grid `(x, y, z)`, ขนาด, สี theme token, label และสถานะ active/error/ghost | เป็นหน่วยประกอบฉากของทุกบทเรียน; ผู้เรียน zoom/pan เข้าไปดูรายละเอียดได้ | รองรับสถานะกระพริบ/ไฮไลต์ (`fx-burst`, `fx-pop`, `pulse`) และเส้นประสำหรับโหนดที่หายไป (`ghost`) | ไม่มี | ออกแบบ primitive renderer ให้เป็น pure function ที่รับ config JSON แล้วคืน SVG `<g>` + bounding polygon เพื่อใช้คำนวณการเชื่อมเส้นและหลบป้ายกำกับ |

---

## E. ทรัพยากรที่ต้องเตรียม (Resource Requirements)

### 1. Assets, Fonts, Icons และ Audio
- **Fonts:** `[Observed]` ใช้ `JetBrains Mono` (Variable WOFF2 subset latin, ขนาด ~40 KB) เพียงฟอนต์เดียวตลอดทั้งแอป (รวม fallback stack `ui-monospace, SFMono-Regular, Menlo, monospace`)
- **Icons:** `[Observed]` ไม่มีไอคอนจาก CDN ภายนอก; ใช้ inline SVG path arrays สไตล์ Lucide (`1.5px–2px` stroke) ที่ compile อยู่ใน JS bundle
- **Images & Textures:** `[Observed]` ไม่มีรูปภาพ raster ในตัวบทเรียน (มีเพียง `icon-192.png` ขนาด ~4.7 KB สำหรับ manifest และ `og.jpg` สำหรับ Open Graph); พื้นผิวกระดาษสร้างด้วย inline SVG `feTurbulence` data URI (`0` network bytes)
- **Audio / TTS:** `[Observed]` ไม่มีไฟล์เสียง `.mp3`/`.wav` และไม่สร้าง `AudioContext` (`audioConstructed: false`); มีโค้ดรองรับ Web Speech API (`speechSynthesis`) ใน bundle แต่ปิดใช้งานอยู่ (`readAloud: !1`)
- **3D Models & WASM:** `[Observed]` ไม่ใช้ (`canvases: []`, ไม่มี `.glb`/`.gltf`, ไม่มี `.wasm`)

### 2. Datasets, Localization และ Licensing
- **Lesson & Diagram Data:** `[Observed]` ข้อมูลโครงสร้างทั้ง 40 บทเรียนและชุดแปล 22 ภาษาเก็บเป็น static ES module chunks บนโฮสต์เดียวกัน (`lessons-{lang}-*.js`) ไม่มีการเรียก external REST/GraphQL API
- **License / Attribution:** `[Observed]` เว็บระบุชื่อผู้สร้าง (`Dilum Sanjaya`, `@DilumSanjaya`) บนหน้าเว็บและ meta tag แต่ไม่พบไฟล์หรือข้อความระบุ open-source license สำหรับเนื้อหา/โค้ด `[Unknown]` (ไม่ได้ตรวจสอบ repo ต้นทางบน GitHub หรือ footer อื่นนอกเหนือจากที่ปรากฏใน bundle/DOM)

### 3. วิธีสร้างทดแทนเมื่อไม่มีของจริง (Fallback / Replacement Strategy)
- `[Inferred]` **Isometric Graphics & Diagrams:** เนื่องจากต้นฉบับวาดด้วย procedural SVG ทั้งหมด จึงไม่ต้องพึ่งไฟล์ `.svg` หรือ `.glb` จากผู้สร้างเดิม สามารถเขียน **Isometric SVG Projection Helper** (แปลงพิกัด 3D `(x, y, z)` เป็น 2D) ร่วมกับ component พื้นฐาน 6–9 แบบ (กล่องเซิร์ฟเวอร์, ทรงกระบอก DB, คิวแนวนอน, วงแหวน, กลุ่มผู้ใช้, โซนพื้น) ก็ได้ภาพสไตล์เดียวกัน 100%
- `[Inferred]` **Font & Texture:** ใช้ `JetBrains Mono` จาก Google Fonts หรือ `@fontsource-variable/jetbrains-mono` (OFL-1.1) และสร้างพื้นผิวกระดาษด้วย SVG `<feTurbulence>` filter หรือ CSS radial/linear gradient ได้ทันที
- `[Inferred]` **Icons:** ใช้ `lucide` หรือ `lucide-react` ทดแทนชุดไอคอน inline SVG ได้ตรงรุ่น
- `[Inferred]` **เนื้อหาบทเรียน & โจทย์จำลอง:** เขียน scene schema ของตนเองเป็น JSON/TS (ระบุ `entities`, `links`, `flows`, `metrics`, `steps`) เพื่อขับเคลื่อน diagram engine โดยไม่ต้องคัดลอกเนื้อหาต้นฉบับ

### 4. API / Env Keys, Browser Requirements และ Performance
- **API Keys / Env Vars:** `[Observed]` ไม่ต้องการ backend API key, auth token หรือ environment variable ใดๆ ในฝั่ง client (ทำงานเป็น pure static SPA 100%)
- **Browser Requirements:** `[Observed]` ทำงานได้บนเบราว์เซอร์มาตรฐานที่รองรับ ES Modules, SVG 1.1+, `ResizeObserver`, `requestAnimationFrame`, `localStorage`, และ CSS `light-dark()` (ซึ่งทำงานได้บน Chrome 123+, Safari 17.5+, Firefox 120+; ไม่ต้องใช้ WebGL2, SharedArrayBuffer หรือ COOP/COEP)
- **ขนาด Bundle และ Performance:**
  - `[Observed]` **Initial Load ต่ำมาก:** JS หลัก `~240.8 KB` transferred (`~792.2 KB` uncompressed), CSS `~13.3 KB` transferred (`~51.3 KB` uncompressed), Font `~40.7 KB` transferred รวมทั้งหมดในหน้าแรกมีเพียง **7 network requests** และโหลดจบในระดับ ~100–250 ms (`perfResources` ใน `telemetry.json`)
  - `[Observed]` ไฟล์ข้อมูลภาษาเพิ่มเติมโหลดแบบ on-demand เฉพาะเมื่อสลับภาษา ทำให้ initial payload เบาแม้จะมีถึง 40 บทเรียนและ 22 ภาษา

---

## F. ข้อมูลสำหรับสร้างซ้ำ (Blueprint สำหรับการ Replicate)

### 1. โครงสร้างโปรเจกต์ขั้นต่ำที่แนะนำ
```text
src/
├── main.ts                  # Entry point, hash router (#/:lesson/:step), keyboard shortcuts
├── state/
│   └── store.ts             # localStorage wrapper (progress, recent, theme, lang)
├── engine/
│   ├── iso.ts               # 3D-to-2D isometric projection, polygon bounds, intersection helpers
│   ├── primitives.ts        # SVG renderers (block, db, device, crowd, queue, zone, ring, panel)
│   ├── layoutSolver.ts      # Auto-fit viewBox, link label placement & HUD collision avoidance
│   └── stage.ts             # Stage controller, 6-layer SVG, rAF packet loop, pan/zoom/pinch gestures
├── data/
│   ├── curriculum.ts        # 9 modules metadata + 40 lesson registry
│   └── lessons/*.ts         # Declarative step-by-step scenes (entities, links, flows, metrics, diff)
├── i18n/
│   └── locales/*.ts         # Lazy-loaded UI & lesson translation dictionaries
├── ui/
│   ├── topbar.ts            # Nav tabs, Command Palette (⌘K), Lang dropdown, Theme toggle
│   ├── sidebar.ts           # Collapsible module tree + PROGRESS bar
│   ├── stageHeader.ts       # Metadata pills, KPI metric strip, Replay/Pause/Fit/Fullscreen
│   └── narrativePanel.ts    # Step card, callouts, "What changed" diff, Back/Next, You'll Learn
└── styles/
    ├── tokens.css           # Paper palette, brutalist shadows (--pop-shadow), light-dark() variables
    └── layout.css           # 3-column desktop grid, mobile drawer, keyframes & reduced-motion
```
`[Inferred]` โครงสร้างนี้สังเคราะห์จากสถาปัตยกรรม Vanilla + Vite + Modular SVG Engine ที่ตรวจพบใน bundle เพื่อให้แยก Engine, Data และ UI ออกจากกันได้อย่างสะอาด (หรือจะ wrap ด้วย React/Svelte ก็ได้หากต้องการดูแล DOM UI ส่วนรอบนอกได้ง่ายขึ้น)

### 2. ลำดับการสร้างที่แนะนำ
1. **Design Tokens & 3-Column Responsive Shell:** ตั้งค่า CSS variables สไตล์กระดาษ/brutalist borders, ฟอนต์ `JetBrains Mono`, และ layout 3 คอลัมน์ที่ยุบ sidebar เป็น drawer บนจอแคบ
2. **Isometric Math & 9 SVG Primitives:** สร้างตัวแปลงพิกัด `(x, y, z)` และตัววาด entity พื้นฐาน (`block`, `db`, `device`, `zone`, `ring`, ฯลฯ) พร้อม bounding box ของแต่ละชิ้น
3. **6-Layer Stage & `requestAnimationFrame` Packet Loop:** สร้าง layer แยก (`floor`, `links`, `packets`, `ents`, `over`, `hud`) และระบบวิ่งแพ็กเก็ตตามสัดส่วนความยาว polyline `0..1`
4. **Auto-Layout & Collision Avoidance:** ทำระบบคำนวณขอบเขตฉาก (`fit`), การวางป้ายบนเส้นเชื่อมไม่ให้ทับกล่อง, และการ blend camera `viewBox` ระหว่าง step
5. **Lesson Schema & Narrative Sync:** ออกแบบ schema 1 บทเรียนที่มี `steps[]`, `metrics`, `callout`, `changes` และเชื่อมกับ hash router + `localStorage` progress
6. **Polish Features:** เพิ่ม `⌘K` search, Pan/Zoom gestures (mouse wheel + touch pinch), Dark mode, Keyboard shortcuts (`←`/`→`/`R`/`Space`) และ Lazy i18n

### 3. ความเสี่ยง / จุดที่ซับซ้อนที่สุด
- `[Inferred]` **Smart Label Placement & Auto-Fit Solver:** จุดที่ยากที่สุดของเว็บนี้ไม่ใช่การวาดกล่อง isometric แต่คือ **การไม่ให้ label บนเส้นลูกศรและ floating panel บังโหนดหรือเส้นเชื่อม** ในหลายขนาดหน้าจอ ซึ่งต้นฉบับเขียน collision solver (`layoutOf`, `planFor`, `cardClear`) ขึ้นมาคำนวณมุมวางและซูมอัตโนมัติ
- `[Inferred]` **Scene State Diffing & Camera Blending ระหว่าง Step:** การเปลี่ยนจาก step หนึ่งไปอีก step หนึ่งต้องรักษา identity ของ entity เดิมให้คงอยู่ (เช่น เพิ่มโหนดใหม่เข้ามาหรือเปลี่ยนสถานะโหนดเดิมเป็น `error`/`ghost`) พร้อมเลื่อน `viewBox` อย่างนุ่มนวลโดยไม่กระตุก
- `[Observed]` **ปริมาณเนื้อหาและฉาก (Content Scale):** การออกแบบสคริปต์ 40 บทเรียน เฉลี่ยบทละ ~10–12 steps (รวมกว่า ~400+ states ของแผนภาพ) ต้องใช้เวลาในการออกแบบลำดับการเล่าเรื่องและตรวจสอบพิกัดไม่ให้ทับซ้อนกันสูงมาก

### 4. ระดับความยากรวม
- **โดยรวม: กลาง–สูง (Medium-High)** `[Inferred]`
  - ส่วน UI Shell, Sidebar, Narrative Panel และ Progress Persistence ทำซ้ำได้ **ง่าย**
  - ส่วน Custom Isometric SVG Engine, Packet Flow Animator และ Collision-Aware Auto-Layout Solver อยู่ในระดับ **ยาก**

---

## G. ภาคผนวก

### 1. URLs ที่เปิดดูและตรวจสอบ
1. หน้าแรก (บทเรียนเริ่มต้น `#/request-lifecycle/1`): `https://designed-to-scale.vercel.app/` `[Observed]`
2. หน้าบทเรียนตัวอย่างที่ 1: `https://designed-to-scale.vercel.app/#/load-balancing/3` `[Observed]`
3. หน้าบทเรียนตัวอย่างที่ 2: `https://designed-to-scale.vercel.app/#/consistent-hashing/3` `[Observed]`

### 2. หลักฐาน Screenshots และ Telemetry ใน `interactive-learning-skills/analysis/evidence/designed-to-scale/`
- `desktop-home.png` และ `mobile-home.png` (หน้าแรก Desktop & Mobile) `[Observed]`
- `telemetry.json` และ `network-resources.json` `[Observed]`
- `lesson-desktop-home.png`, `lesson-telemetry.json`, `lesson-network-resources.json` (`#/load-balancing/3`) `[Observed]`
- `lesson2-desktop-home.png`, `lesson2-telemetry.json`, `lesson2-network-resources.json` (`#/consistent-hashing/3`) `[Observed]`

### 3. รายการ Network Resources สำคัญ (ต่อการโหลด 1 ครั้ง)
| Resource | Type | Transfer / Decoded Size | Cache-Control |
| :--- | :--- | :--- | :--- |
| `/` (`text/html`) | Document | `446 B` (encoded) | `public, max-age=0, must-revalidate` |
| `/assets/index-BjdPFbgR.js` | Script | `240.8 KB` / `792.2 KB` | `public, max-age=31536000, immutable` |
| `/assets/index-D3X9mk_0.css` | Stylesheet | `13.3 KB` / `51.3 KB` | `public, max-age=31536000, immutable` |
| `/assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2` | Font | `40.7 KB` / `40.4 KB` | `public, max-age=31536000, immutable` |
| `/site.webmanifest` | Manifest | `846 B` / `546 B` | `public, max-age=86400, stale-while-revalidate=604800` |
| `/icon-192.png` | Image/Other | `4.8 KB` / `4.5 KB` | `public, max-age=86400, stale-while-revalidate=604800` |
| `data:image/svg+xml,...` (feTurbulence paper grain) | Inline Image | `0 B` (data URI) | — |

### 4. ข้อจำกัดและ Unknowns
- `[Unknown]` **รายละเอียดของทุกบทเรียนที่เหลือ (37 บทเรียน):** เปิดดูจริง 3 บทเรียน (`How a Request Travels`, `Load Balancing`, `Consistent Hashing`) และตรวจ registry/primitive types ใน bundle หลัก แต่ไม่ได้โหลด chunk เนื้อหาทั้ง 40 บทเรียนมาเปิดดูทีละหน้า จึงอาจมีรูปแบบการวางผังหรือ micro-interaction เฉพาะตัวในบางบทเรียนที่ไม่ได้เห็นด้วยตา
- `[Unknown]` **สถานะและรูปแบบของ `Practice`, `Design Lab`, `Cheatsheets` ในอนาคต:** ปัจจุบันเมนูทั้ง 3 แสดง toast `"coming soon"` เท่านั้น ยังไม่มี UI หรือ logic ภายใน bundle ให้ตรวจสอบ
- `[Unknown]` **License ของซอร์สโค้ดและเนื้อหา:** ไม่พบประกาศ license บนหน้าเว็บหรือใน bundle หลัก
