# รายงานวิเคราะห์เชิงลึก: Protocol Explorer (`protocol-explorer`)

- **URL เป้าหมาย**: `https://protocol-explorer-alpha.vercel.app/` `[Observed]`
- **ชื่อเรื่อง**: `Protocol Explorer · Learn how the internet works` `[Observed]`
- **ผู้พัฒนา/เครดิตบนหน้าเว็บ**: Dilum Sanjaya (`@DilumSanjaya`) `[Observed]`
- **วันที่เก็บหลักฐาน**: 2026-12-04 `[Observed]`

---

## A. ภาพรวมและแนวทางการสอน

### 1. แนวคิดหลักและขอบเขตเนื้อหา
- `[Observed]` เป็นเว็บเรียนรู้การทำงานของ Internet protocols แบบ interactive ทีละ packet (packet-by-packet) ครอบคลุม **39 โปรโตคอล** แบ่งเป็น 3 หมวดหลัก:
  - `CORE` (11 โปรโตคอล เช่น TCP, UDP, IP, BGP, IPv6, DNS, DNS over HTTPS, DNSSEC, DHCP, ICMP, IGMP, NTP, Ethernet ฯลฯ)
  - `APPLICATION` (19 โปรโตคอล เช่น HTTP, HTTPS, WebSocket, WebRTC, SIP, RTSP, RTMP, QUIC, SMTP, POP3, IMAP, FTP, SMB ฯลฯ)
  - `SECURITY` (9 โปรโตคอล เช่น TLS/SSL, SSH, Wi-Fi WPA2, WPA3, RADIUS, WireGuard, IPsec ฯลฯ)
- `[Observed]` ยึดคอนเซ็ปต์ **"Blueprint / Network Lab Workbench"** โทนสีน้ำเงินหมึกบนพื้นกระดาษขาว (`#0032a0` บน `#fdfdfe`) พร้อมโหมดมืด (`#0b1020`) ใช้ฟอนต์ Monospace (`Noto Sans Mono`) ทั้งหน้าเพื่อสื่อถึงข้อมูลทางเทคนิค โครงสร้าง packet และ hex dump

### 2. รูปแบบการสอน (Pedagogical Pattern)
- `[Observed]` **Dual-View Synchronized Simulation**: ผู้เรียนดูได้ทั้งภาพรวมเชิงพื้นที่ (**Network View** แบบ Isometric SVG topology) และลำดับเวลา (**Sequence View** แบบ time-sloped sequence diagram) โดยผูกสถานะตรงกันกับ **Packet Flow Table** ด้านล่างและ **Step Details** ด้านขวา
- `[Observed]` **Progressive Step-by-Step Disclosure**: เมื่อเลือกโปรโตคอลหนึ่งๆ หน้าขวาจะแสดง `PROTOCOL OVERVIEW` ก่อน (สรุป Layer, Port, Transport, Data Format, Common Methods, RFC) แล้วเมื่อกด `PLAY` หรือ `STEP` (หรือเลือก step ใน sidebar) หน้าขวาจะสลับเป็น `STEP DETAILS` (แสดง Step X of Y, คำอธิบายเชิงแนวคิด, key-value metadata เฉพาะขั้น) และค่อยๆ ปล่อย packet ลงในตาราง `PACKET FLOW` ทีละแถว (แทนการเท packet ทั้งหมดออกมาทีเดียว)
- `[Observed]` **Deep Byte-Level Inspection**: คลิกที่ packet แถวใดก็ได้ในตาราง `PACKET FLOW` เพื่อเปิด **Packet Inspector** ที่ถอดรหัส frame เป็นสัดส่วน byte ของแต่ละ header layer (เช่น Ethernet II 14B, IPv4 20B, TCP 32B) พร้อมคำอธิบายทุกฟิลด์ (มี badge `E.G.` แยกค่าตัวอย่างออกจากค่าคงที่ และสัญลักษณ์ `··` แทน byte ที่เข้ารหัส/สุ่ม/payload) คู่กับ Hex + ASCII dump แบบแยกสีตาม layer
- `[Observed]` **Self-Paced Progress Tracking**: มีจุดสถานะข้างชื่อโปรโตคอลใน sidebar (ยังไม่เริ่ม / สีเหลืองกำลังเรียน / สีเขียวเรียนจบ) บันทึกลง `localStorage` (`protocol-explorer:progress:v1`) พร้อมสรุปที่ตำแหน่ง OSI Layer ด้านบนสุดเพื่อเชื่อมโยงว่าโปรโตคอลที่กำลังเรียนอยู่ทำงานที่ชั้นใดของ OSI Model (Layer 1–7)

---

## B. Tech stack และสถาปัตยกรรม

### 1. Stack ที่ตรวจพบ
- `[Observed]` **Build Tool**: **Vite** (ตรวจพบ asset path `/assets/index-*.js`, `/assets/index-*.css` และฟังก์ชัน `__vite__mapDeps` สำหรับ dynamic chunk preloading)
- `[Observed]` **UI Framework**: **Zero-dependency Vanilla JS/TypeScript** (ไม่พบ React, Vue, Svelte, Solid, Tailwind, D3, GSAP หรือ Three.js ใน bundle; ใช้ DOM manipulation โดยตรงด้วย `document.querySelector`/`querySelectorAll`, HTML template strings, `document.createElementNS` สำหรับ SVG และ `ResizeObserver`)
- `[Observed]` **Routing**: เป็น **Single-View In-Memory SPA** โดยไม่ใช้ URL routing (`location.pathname`, `location.hash`, `location.search`, `history.pushState` ไม่ปรากฏใน bundle) เมื่อเปิดเว็บจะเริ่มที่บทเรียน `http` เสมอ (`document.fonts.ready.then(() => cc("http"))`)
- `[Observed]` **Animation & Transitions**:
  - `requestAnimationFrame` loop แบบกำหนดเองสำหรับคำนวณ progress `[0..1]` ตามความเร็ว (`0.5×`, `1×`, `1.5×`, `2×`) และสถานะ pause
  - **Web Animations API (`element.animate()`)** (พบ 20 จุดใน bundle) ร่วมกับ CSS `@keyframes` 12 ชุด
  - **View Transitions API (`document.startViewTransition`)** สำหรับเอฟเฟกต์วงกลมขยายตัว (circular `clip-path`) ตอนสลับ Light/Dark theme และ fade ตอนสลับภาษา
  - รองรับ `prefers-reduced-motion: reduce` ทั้งใน CSS (3 `@media` blocks) และ JS (`window.matchMedia`)
- `[Observed]` **Internationalization (i18n)**: มีปุ่มเลือก **22 ภาษา** (EN, ES, PT, FR, IT, DE, NL, PL, SQ, TR, ID, VI, EL, UA, RU, 简, 繁, JA, KO, HI, AR, HE) โดยภาษาหลักอยู่ใน main bundle และอีก 18 locale chunks (`assets/<lang>-*.js` + `assets/shared-*.js`) ถูก lazy-load เมื่อผู้ใช้เลือกภาษา `[Inferred จาก __vite__mapDeps และชุดปุ่ม menuitemradio]`
- `[Observed]` **State Persistence**: เก็บสถานะลง `localStorage` 5 คีย์ `[Observed]`:
  - `protocol-explorer:progress:v1` (step ที่ดูแล้วและสถานะจบของแต่ละโปรโตคอล)
  - `protocol-explorer:lang` (ภาษาที่เลือก)
  - `protocol-explorer:theme` (Light/Dark)
  - `protocol-explorer:view` (`network` / `sequence`)
  - `protocol-explorer:speed` (ความเร็วเล่นซ้ำ)
- `[Observed]` **Data Architecture**: ข้อมูลบทเรียนทั้ง 39 โปรโตคอล, step, packet definitions, byte schemas และ node topology ถูก **hardcode/bundle เป็น JS data structures** ภายใน main bundle โดยไม่มีการยิง API ภายนอก (`connect-src 'self'` ใน CSP และ network log มีแค่ 6 ไฟล์ตอนโหลดหน้าแรก)
- `[Observed]` **Responsive Strategy**: ใช้ JS วัดขนาด container/viewport แล้วสลับ attribute/class บน `<html>` (`data-layout="wide|medium|narrow"`, `.is-stacked`, `.is-single`, `.is-drawer-open`) ร่วมกับ `ResizeObserver` และ CSS `@media(min-width:1360px)` (บนจอมือถือ 390×844 แปลง layout 3 คอลัมน์เป็น single-column stacked พร้อม hamburger drawer สำหรับรายการโปรโตคอลและ bottom bar สำหรับปุ่มควบคุมการเล่น)

---

## C. รายการ UI element (Element Inventory)

| element | หน้าที่ | ตำแหน่ง/หน้าที่พบ | ทำงานอย่างไร (event/state) | ทำซ้ำได้ยากแค่ไหน (ง่าย/กลาง/ยาก) |
| :--- | :--- | :--- | :--- | :--- |
| **Brand Header & Logo Cube** | แสดงชื่อแอปและคำโปรย | Topbar ซ้ายสุด (ทุกหน้า) | SVG isometric cube + typography; ไม่มี navigation ภายนอก `[Observed]` | ง่าย |
| **OSI Layer Bar (`1`–`7`)** | แสดงชั้น OSI ของโปรโตคอลปัจจุบัน (เช่น Layer 7 สำหรับ HTTP, Layer 6 สำหรับ TLS) | Topbar กลาง-ซ้าย (Desktop ≥1360px หรือ wide layout) | JS เลื่อน `.osi-marker` ไปยัง chip `[data-layer]` พร้อมแสดงชื่อชั้น (เช่น `APPLICATION`, `PRESENTATION`) และ `ResizeObserver` คำนวณตำแหน่ง marker `[Observed]` | ง่าย |
| **Command Search Button (`Search protocols ⌘K`)** | เปิด modal ค้นหาโปรโตคอล | Topbar กลาง / ใต้ Topbar บนมือถือ | Click หรือกด `⌘K` / `Ctrl+K` / `/` เปิด `<dialog>` search เพื่อ filter รายชื่อ 39 โปรโตคอล `[Observed]` | ง่าย |
| **View Tools (`Protocol list`, `Diagram only`, `Fullscreen`, `Keyboard shortcuts`)** | คุมพื้นที่ทำงาน: ซ่อน/เปิด sidebar, ขยายแผนภาพเต็มพื้นที่, เข้า Fullscreen, เปิดคู่มือคีย์ลัด | Topbar ขวา-กลาง (Desktop); บนมือถือเหลือปุ่ม Drawer (ซ้ายสุด) | Click หรือกดคีย์ลัด `L` (list drawer), `D` (diagram only), `F` (fullscreen via `requestFullscreen`), `?` (shortcuts `<dialog>`); อัปเดต `aria-pressed` / `aria-expanded` `[Observed]` | ง่าย–กลาง |
| **Author Attribution Link** | เครดิตผู้ออกแบบลิงก์ไป X (`DilumSanjaya`) | Topbar ขวา | `<a href="https://x.com/DilumSanjaya">` `[Observed]` | ง่าย |
| **Language Dropdown (`EN` + 22 ภาษา)** | เปลี่ยนภาษา UI และเนื้อหาบทเรียน | Topbar ขวา | Click เปิด menu (`role="menuitemradio"`), dynamic import locale chunk, อัปเดต `localStorage` และ `startViewTransition` retexting `[Observed]` | กลาง (ถ้ามีหลายภาษา) / ง่าย (ถ้ามี 1–2 ภาษา) |
| **Theme Toggle (`Light` / `Dark`)** | สลับโหมดสว่าง/มืด | Topbar ขวาสุด | Click หรือกด `T`; เปลี่ยน `data-theme`, เก็บลง `localStorage`, ทำ circular reveal ด้วย `document.startViewTransition` `[Observed]` | ง่าย–กลาง |
| **Mobile Protocol Drawer (`☰` / Close `×`)** | เปิด-ปิดรายการโปรโตคอลบนจอแคบ | Topbar ซ้ายสุด (Mobile 390px) | Toggle `.is-drawer-open` และ `.is-locked` บน `<html>` `[Observed]` | ง่าย |
| **Category Filter Tabs (`ALL 39`, `CORE 11`, `APPLICATION 19`, `SECURITY 9`)** | กรองรายการโปรโตคอลตามหมวด | Sidebar ซ้ายด้านบน | `role="tab"`, อัปเดต `aria-selected`, กรองรายการโปรโตคอลและเลื่อน active tab indicator `[Observed]` | ง่าย |
| **Protocol Accordion List & Step Items** | เลือกโปรโตคอลและกระโดดข้ามไป step ต่างๆ | Sidebar ซ้าย | Click โปรโตคอลเพื่อสลับบทเรียนและกาง step list (1..N); Click step เพื่อ jump (`1`–`9` shortcut รองรับด้วย); แสดงจุดสี status จาก `progress:v1` `[Observed]` | กลาง |
| **Stage View Switch (`NETWORK` / `SEQUENCE`)** | สลับระหว่างแผนภาพเครือข่าย Isometric กับ Sequence Diagram | มุมซ้ายบนของ Stage กลาง | Click หรือกด `V`; สลับระหว่าง `svg.network` กับ `.seq-scroll > svg.seq-svg` พร้อม sliding pill indicator และบันทึกลง `localStorage` `[Observed]` | ง่าย |
| **Protocol Overview / Step Details Panel** | แสดงข้อมูลสรุปโปรโตคอล หรือคำอธิบายเจาะลึกของ Step ปัจจุบัน | คอลัมน์ขวา (Desktop) / ใต้ Stage (Mobile) | สลับโหมดอัตโนมัติระหว่าง `PROTOCOL OVERVIEW` (ก่อนเล่น/เมื่อกด `< OVERVIEW`) กับ `STEP DETAILS` (ระหว่างเดิน step); แสดง key-value metadata table `[Observed]` | ง่าย |
| **Playback Control Bar (`1×`, `<`, `PLAY`, `STEP`, `RESET`)** | ควบคุมการจำลอง flow packet | มุมขวาบนของแผง Packet Flow (Desktop) / Sticky bottom bar (Mobile) | `Speed` menu (`0.5×`, `1×`, `1.5×`, `2×`), Previous step (`<` / `[`), `PLAY/PAUSE` (`Space`), `STEP` (`S` / `→`), `RESET` (`Esc`) `[Observed]` | กลาง |
| **Packet Flow Table (`NO.`, `TIME`, `SOURCE`, `DESTINATION`, `PROTOCOL`, `INFO`, `SIZE`)** | แสดง log packet ที่ถูกส่งแล้วแบบ real-time | แผงล่างสุด (Desktop) | แถว packet มี `data-shown="0|1"`, auto-scroll ลงเมื่อมี packet ใหม่, แสดง badge สีแยกประเภท packet, คลิกแถวเพื่อเปิด Packet Inspector `[Observed]` | กลาง |
| **Packet Inspector Panel (Header + Layer Bar + Tree + Hex)** | ถอดรหัส packet ทีละ field และ byte | แทนที่พื้นที่ Stage กลางเมื่อคลิก packet row | ปุ่ม `<` / `>` (`[` / `]` หรือ arrow) เลื่อน packet, ปุ่ม `×` (`Esc`) ปิด; คลิก/hover ที่ layer/field เพื่อดูตำแหน่ง byte `[Inferred จากโครงสร้าง .ins-tree / .ins-hex]` | ยาก |
| **Search & Keyboard Shortcuts `<dialog>`** | ค้นหาด่วนและแสดงปุ่มลัดทั้งหมด | Modal overlay กลางจอ | ใช้ native HTML `<dialog>`, ปิดด้วย `Esc` `[Observed]` | ง่าย |

---

## D. รูปแบบ Visualization (Visualization Catalog)

| ชื่อ | แนวคิดที่สื่อ | วิธี render (SVG/canvas/WebGL/DOM) | ข้อมูลที่ขับเคลื่อน | รูปแบบ interaction | animation และ timing | พารามิเตอร์ที่ผู้เรียนปรับได้ | ข้อเสนอสำหรับการสร้างซ้ำ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Network Topology & Packet Flight (หมวด Spatial Topology Simulation)** | โครงสร้างเครือข่ายจริง (Client, Router, DNS Resolver, Root/TLD/Auth DNS, Proxy, Switch, Web/Mail/App/File Server, Cloud) และเส้นทางที่ packet วิ่งข้าม hop | **Master SVG เดียว** (`svg.network`, 929 DOM nodes, isometric vector art) ซ่อน/แสดง/เน้นเฉพาะ node และ edge ที่โปรโตคอลนั้นใช้ `[Observed]` | Node dictionary (`ye`), custom node labels ต่อโปรโตคอล, รายการ edge และลำดับ `packets` (`from`, `to`, `lost`, protocol color) `[Observed]` | Play/Pause, Step, Prev/Next Step, Reset; คลิก packet/step เพื่อ sync highlight; Zoom/pan focus ไปที่ node ที่กำลังทำงาน (เห็นได้ชัดใน `lesson-desktop-home.png` ที่ Client ถูก zoom focus) `[Observed]` | ใช้ `requestAnimationFrame` คำนวณ progress `[0..1]` คูณ speed multiplier (`0.5×–2×`) + Web Animations API (`element.animate()`); ถ้า `prefers-reduced-motion` จะข้าม interpolation ไปยังสถานะปลายทาง `[Observed]` | เลือกโปรโตคอล (39 แบบ), ความเร็ว (`0.5×`, `1×`, `1.5×`, `2×`), Step index, Diagram-only mode `[Observed]` | ใช้ SVG isometric library/template เดียวที่นิยามพิกัด `(x, y)` ของทุก node ล่วงหน้า แล้วให้แต่ละบทเรียนส่ง `activeNodes[]` + `steps[{packets[]}]` เข้าไป render แทนการวาด SVG แยก 39 ไฟล์ |
| **2. Time-Sloped Sequence Diagram (หมวด Temporal Message Sequence)** | ลำดับเวลาการรับ-ส่งข้อความระหว่าง actor (เช่น Client ↔ Server) พร้อม propagation delay (เส้นเอียงลง) และ state milestone | **Dynamic SVG** (`svg.seq-svg`, lifelines แบบเส้นประ, diagonal arrows, lock icons สำหรับ encrypted message, pill badges บน lifeline เช่น `SHARED SECRET COMPUTED`) `[Observed]` | รายการ participants ของโปรโตคอล + `steps` + `packets` (time, src, dst, label, encrypted flag, state annotations) `[Observed]` | สลับมุมมองจาก `NETWORK` → `SEQUENCE` (`V`), scroll ดูตามแนวตั้ง, คลิกแถว packet เพื่อ sync กับ Packet Flow Table และเปิด Inspector `[Observed]` | ค่อยๆ เผยเส้น arrow และ milestone badge ตาม step/packet ปัจจุบัน; auto-scroll ให้ packet ล่าสุดอยู่ในสายตา `[Inferred จาก seq-scroll และ lesson-sequence.png]` | ความเร็ว (`0.5×–2×`), การเดินทีละ step/packet, การเลือกโปรโตคอล `[Observed]` | สร้าง pure SVG generator จาก `participants[]` (คำนวณ X-column เท่ากัน) และ `events[]` (คำนวณ Y ตาม timestamp/index) จะดูแลง่ายและ sharp ทุกความละเอียด |
| **3. Byte-Level Packet Inspector & Layer Breakdown (หมวด Protocol Frame Dissector)** | โครงสร้าง encapsulation ของ frame/packet จริง (เช่น Ethernet II → IPv4 → TCP → TLS) และการจับคู่ความหมายแต่ละ field กับ byte จริงบนสาย | **DOM + CSS Grid/Flex** (`.ins-bar` stacked proportional bar, `.ins-tree` รายการ field แยกสีตาม layer, `.ins-hex` hex + ASCII table) `[Observed]` | Packet frame schema (`layers[]`, `fields[]` พร้อมค่า, badge `E.G.`, คำอธิบาย และ `bytes` array / opaque `··` markers) `[Observed]` | คลิก packet จากตารางหรือ sequence diagram เพื่อเปิด, กด `<` / `>` เพื่อสลับดู packet ก่อนหน้า/ถัดไป, กด `×` หรือ `Esc` เพื่อปิด `[Observed]` | Modal/panel transition, scroll reset เมื่อเปลี่ยน frame `[Observed]` | เลือกว่าจะ inspect packet ใดใน session `[Observed]` | ออกแบบ schema ให้แต่ละ layer เก็บ `(byteOffset, byteLength, colorToken, fields[])` เพื่อให้ highlight ระหว่าง `.ins-tree` กับ `.ins-hex` ตรงกันแบบ 1:1 |
| **4. Packet Flow Log & OSI Layer Indicator (หมวด Telemetry Table & Contextual Indicator)** | Log แบบ Wireshark-lite ที่แสดงผลเฉพาะ packet ที่ส่งออกไปแล้ว พร้อมบอกชั้น OSI ของโปรโตคอล | **DOM Table + Sliding CSS Indicator** (`.osi-marker` เลื่อนบน chip `1`–`7`) `[Observed]` | รายการ packets ของโปรโตคอล (`time`, `src`, `dst`, `proto`, `info`, `size`) + `layer` number `[Observed]` | คลิก row เพื่อเปิด Packet Inspector; Hover/Inspect เพื่อดูสถานะ `[Observed]` | Smooth scroll เมื่อมี row ใหม่; CSS transition บน `.osi-marker` `[Observed]` | Filter ด้วยการเลือก step หรือเปลี่ยนโปรโตคอล `[Observed]` | ใช้ data-driven table row state (`hidden` / `shown` / `inspected`) แทนการ re-render ทั้งตารางเพื่อความลื่น |

---

## E. ทรัพยากรที่ต้องเตรียม (Resource Requirements)

### 1. Assets, Fonts, Icons และ Media
- `[Observed]` **Fonts**: ใช้ `Noto Sans Mono` (Variable WOFF2 น้ำหนัก `400–800`, ขนาด `~119 KB`) เพียงฟอนต์เดียวสำหรับทั้ง UI, Heading และ Hex Dump
- `[Observed]` **Icons & Illustrations**: ไม่มีไฟล์ `.png`/`.svg` แยกโหลดภายนอกสำหรับไดอะแกรม (ยกเว้น `/icon-192.png` ขนาด `~4 KB` สำหรับ PWA/favicon และ `/og.png` สำหรับ social meta); ไอคอน UI และอุปกรณ์เครือข่าย isometric ทั้งหมดฝังเป็น **inline SVG** ใน JS bundle
- `[Observed]` **Audio / Video / 3D Models / WASM**: **ไม่มี** (`audioConstructed: false`, ไม่พบ `.glb`/`.gltf`/`.wasm` หรือ WebGL context)
- `[Observed]` **Datasets / Content**: ข้อมูลโปรโตคอล 39 ชุด + byte schemas + คำแปล 22 ภาษา (main bundle `~506 KB` decoded สำหรับ JS และ `~72 KB` สำหรับ CSS; locale chunks แยกโหลดเฉพาะเมื่อเปลี่ยนภาษา)

### 2. License, Attribution และวิธีสร้างทดแทนเมื่อไม่มีของจริง
- `[Observed]` เนื้อหาบทเรียน ข้อความอธิบาย และชุดภาพ isometric SVG บนเว็บต้นฉบับเป็นผลงานลิขสิทธิ์ของ Dilum Sanjaya (ไม่พบ open-source license header ใน response/manifest)
- **วิธีสร้างทดแทนเมื่อไม่มี asset ต้นฉบับ**:
  - **Font**: ใช้ Google Fonts / Fontsource `Noto Sans Mono` หรือ `JetBrains Mono` / `IBM Plex Mono` (OFL-1.1) แทนไฟล์ `.woff2` เดิมได้ทันที
  - **Isometric Node Icons**: วาดใหม่ด้วย SVG isometric grid 30° (`rotate(30deg) skewX(-30deg)` หรือแปลงพิกัด `(x-y)*cos30, (x+y)*sin30`) สำหรับ ~22 อุปกรณ์ (Laptop, Router, Server, Switch, Cloud, Camera, TV Box) หรือใช้ชุดไอคอนเวกเตอร์ open-source (เช่น Lucide / Tabler) จัดวางบน isometric tile
  - **Packet & Byte Schemas**: อ้างอิงข้อกำหนดมาตรฐานเปิดจาก **IETF RFCs** (เช่น RFC 9110 สำหรับ HTTP, RFC 8446 สำหรับ TLS 1.3, RFC 9293 สำหรับ TCP) และสร้างตัวอย่าง capture payload จาก `tcpdump` / Wireshark โดยใช้ reserved documentation IPs (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` ตาม RFC 5737) และ private IPs (`192.168.1.x`)

### 3. API, Environment Keys และ Browser Requirements
- `[Observed]` **API / Env Keys**: **ไม่ต้องใช้** เป็น static site 100% ทำงานฝั่ง client ทั้งหมด (`connect-src 'self'`)
- `[Observed]` **Browser Requirements**:
  - ไม่ต้องใช้ WebGL2, WebAudio หรือ `COOP/COEP` สำหรับ SharedArrayBuffer (แม้ server จะส่ง `cross-origin-opener-policy: same-origin` แต่ไม่มี `cross-origin-embedder-policy` และไม่ได้ใช้ Worker/WASM) `[Observed]`
  - ใช้ Modern DOM APIs มาตรฐาน: SVG2, CSS Custom Properties, `ResizeObserver`, `localStorage`, `<dialog>`, Web Animations API (`element.animate`) และ `requestFullscreen`
  - **View Transitions API (`document.startViewTransition`)**: ใช้แบบ progressive enhancement (มี fallback ทันทีสำหรับเบราว์เซอร์ที่ไม่รองรับหรือผู้ใช้ที่เปิด `prefers-reduced-motion`) `[Observed]`

### 4. ขนาด Bundle และ Performance
- `[Observed]` **Initial Load Weight (หน้าแรก)**:
  - HTML + JS + CSS + Font + Manifest + Icon รวมโหลดจริง (transfer size) ประมาณ **313 KB** (`172 KB` JS + `16.8 KB` CSS + `119 KB` WOFF2 + `4 KB` PNG + `<1 KB` HTML/manifest)
  - Decoded size รวมประมาณ **701 KB** (`506 KB` JS + `72 KB` CSS + `119 KB` Font)
  - Network requests ตอนเปิดหน้าแรกเพียง **6 requests**, แต่ละ request ใช้เวลา ~43–140 ms `[Observed]`
  - **ประเมิน Performance**: เบาและเร็วมาก ไม่พึ่ง runtime framework หรือ canvas loop ตลอดเวลา (ทำงานใน `requestAnimationFrame` เฉพาะตอนเล่น animation) `[Inferred จาก network-resources.json และโครงสร้าง rAF loop]`

---

## F. ข้อมูลสำหรับสร้างซ้ำ

### 1. โครงสร้างโปรเจกต์ขั้นต่ำที่แนะนำ
```text
protocol-explorer-clone/
├── index.html                  # CSP meta, color-scheme, root mount
├── public/
│   └── fonts/                  # Self-hosted Noto Sans Mono woff2
├── src/
│   ├── main.ts                 # Bootstrap, state store, keyboard shortcuts, theme/layout manager
│   ├── styles/
│   │   ├── tokens.css          # Blueprint palette (light/dark CSS variables)
│   │   └── layout.css          # 3-column workbench, stacked mobile mode, animations
│   ├── data/
│   │   ├── topology.ts         # พิกัดกลางและนิยาม node/edge ทั้งหมดบน isometric canvas
│   │   ├── protocols/          # 1 ไฟล์ต่อโปรโตคอล (overview, steps[], packets[], byteFrames[])
│   │   └── i18n/               # Dictionary ภาษา (lazy-loaded chunks)
│   ├── engine/
│   │   ├── player.ts           # State machine (idle/playing/paused/done), step/packet index, rAF timer
│   │   └── progress.ts         # localStorage persistence (progress, theme, view, speed, lang)
│   └── views/
│       ├── topbar.ts           # OSI bar, search modal trigger, view tools, theme/lang toggles
│       ├── sidebar.ts          # Category tabs, protocol accordion, step indicator
│       ├── network-svg.ts      # Master isometric SVG renderer + packet flight animator
│       ├── sequence-svg.ts     # Dynamic time-sloped sequence diagram SVG generator
│       ├── packet-table.ts     # Wireshark-style packet log table + playback controls
│       ├── packet-inspector.ts # Layer proportion bar + decoded field tree + hex/ASCII dump
│       └── dialogs.ts          # Search (⌘K) & Keyboard shortcuts (?) <dialog>
```

### 2. ลำดับการสร้างที่แนะนำ
1. **Data Schema & Playback State Machine ก่อน**: นิยาม TypeScript schema ของ `ProtocolLesson` (overview, steps, packets, hex frames) และสร้าง `player.ts` ที่คุม `(protocolId, activeStep, shownPacketCount, isPlaying, speed)` พร้อม event emitter ก่อนวาด UI
2. **Workbench Shell + Theme/Responsive**: วาง 3-column layout (Sidebar / Center Stage + Bottom Packet Flow / Right Details), ระบบ Light/Dark token และ `ResizeObserver` สำหรับสลับ `.is-stacked` บนมือถือ
3. **Packet Flow Table + Step Details**: เชื่อมกับ `player.ts` เพื่อพิสูจน์ว่า `PLAY`, `STEP`, `RESET`, `Speed` และ `localStorage` progress ทำงานถูกต้องก่อนทำกราฟิกซับซ้อน
4. **Sequence Diagram SVG**: สร้าง `sequence-svg.ts` จากข้อมูล `packets[]` (ทำง่ายกว่า isometric SVG และใช้อธิบาย protocol flow ได้ครบทันที)
5. **Master Isometric Network SVG & Packet Flight**: วาด node dictionary, edges, camera/viewBox zoom focus และ `requestAnimationFrame` packet pill flight ระหว่างจุดเริ่มต้น-ปลายทาง (รองรับกรณี packet lost กลางทาง)
6. **Packet Byte Inspector**: สร้าง hex dump renderer + byte-range color mapping ให้ตรงกับโครงสร้าง layer tree
7. **Polish & Accessibility**: เพิ่ม `⌘K` search, `?` shortcuts, OSI marker animation, View Transitions theme toggle และ `prefers-reduced-motion`

### 3. ความเสี่ยงและจุดซับซ้อนที่สุด
- **การออกแบบ Content & Byte-Accurate Packet Schemas (ความเสี่ยงสูงสุด)**: การทำ 39 โปรโตคอลให้แต่ละ packet มี byte offset, length, flags, checksum และคำอธิบายระดับ beginner-friendly โดยไม่ขัดแย้งกับจำนวน byte จริงใน hex dump ต้องอาศัยความเชี่ยวชาญด้าน network protocol และระบบ validate schema อัตโนมัติ (เช่น unit test ตรวจว่าผลรวม `layer.byteLength === frame.bytes.length`)
- **Isometric Topology Shared Canvas**: การจัดวาง 20+ nodes และสายเชื่อมต่อบน SVG เดียวให้ไม่ทับกันในทุก subset ของโปรโตคอล (ตั้งแต่ 2-node client-server ไปจนถึง multi-hop BGP/DNS/WebRTC) พร้อม zoom-focus ต่อ step เป็นงาน layout ที่ละเอียดอ่อน
- **Responsive Dual-Layout State Sync**: การสลับระหว่าง desktop 3 คอลัมน์, `diagram-only` mode, mobile drawer และ sticky bottom controls โดยไม่ให้ scroll position หรือ animation state หลุดต้องจัดการด้วย `ResizeObserver` อย่างระมัดระวัง

### 4. ระดับความยากรวม
- **ระดับความยาก: กลาง–สูง (Medium–High)**
  - **ด้านวิศวกรรม UI / Visualization**: **ระดับกลาง** (ใช้ SVG + DOM + CSS + `rAF` มาตรฐาน ไม่ต้องใช้ WebGL/WASM/Canvas physics)
  - **ด้าน Data Modeling & Content Engineering (39 โปรโตคอล + Byte Dissector)**: **ระดับสูง** (ปริมาณและความแม่นยำของข้อมูล packet/hex เป็นส่วนที่ใช้แรงมากที่สุด)

---

## G. ภาคผนวก

### 1. URLs ที่เปิดดู
- `https://protocol-explorer-alpha.vercel.app/` (หน้าหลัก — default lesson `HTTP`) `[Observed]`
- `https://protocol-explorer-alpha.vercel.app/` (Interactive state บนบทเรียน `TLS/SSL` — กดเลือกโปรโตคอล, กด `PLAY` ให้ packet ไหล, สลับ `SEQUENCE` view และเปิด `Packet Inspector`; ทั้งนี้เว็บไม่มี URL routing แยกหน้าจึงเป็นการเปลี่ยน state ในหน้าเดียว) `[Observed]`

### 2. Screenshots และหลักฐานใน `interactive-learning-skills/analysis/evidence/protocol-explorer/`
- `desktop-home.png` (1440×900 — หน้าหลัก `HTTP` ใน Network View + Packet Flow Table)
- `mobile-home.png` (390×844 — หน้าหลักบนมือถือแบบ stacked layout + sticky playback controls)
- `telemetry.json` (DOM, fonts, CSS vars, SVG summary, controls, performance resources หน้าแรก)
- `network-resources.json` (6 network responses พร้อม HTTP headers)
- `lesson-desktop-home.png` (1440×900 — บทเรียน `TLS/SSL` ใน Network View + Step Details)
- `lesson-sequence.png` (1440×900 — บทเรียน `TLS/SSL` ใน Sequence Diagram View พร้อม 14 packets)
- `lesson-inspector.png` (1440×900 — Packet Inspector แสดง Layer Bar, Field Tree และ Hex Dump ของ packet #1 `SYN`)
- `lesson-telemetry.json` (DOM state ของบทเรียน `TLS/SSL`)

### 3. รายการ Network Resources สำคัญ (หน้าแรก)
| URL | Type | Status | Transfer Size | Decoded Size | Cache-Control / COOP |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | Document | 200 | ~470 B (header-reported) | — | `max-age=0, must-revalidate`, `coop: same-origin` `[Observed]` |
| `/assets/index-CsSDR2OZ.js` | Script | 200 | ~172,016 B | 506,463 B | `max-age=31536000, immutable` `[Observed]` |
| `/assets/index-CZLM215n.css` | Stylesheet | 200 | ~16,766 B | 71,902 B | `max-age=31536000, immutable` `[Observed]` |
| `/assets/noto-sans-mono-BL_PiRmr.woff2` | Font | 200 | ~119,172 B | 118,872 B | `max-age=31536000, immutable` `[Observed]` |
| `/site.webmanifest` | Manifest | 200 | ~863 B | 563 B | `max-age=604800` `[Observed]` |
| `/icon-192.png` | Image | 200 | ~4,006 B | 3,706 B | `max-age=604800` `[Observed]` |

### 4. ข้อจำกัด / Unknowns
- `[Unknown]` **รายละเอียดภายใน 18 locale chunks และเนื้อหาครบทั้ง 39 โปรโตคอล**: เนื่องจากกติกาห้ามยิงเว็บหนัก จึงไม่ได้คลิกเปลี่ยนภาษาหรือเปิดตรวจครบทั้ง 39 โปรโตคอล (ตรวจสอบรายละเอียดจากหน้าหลัก `HTTP`, หน้าตัวอย่าง `TLS/SSL`, และการวิเคราะห์โครงสร้างใน main JS bundle เท่านั้น)
- `[Unknown]` **Source maps / ต้นฉบับ TypeScript**: Production build บน Vercel ไม่ได้เปิดเผย source maps จึงสรุปชื่อโมดูลฝั่ง build จากโครงสร้าง bundle และ DOM class names เท่านั้น
- `[Unknown]` **พฤติกรรมเฉพาะของโปรโตคอลที่มีความซับซ้อนสูงใน Network View** (เช่น `BGP` multi-AS routing, `WebRTC` ICE/STUN/TURN, `ICMP` error/lost packets): เห็นจาก node dictionary และ flag `lost` ใน bundle ว่ามีการรองรับ แต่ไม่ได้เปิดจำลองครบทุกโปรโตคอลบนหน้าเว็บจริง
