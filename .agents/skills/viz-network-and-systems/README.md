# `viz-network-and-systems`

> ชุดแนวทางและ starter engine สำหรับสร้างสื่อการเรียนรู้ด้าน Network Protocols และ System Design แบบโต้ตอบด้วย 2.5D Isometric SVG, Time-Sloped Sequence Diagram และ Byte-Level Packet Inspector โดยได้แรงบันดาลใจจาก [`protocol-explorer`](https://protocol-explorer-alpha.vercel.app/) และ [`designed-to-scale`](https://designed-to-scale.vercel.app/) `[Observed]`

---

## 1. มันคืออะไร

`viz-network-and-systems` คือ Skill สำหรับสร้าง **Interactive Network & System Design Visualizer** ที่จำลองการไหลของแพ็กเก็ตข้ามโหนดบน 2.5D Isometric SVG ควบคู่กับ Time-Sloped Sequence Diagram, Packet Flow Log และ Byte-Level Inspector `[Observed]` โดยเขียนด้วย Vanilla TypeScript + Inline SVG + `requestAnimationFrame` เพียงอย่างเดียว ไม่พึ่ง WebGL หรือ library กราฟิกหนัก `[Observed]` `[Inferred]`

---

## 2. เหมาะกับงานแบบไหน / ไม่เหมาะกับงานแบบไหน

### เหมาะกับงานแบบไหน
- **Network Protocol Walkthroughs**: เช่น TCP 3-way handshake, TLS 1.3 handshake, HTTP/HTTPS, DNS resolution, BGP routing, QUIC, WebRTC หรือ ICMP packet loss ที่ต้องเห็นทั้ง topology ปลายทาง, ลำดับเวลา (Sequence Diagram) และโครงสร้างไบต์ของ frame `[Observed]`
- **System Design & Distributed Architecture**: เช่น Request Lifecycle, Load Balancing (Round Robin / Health Checks / Failover), Consistent Hashing Ring, Caching, Message Queues, Replication และ Sharding พร้อม KPI Metrics & `WHAT CHANGED` diff `[Observed]`
- **Dual-View Packet Simulation**: งานที่ต้องการให้ผู้เรียนสลับมุมมองระหว่าง Architecture/Network View กับ Sequence View และควบคุมการเล่น (`Play` / `Pause` / `Step` / `Reset` / `0.5×–2×`) ได้อย่างละเอียด `[Observed]`

### ไม่เหมาะกับงานแบบไหน
- **3D Physical / Mechanical / Circuit Simulators**: งานที่ต้องหมุนกล้อง 360° รอบอุปกรณ์ฮาร์ดแวร์ เครื่องยนต์ หรือภูมิประเทศ (ให้ใช้ WebGL2 / Three.js แทน) `[Observed]`
- **Live Packet Capture จริงบน OS Socket**: เว็บแอปฝั่ง browser ไม่สามารถดักจับ raw Ethernet/IP socket จากการ์ดเครือข่ายจริงได้ จึงใช้ข้อมูลจำลองจาก schema และตัวอย่าง capture (`tcpdump` / Wireshark) เพื่อการสอนเท่านั้น `[Inferred]`

---

## 3. ตัวอย่างคำสั่งที่ใช้เรียก

คัดลอก prompt เหล่านี้ไปสั่งงานได้ทันที:

1. **Network Protocol Dual-View + Byte Inspector (`TCP` / `TLS 1.3`)**
   > ใช้ skill `viz-network-and-systems` สร้าง interactive protocol visualizer สำหรับสอน **TLS 1.3 Handshake** แบบ Dual-View (สลับระหว่าง 2.5D Isometric Network View กับ Time-Sloped Sequence Diagram) มีปุ่ม Play/Pause/Step/Reset ปรับความเร็ว 0.5×–2× ตาราง Packet Flow ด้านล่าง และคลิกแถวเพื่อเปิด Byte-Level Packet Inspector แสดง Header Bar + Field Tree + Hex Dump

2. **Load Balancer & Failover Simulator (`System Design`)**
   > ใช้ skill `viz-network-and-systems` สร้างบทเรียน **Load Balancing & Health Check Failover** บน 2.5D Isometric SVG แยก 6 layers มีกลุ่มผู้ใช้ส่ง request และ heavy request ผ่าน Load Balancer ไปยัง Server A/B/C แบบ Round Robin พร้อม KPI Strip (`RPS`, `P95 LATENCY`, `HEALTHY SERVERS`), Packet Legend, ปุ่ม Fit/Replay/Pause และแผง `WHAT CHANGED` ระหว่าง step

3. **Consistent Hashing Ring Explorer**
   > ใช้ skill `viz-network-and-systems` สร้าง **Consistent Hashing Ring** interactive visualizer ที่ฉายวงแหวน `0 → 2³²` ลงบนระนาบ isometric แสดง arc สีของแต่ละ node, key dots, แอนิเมชัน lookup วิ่งตามเข็มนาฬิกา, การย้าย key เมื่อเพิ่ม/ลบ node และรองรับการสลับ Light/Dark theme + `prefers-reduced-motion`

---

## 4. ต้องเตรียมอะไรก่อน

### ทรัพยากรและข้อกำหนดขั้นต่ำ
| หมวด | สิ่งที่ใช้จริงในเว็บต้นแบบ `[Observed]` | วิธีทดแทนเมื่อไม่มีของจริง `[Inferred]` |
|---|---|---|
| **3D Models / Raster Images / Audio** | ไม่มี `.glb`/`.gltf`, ไม่มี WebGL, ไม่มี WebAudio; พื้นผิวกระดาษสร้างจาก SVG `<feTurbulence>` data URI (`0 B` network) | วาดอุปกรณ์และโหนดทั้งหมดด้วย Procedural Isometric SVG (เช่น `block`, `db`, `device`, `queue`, `ring`) ตาม [templates/packet-flow-svg.ts](templates/packet-flow-svg.ts) |
| **Fonts** | `Noto Sans Mono` (`protocol-explorer`) หรือ `JetBrains Mono` (`designed-to-scale`) แบบ WOFF2 (~40–119 KB) | ใช้ `@fontsource-variable/jetbrains-mono`, Google Fonts (`OFL-1.1`), หรือ system `ui-monospace, Menlo, monospace` |
| **UI Icons** | Inline SVG paths (สไตล์ Lucide stroke 1.5–2px) ฝังใน bundle | ใช้ Inline SVG ชุดเล็กหรือ `lucide` (`MIT License`) และใช้ icon/emoji ชัดเจนในจุดล็อกเข้ารหัส |
| **Libraries & Runtime** | Vanilla TypeScript + Vite + LightningCSS (ไม่มี React, D3, GSAP หรือ Three.js) | ใช้ TypeScript + Vite โดยเริ่มจาก [templates/packet-flow-svg.ts](templates/packet-flow-svg.ts) |
| **Datasets & Packet Schemas** | Static JSON/TS data ของโปรโตคอลและบทเรียน (ไม่ยิง external API) | อ้างอิงโครงสร้าง header จาก **IETF RFCs** (RFC 9293 TCP, RFC 9110 HTTP, RFC 8446 TLS 1.3) และใช้ IP ตัวอย่างตาม **RFC 5737** (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`) |
| **Browser Requirements** | Chrome 123+, Safari 17.5+, Firefox 120+ (ES Modules, SVG, `ResizeObserver`, `requestAnimationFrame`, `localStorage`, `<dialog>`, WAAPI, CSS `light-dark()`; `startViewTransition` ใช้แบบ progressive fallback) | ไม่ต้องใช้ WebGL2, WebGPU, WASM, WebAudio หรือ `COOP/COEP` headers |

---

## 5. ผลลัพธ์ที่จะได้

เมื่อใช้ skill นี้ประกอบกับ starter template จะได้ระบบ Interactive Visualizer ที่มีองค์ประกอบครบชุด:
1. **Dual-View SVG Stage Engine** ([templates/packet-flow-svg.ts](templates/packet-flow-svg.ts)): 2.5D Isometric Architecture View (6 layers: `floor`, `links`, `packets`, `ents`, `over`, `hud`) สลับแบบ sync กับ Time-Sloped Sequence View (`lifelines` + diagonal arrows + milestone pills) `[Observed]` `[Inferred]`
2. **Collision-Aware Auto-Layout & `rAF` Packet Loop**: จัดวาง node ตาม tier หลบการชนของ label และ 4-corner HUD, คำนวณ `viewBox` auto-fit และวิ่งแพ็กเก็ตตาม polyline ด้วยความเร็ว `0.5×–2×` พร้อมรองรับ `lost` packet และ `prefers-reduced-motion` `[Observed]` `[Inferred]`
3. **Packet Flow Table & Byte-Level Inspector Architecture**: แนวทางสร้างตาราง log แบบ Wireshark-lite ที่ซิงค์กับแถบสัดส่วน Layer (`.ins-bar`), Field Tree (`.ins-tree`), และ Hex/ASCII Dump (`.ins-hex`) แบบ 1:1 `[Observed]` `[Inferred]`

---

## 6. Visualization และ Element ในหมวดนี้

| Visualization / Element | แนวคิดที่สื่อ | วิธี Render หลัก | เว็บต้นแบบที่เป็นแรงบันดาลใจ |
|---|---|---|---|
| **Master Isometric Network Topology & Packet Flight** | เส้นทาง packet ข้าม hop (Client → Resolver → Server), packet loss (`lost`), zoom focus | Master SVG (`svg.network`) + `rAF` polyline loop + WAAPI `[Observed]` | [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/) |
| **6-Layer System Architecture & 9 Primitives** | Load Balancing, Failover (`ghost`), Queues, Shards, Live KPI Strip | 6-layer SVG (`floor`..`hud`) + Collision Solver (`cardClear`, `layoutOf`) `[Observed]` | [Designed to Scale](https://designed-to-scale.vercel.app/) |
| **Consistent Hashing Ring** | Hash space `0 → 2³²`, arc ownership, key lookup และ data migration | Isometric ellipse projection (`ring` primitive) + arc `<path>` `[Observed]` | [Designed to Scale](https://designed-to-scale.vercel.app/) |
| **Time-Sloped Sequence Diagram** | ลำดับเวลา + propagation delay (เส้นเอียงลง), encrypted lock, state milestone | Dynamic SVG (`svg.seq-svg`) + auto-scroll sync `[Observed]` | [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/) |
| **Byte-Level Packet Inspector & Flow Table** | Encapsulation ระดับไบต์ (Ethernet → IP → TCP → TLS) และ Hex/ASCII dump | DOM proportional bar + Field Tree + Hex Table (`data-shown`) `[Observed]` | [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/) |
| **Narrative Diff & Learning Progress** | `WHAT CHANGED` (`+`, `~`), `YOU'LL LEARN`, OSI Layer Marker (`1`–`7`) | DOM Panel + `localStorage` + `ResizeObserver` sliding marker `[Observed]` | ทั้ง 2 เว็บต้นแบบ |

เอกสารวิเคราะห์และอ้างอิงภายในคลัง:
- [รายงานวิเคราะห์ Protocol Explorer](../../../docs/interactive-learning-analysis/sites/protocol-explorer.md)
- [รายงานวิเคราะห์ Designed to Scale](../../../docs/interactive-learning-analysis/sites/designed-to-scale.md)
- [เอกสารสังเคราะห์ Visualization Taxonomy](../../../docs/interactive-learning-analysis/synthesis/visualization-taxonomy.md)
- [คู่มือเทคนิค Isometric Packets, Auto-Layout, Sequence & Byte Inspector](references/isometric-packets-and-sequences.md)

---

## 7. ข้อจำกัดและความมั่นใจของข้อมูล

- **ข้อมูลที่ยืนยันจากหลักฐานจริง (`[Observed]`)**: โครงสร้าง Zero-Framework Vanilla TS + Vite, Initial load ~295–313 KB, Master Isometric SVG (`929` DOM nodes ใน `protocol-explorer`), 6-layer SVG + 9 primitives + `cardClear`/`layoutOf` collision solver (`designed-to-scale`), Dynamic Time-Sloped Sequence Diagram, Packet Flow Table + Byte Inspector และ `rAF`/WAAPI/`prefers-reduced-motion` จากการตรวจ DOM telemetry, network logs, screenshots และ bundles `[Observed]`
- **ส่วนที่อนุมานจากสถาปัตยกรรม (`[Inferred]`)**: สมการ 2.5D Isometric projection/ellipse, สูตร scoring ของ auto-node layout และ edge label normal-offset, วิธีคำนวณ polyline interpolation `t ∈ [0, 1]` และแนวทาง unit test ตรวจ byte parity ใน Packet Inspector `[Inferred]`
- **ส่วนที่ยังไม่สามารถยืนยันครบถ้วน (`[Unknown]`)**:
  - เปิดตรวจสอบหน้าเรนเดอร์จริงเพียงบางโปรโตคอล/บทเรียน (`HTTP`, `TLS/SSL` จาก 39 โปรโตคอลใน `protocol-explorer` และ `Request Lifecycle`, `Load Balancing`, `Consistent Hashing` จาก 40 บทเรียนใน `designed-to-scale`) ส่วนที่เหลือตรวจจากโครงสร้าง bundle หลักเท่านั้น `[Unknown]`
  - เมนู `Practice`, `Design Lab`, `Cheatsheets` ใน `designed-to-scale` ยังอยู่ในสถานะ `"coming soon"` จึงไม่ทราบ UI และกลไกการทำงานในอนาคต `[Observed]` `[Unknown]`
  - ไม่ได้ตรวจสอบรายละเอียดภายใน locale chunks ทั้ง 22 ภาษาครบทุกไฟล์ และไม่พบประกาศ open-source license บนหน้าเว็บต้นแบบ `[Unknown]`
