# Site Card — Protocol Explorer (`protocol-explorer`)

- **URL ต้นทาง**: `https://protocol-explorer-alpha.vercel.app/` `[Observed]`
- **ผู้สร้าง**: Dilum Sanjaya (`@DilumSanjaya`) `[Observed]`
- **หมวดหมู่**: Computer Networking & Internet Protocols (Packet-by-Packet Simulator) `[Observed]`

## แนวทางการสอนและโครงสร้าง

- **โครงสร้างหลักสูตร**: **39 โปรโตคอล ใน 3 หมวด** (`CORE` 11, `APPLICATION` 19, `SECURITY` 9) ตั้งแต่ TCP/UDP/IP/DNS/BGP, HTTP/WebSocket/WebRTC/QUIC จนถึง TLS/SSH/WPA3/WireGuard `[Observed]`
- **โหมดการสอน**: Progressive Step-by-Step Disclosure ควบคู่ Dual-View Simulation (`NETWORK` ↔ `SEQUENCE`), Wireshark-lite **Packet Flow Table** และ **Deep Byte-Level Packet Inspector** `[Observed]`
  - เริ่มจาก `PROTOCOL OVERVIEW` (Layer, Port, Transport, Data Format, Common Methods, RFC) แล้วสลับเป็น `STEP DETAILS` เมื่อกด `PLAY`/`STEP` พร้อมปล่อย packet ลงตารางทีละแถว `[Observed]`
- **การติดตามความคืบหน้า**: จุดสถานะ 3 ระดับข้างชื่อโปรโตคอล (ยังไม่เริ่ม / กำลังเรียน / จบแล้ว) เชื่อมโยงกับ OSI Model Layer 1–7 ด้านบนสุด `[Observed]`
- **Routing & Persistence**: **Single-View In-Memory SPA** (ไม่มี URL routing, เปิดที่ `http` เสมอ) + `localStorage` 5 คีย์ (`protocol-explorer:progress:v1`, `:lang`, `:theme`, `:view`, `:speed`) `[Observed]`

## Tech Stack & Renderer

- **Build & UI**: Vite, **Zero-dependency Vanilla JS/TS** (ไม่มี React/Vue/D3/GSAP/Three.js, ไม่มี WebGL/WASM/Audio/Workers) พร้อม `ResizeObserver` สลับ `data-layout` / `.is-stacked` บนมือถือ `[Observed]`
- **Renderer**: **Master Isometric SVG** (`svg.network`, 929 DOM nodes) + **Dynamic Time-Sloped Sequence SVG** (`svg.seq-svg`) + **DOM/Grid Byte Inspector** (`.ins-bar`, `.ins-tree`, `.ins-hex`) `[Observed]`
- **Animation & Transitions**: `requestAnimationFrame` (`0.5×`–`2×`), Web Animations API (`element.animate`, 20 จุด), **View Transitions API** (`startViewTransition` circular reveal), `prefers-reduced-motion` `[Observed]`
- **i18n**: รองรับ **22 ภาษา** (EN ใน main bundle + 18 lazy locale chunks + `shared-*.js`, รวม RTL `AR`/`HE`) `[Observed]` / `[Inferred]`

## Visualization & UI เด่น

1. **Blueprint Monospace Workbench**: โทนสีน้ำเงินหมึก (`#0032a0` บน `#fdfdfe`, Dark `#0b1020`) ใช้ฟอนต์ `Noto Sans Mono` ทั้งหน้า พร้อม **OSI Layer Bar (`1`–`7`)** ที่มี `.osi-marker` เลื่อนตามชั้นโปรโตคอล `[Observed]`
2. **Network Topology & Packet Flight**: Master Isometric SVG แสดงเฉพาะ node/edge ที่โปรโตคอลใช้งาน, zoom-focus ไปยัง node ที่ทำงาน, และวิ่ง packet pill (รองรับสถานะ `lost`) `[Observed]`
3. **Time-Sloped Sequence Diagram**: เส้นทะแยงลงสื่อ propagation delay ระหว่าง participants พร้อมไอคอนแม่กุญแจสำหรับ encrypted traffic และ milestone badges (เช่น `SHARED SECRET COMPUTED`) `[Observed]`
4. **Byte-Level Packet Inspector**: ถอดรหัส frame เป็นสัดส่วน byte (Ethernet/IPv4/TCP/TLS), field tree พร้อม badge `E.G.`/`··` และ Hex + ASCII dump แยกสีตาม layer `[Observed]`
5. **View Tools & Wireshark-Lite Table**: ตาราง Packet Flow ค่อยๆ เผยแถวตาม step, ปุ่ม `Diagram only`, `Fullscreen`, `⌘K` search และ `?` keyboard shortcuts `<dialog>` `[Observed]`

## Resource ที่ต้องเตรียม

- **Fonts**: Self-hosted `Noto Sans Mono` Variable WOFF2 (`400–800`, ~119 KB) เพียงฟอนต์เดียว; ทดแทนด้วย Google Fonts / Fontsource (`Noto Sans Mono` / `JetBrains Mono`) `[Observed]` / `[Inferred]`
- **Graphics & Schemas**: Inline SVG isometric nodes (ทดแทนด้วย SVG 30° isometric tiles + Lucide/Tabler), ไม่มี `.glb`/Audio/WASM; Packet & byte schemas อ้างอิง IETF RFCs + RFC 5737 documentation IPs / `tcpdump` capture `[Observed]` / `[Inferred]`
- **Browser & Bundle**: ~313 KB initial transfer (6 requests); ต้องการ Modern DOM + SVG2 + `<dialog>` + Web Animations API (`startViewTransition` เป็น progressive enhancement; ไม่ต้องใช้ WebGL2/WASM/COOP-COEP) `[Observed]`

## Sub-skills ที่แนะนำเมื่ออยากสร้างแนวนี้

- `lesson-architecture` — ออกแบบ Overview → Step disclosure, playback state machine (`PLAY`/`STEP`/`Speed`), และ progress tracking
- `viz-network-and-systems` — สร้าง Master isometric network SVG, packet flight animation, time-sloped sequence SVG, byte-level packet dissector/hex dump และ OSI bar
- `ui-elements-and-design-system` — วาง Blueprint monospace tokens, View Transitions circular theme toggle, packet flow table, `<dialog>` search/shortcuts และ mobile drawer
- `assets-and-resources` — จัดการ single monospace variable font, RFC-accurate synthetic packet schemas และ lazy locale chunking

## ความมั่นใจของข้อมูลและจุด `[Unknown]`

- **ระดับหลักฐาน**: ยืนยันจากหน้าหลัก `HTTP`, interactive state `TLS/SSL` (Network, Sequence, Packet Inspector), telemetry, network log และ main JS bundle `[Observed]`
- **จุด `[Unknown]` / ข้อจำกัด**:
  - ไม่ได้เปิดตรวจครบทั้ง 39 โปรโตคอลหรือดาวน์โหลด inspect 18 locale chunks `[Unknown]`
  - ไม่มี source maps บน production build จึงอนุมานโครงสร้างโมดูลภายในจาก bundle และ DOM classes `[Unknown]`
  - พฤติกรรม visual ของโปรโตคอลซับซ้อน (เช่น `BGP` multi-AS, `WebRTC` ICE/STUN/TURN, `ICMP` `lost`) เห็นการรองรับใน bundle แต่ไม่ได้เปิดจำลองครบทุกโปรโตคอล `[Unknown]`
