---
name: viz-network-and-systems
description: >-
  สร้าง Interactive Learning Visualizer สำหรับเครือข่ายและสถาปัตยกรรมระบบด้วย 2.5D Isometric SVG, 6-layer topology, requestAnimationFrame packet flight, collision-aware auto-layout, Time-Sloped Sequence Diagram และ Byte-Level Packet Inspector ใช้เมื่อผู้ใช้ต้องการทำ network protocol, TCP/TLS/HTTP, system design, load balancer, consistent hashing, packet flow, sequence diagram หรือบทเรียนจำลองการสื่อสารและโครงสร้างระบบแบบทีละขั้น
---

# Viz Network and Systems

Skill สำหรับออกแบบและสร้างสื่อการเรียนรู้เชิงโต้ตอบด้าน **Network Protocols** และ **System Design** ด้วย Vanilla TypeScript + Inline SVG + `requestAnimationFrame` โดยซิงค์ **2.5D Isometric Architecture View ↔ Time-Sloped Sequence View ↔ Packet Flow Table / KPI Strip ↔ Byte-Level Inspector** เข้าด้วยกันโดยไม่ต้องพึ่ง WebGL หรือ library กราฟิกภายนอก `[Observed]`

---

## เมื่อไหร่ควรใช้ / ไม่ควรใช้

### ควรใช้เมื่อ
- ต้องการสร้าง **network protocol** visualizer (`TCP/TLS/HTTP`, DNS, BGP, QUIC, WebRTC) ที่เห็นเส้นทาง **packet flow** ข้าม hop, การตกหล่น (`lost`), ลำดับเวลาใน **sequence diagram** และโครงสร้างไบต์ของ header `[Observed]`
- ต้องการสร้างบทเรียน **system design** (`load balancer`, failover, **consistent hashing** ring, message queues, replication, caching) แบบ step-by-step พร้อม KPI Strip (`RPS`, `P95 LATENCY`, `ERRORS`) และรายการ diff `WHAT CHANGED` `[Observed]`
- ต้องการ **Dual-View Synchronized Simulation** ที่สลับระหว่างแผนภาพ topology เชิงพื้นที่กับแผนภาพลำดับเวลาได้ทันทีโดยรักษาสถานะ packet ตรงกัน `[Observed]`

### ไม่ควรใช้เมื่อ
- ต้องการหมุนกล้อง 3 มิติอิสระ 360° รอบอุปกรณ์ฮาร์ดแวร์ เครื่องจักรกล หรือภูมิประเทศ (ใช้ WebGL2 / Three.js แทน) `[Observed]`
- ต้องการโปรแกรมดักจับแพ็กเก็ตจริงบนการ์ดเครือข่าย OS (ในเบราว์เซอร์ต้องใช้ declarative packet schemas หรือตัวอย่างจาก `tcpdump`/Wireshark เพื่อการสอนเท่านั้น) `[Inferred]`

---

## ขั้นตอนทำงาน

1. **เลือกสถาปัตยกรรมแผนภาพให้ตรงโจทย์**
   - **Protocol Topology & Packet Dissection** → ใช้แนวทาง **Master Isometric SVG** (เปิด/ปิด subset ของ node และ edge ตามโปรโตคอล + zoom focus) คู่กับ **Dynamic Time-Sloped Sequence SVG** และ **Byte-Level Inspector** แบบ [`protocol-explorer`](../../../docs/interactive-learning-analysis/sites/protocol-explorer.md) `[Observed]`
   - **System Architecture & Scaling** → ใช้แนวทาง **6-Layer Primitive Engine** (`floor` → `links` → `packets` → `ents` → `over` → `hud`) พร้อม primitives (`block`, `crowd`, `ghost`, `device`, `db`, `zone`, `queue`, `panel`, `ring`) และ `WHAT CHANGED` diff แบบ [`designed-to-scale`](../../../docs/interactive-learning-analysis/sites/designed-to-scale.md) `[Observed]`
   - อ่านรายละเอียดเชิงลึกทั้งหมดใน [references/isometric-packets-and-sequences.md](references/isometric-packets-and-sequences.md)

2. **วาง Isometric Projection และ Collision-Aware Auto-Layout**
   - แปลงพิกัด 3D `(x, y, z)` → 2D ด้วย `isoProject` และคำนวณวงรี isometric สำหรับ **Consistent Hashing** (`isoRingArcPath`) จาก [templates/packet-flow-svg.ts](templates/packet-flow-svg.ts) `[Inferred]`
   - เรียงการวาด node ตาม painter's algorithm (`x + y`) วาง label บนเส้นเชื่อมด้วย normal-offset scoring เพื่อหลบ node bounding boxes และเลือกมุมวาง floating HUD (`cardClear`) จาก 4 มุมที่ว่างที่สุด `[Observed]` `[Inferred]`

3. **สร้าง `requestAnimationFrame` Packet Loop และ Playback Controls**
   - ใช้ `DualViewPacketEngine` ใน [templates/packet-flow-svg.ts](templates/packet-flow-svg.ts) เพื่อวิ่งแพ็กเก็ตตามความยาว polyline (`t ∈ [0, 1]`) ด้วยความเร็วสม่ำเสมอ รองรับ speed multiplier (`0.5×`, `1×`, `1.5×`, `2×`), `Play`/`Pause`/`Step`/`Prev`/`Reset` และ packet loss (`lost: true` หยุดกลางทางพร้อม fade) `[Observed]` `[Inferred]`
   - ตรวจ `window.matchMedia('(prefers-reduced-motion: reduce)')` เพื่อข้าม animation loop และเผยผลลัพธ์ปลายทางทันที `[Observed]`

4. **เชื่อมต่อ Dual-View (`NETWORK` ↔ `SEQUENCE`) และ Telemetry / Inspector**
   - วาด **Time-Sloped Sequence Diagram** ด้วยคอลัมน์ participant เท่ากัน, เส้นประ lifeline, ลูกศรเอียงลง (`y2 = y1 + delayPx`) เพื่อสื่อ propagation delay, ไอคอนล็อกเข้ารหัส และ milestone pill badges `[Observed]` `[Inferred]`
   - ซิงค์ `data-packet-id` กับ **Packet Flow Table** (แถวใช้ `data-shown="0|1"`) และเมื่อคลิกแถวให้เปิด **Byte-Level Packet Inspector** (`.ins-bar` + `.ins-tree` + `.ins-hex`) ที่อ้างอิง offset จาก IETF RFCs `[Observed]` `[Inferred]`

5. **ผูก Navigation, Persistence และ Responsive Workbench**
   - จัด layout 3 คอลัมน์ (Sidebar / Stage + Flow Log / Details Panel) ที่ยุบเป็น mobile drawer + sticky bottom controls บนจอแคบด้วย `ResizeObserver` `[Observed]`
   - เพิ่มคีย์ลัด (`Space` Play/Pause, `S`/`→` Step, `←`/`[` Prev, `V` Switch View, `R`/`Esc` Reset, `⌘K` Search) และบันทึก progress/theme/view/speed ลง `localStorage` `[Observed]`

---

## สิ่งที่ต้องเตรียม

- **Core Stack**: TypeScript + Vite + CSS Custom Properties (`light-dark()`) — ไม่ต้องติดตั้ง React, D3, GSAP หรือ Three.js `[Observed]`
- **Starter Template**: นำเข้าหรือต่อยอด `DualViewPacketEngine`, `isoProject`, `isoRingArcPath` จาก [templates/packet-flow-svg.ts](templates/packet-flow-svg.ts)
- **Fonts & Icons (ทดแทนได้)**: Monospace font (`Noto Sans Mono` หรือ `JetBrains Mono` จาก `@fontsource`/Google Fonts) + Inline SVG icons (หรือ `lucide`) และ SVG `<feTurbulence>` data URI สำหรับพื้นผิวกระดาษ `[Observed]` `[Inferred]`
- **Protocol & Lesson Data**: นิยาม declarative scenes ของตนเองโดยอ้างอิงโครงสร้าง header จาก IETF RFCs และใช้ reserved documentation IPs (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` ตาม RFC 5737) `[Inferred]`
- ดูตารางทรัพยากรและวิธีทดแทนฉบับเต็มใน [README.md](README.md)

---

## ข้อผิดพลาดที่พบบ่อย

- **วาดแพ็กเก็ตและกล่องใน `<g>` เดียวกันจนโดนทับผิดชั้น**: แพ็กเก็ตควรวิ่งใน layer `packets` ระหว่าง `links` กับ `ents` (หรือเรียงตาม depth) เพื่อไม่ให้ลูกศรหรือจุดวิ่งจมอยู่ใต้พื้นหรือโดนขอบป้ายบัง `[Observed]` `[Inferred]`
- **ปล่อย Label เส้นเชื่อมและ HUD ทับโหนดบนจอแคบ**: ต้องคำนวณ bounding boxes ของทุก node และตรวจ overlap กับ candidate offsets ของ edge label รวมถึงมุม 4 ด้านของ HUD (`cardClear`) ก่อน render และใช้ `ResizeObserver` re-fit `viewBox` `[Observed]` `[Inferred]`
- **วาด Sequence Arrow เป็นเส้นตรงแนวนอนทั้งหมด**: ทำให้เสียการสื่อความหมายของ propagation delay และลำดับการสวนทางของแพ็กเก็ต — ควรใช้ diagonal slope (`y2 > y1`) `[Observed]`
- **ความเร็วแพ็กเก็ตไม่คงที่ตามระยะทาง**: การ interpolate ตรงบน index ของจุดยอดทำให้ hop สั้นวิ่งช้าและ hop ยาววิ่งเร็วเกินไป — ต้องคำนวณระยะสะสมของ polyline แล้ว sample ด้วย `d = t * totalLength` `[Inferred]`
- **Byte Offset ใน Packet Inspector ไม่ตรงกับ Hex Dump**: ต้องเขียน unit test ตรวจว่า `sum(layer.byteLength) === frame.bytes.length` และแยกค่าตัวอย่าง (`E.G.`) กับ payload เข้ารหัส (`··`) ให้ชัดเจน `[Observed]` `[Inferred]`

---

## เกณฑ์ตรวจว่างานเสร็จ

- [ ] **Dual-View Sync**: สลับระหว่าง **Architecture View** (2.5D Isometric SVG 6 layers) กับ **Sequence View** (Time-Sloped SVG) ได้ทันทีโดยสถานะ packet ที่แสดงแล้วตรงกัน 100%
- [ ] **Playback & Loop Hygiene**: กด `Play` / `Pause` / `Step` / `Prev` / `Reset` และปรับความเร็ว (`0.5×`–`2×`) ทำงานถูกต้อง ไม่มี `requestAnimationFrame` ค้างหลัง `pause()` หรือ `destroy()`
- [ ] **Collision-Free & Responsive**: โหนด, ป้ายกำกับเส้นเชื่อม, และ floating HUD ไม่ทับซ้อนกัน พร้อม auto-fit `viewBox` ทั้งบน Desktop และ Mobile (`390×844`)
- [ ] **Accessibility & Reduced Motion**: รองรับ `prefers-reduced-motion: reduce` (ข้าม flight loop ไปยังผลลัพธ์ทันที) และใช้งานคีย์ลัดหลักได้ครบ
- [ ] **อ้างอิงถูกต้อง**: อ่านรายละเอียดใน [README.md](README.md), [references/isometric-packets-and-sequences.md](references/isometric-packets-and-sequences.md) และ [templates/packet-flow-svg.ts](templates/packet-flow-svg.ts) แล้วลิงก์ภายในทุกอันชี้ไฟล์จริงครบถ้วน
