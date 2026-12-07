# คู่มือเทคนิค: Isometric Packets, Auto-Layout, Sequence Diagrams & Byte Inspectors

เอกสารอ้างอิงเชิงสถาปัตยกรรมสำหรับสร้าง Interactive Learning Visualizer ด้านเครือข่ายและสถาปัตยกรรมระบบ โดยสังเคราะห์จากหลักฐานของ [`protocol-explorer`](../../../../docs/interactive-learning-analysis/sites/protocol-explorer.md), [`designed-to-scale`](../../../../docs/interactive-learning-analysis/sites/designed-to-scale.md) และ [Visualization Taxonomy](../../../../docs/interactive-learning-analysis/synthesis/visualization-taxonomy.md) `[Observed]`

> **กฎการติดป้ายหลักฐาน**
> - `[Observed]` พฤติกรรม โครงสร้าง DOM/SVG หรือตัวเลขที่ตรวจพบโดยตรงในรายงานวิเคราะห์และ telemetry
> - `[Inferred]` แนวทางสถาปัตยกรรม สมการ หรือสูตรออกแบบที่สังเคราะห์ขึ้นใหม่จากหลักฐาน
> - `[Unknown]` ส่วนที่ยังไม่ได้ตรวจสอบครบทุกบทเรียน/โปรโตคอลในเว็บต้นแบบ

---

## 1. Master Isometric SVG Engine & 6-Layer Architecture

ทั้งสองเว็บต้นแบบใช้ **Inline SVG + Vanilla TypeScript + `requestAnimationFrame`** (ไม่พึ่ง React, D3, GSAP หรือ WebGL) เพื่อให้เส้น vector คมชัดทุกความละเอียด ใช้ CSS variables (`light-dark()`) สำหรับ Light/Dark theme ได้โดยตรง และรักษาขนาด initial transfer payload ให้ต่ำ (~295–313 KB) `[Observed]`

### แนวทาง 2 รูปแบบสำหรับ Topology & Primitives
1. **Master SVG Subset Switching** (แนวทาง `protocol-explorer`):
   - ใช้ SVG แผนภาพกลางผืนเดียว (`svg.network`, ตรวจพบ `929` DOM nodes) ที่วางตำแหน่ง node และเส้นเชื่อมหลักไว้ล่วงหน้า (~22 อุปกรณ์ เช่น Client, Router, DNS Resolver, Root/TLD/Auth DNS, Proxy, Switch, Web/Mail/App/File Server, Cloud) `[Observed]`
   - เมื่อเปลี่ยนโปรโตคอลจะเปิด/ปิดเฉพาะ subset ของ node และ edge ที่โปรโตคอลนั้นใช้งาน พร้อมเปลี่ยน label เฉพาะบทเรียนและซูม `viewBox` ไปยัง node ที่กำลังสื่อสาร `[Observed]`
2. **Declarative 6-Layer Primitive Engine** (แนวทาง `designed-to-scale`):
   - แยกโครงสร้าง `<svg>` เป็น **6 `<g>` layers ตายตัว** เรียงจากล่างขึ้นบนเพื่อแก้ปัญหา Z-order: `[Observed]`
     1. `floor` — พื้นตาราง isometric grid และ radial mask
     2. `links` — เส้นเชื่อม polyline, ลูกศรทิศทาง และเส้นทาง migration
     3. `packets` — จุด/เม็ดแพ็กเก็ต (`request`, `heavy request`, `health check`, `failed request`, `moving data`) ที่วิ่งตาม polyline
     4. `ents` — อุปกรณ์และโหนดระบบจากชุด **9 primitives**: `block`, `crowd`, `ghost`, `device`, `db`, `zone`, `queue`, `panel`, `ring` `[Observed]`
     5. `over` — ป้ายกำกับ (badges), `%` load meter, สถานะ pulse/burst (`fx-burst`, `fx-pop`) และ label บนเส้นเชื่อม `[Observed]`
     6. `hud` — floating callout panel ที่ลอยบนแผนภาพ `[Observed]`

### คณิตศาสตร์ Isometric Projection & Consistent Hashing Ring
- **2.5D Isometric Projection** `[Inferred]`:
  แปลงพิกัด logical 3 มิติ `(x, y, z)` เป็นพิกัด 2 มิติ `(sx, sy)` บน SVG ด้วยมุมมาตรฐาน `30°` (หรือ `25°` เมื่อต้องการให้หน้ากล่องเปิดรับข้อความมากขึ้น):
  ```text
  sx = originX + (x - y) * cos(θ)
  sy = originY + (x + y) * sin(θ) - z
  ```
- **Consistent Hashing Ring (`ring` primitive)** `[Observed]` `[Inferred]`:
  - วาดวงแหวน hash space (`0 → 2³²`) ด้วยการฉายวงกลม 2D ลงบนระนาบ isometric ทำให้ได้วงรีที่มีรัศมี `(rx, ry) = (R * cos(θ) * k, R * sin(θ) * k)`
  - คำนวณมุม `α ∈ [0, 2π)` สำหรับตำแหน่งเซิร์ฟเวอร์, `<path d="A rx ry ...">` ของ colored arc segments, จุด key dots และแอนิเมชัน lookup วิ่งตามเข็มนาฬิกาจาก key ไปหาเซิร์ฟเวอร์เจ้าของช่วงจากสมการวงรีชุดเดียวกัน `[Observed]` `[Inferred]`

---

## 2. `requestAnimationFrame` Packet Loop & Motion Mechanics

### การเคลื่อนที่ของ Packet ตาม Polyline
- ใน `protocol-explorer` และ `designed-to-scale` แพ็กเก็ตไม่ได้ใช้ physics engine แต่ใช้ **`requestAnimationFrame` loop** คำนวณค่า `progress ∈ [0, 1]` ตามเวลาที่ผ่านไป (`dt`) คูณด้วยตัวคูณความเร็ว `[Observed]`
- **Speed Multiplier & Controls**:
  - `protocol-explorer` รองรับ `0.5×`, `1×`, `1.5×`, `2×` พร้อมสถานะ `idle / playing / paused / done`, `STEP` (`S`/`→`), `PREV` (`<`/`[`), และ `RESET` (`Esc`) `[Observed]`
  - `designed-to-scale` ใช้ continuous `rAF` loop ระดับบทเรียนพร้อมปุ่ม `Pause` (`Space`), `Replay` (`R`), `Fit`, และ `Fullscreen` `[Observed]`
- **Uniform Speed Interpolation** `[Inferred]`:
  - แบ่งเส้นทาง polyline `P_0, P_1, ..., P_n` ออกเป็น segment lengths และสะสมความยาวรวม `L`
  - ณ ค่า `t ∈ [0, 1]` หาตำแหน่งบนระยะ `d = t * L` (หรือใช้ `SVGPathElement.getPointAtLength(t * totalLength)`) เพื่อคุมความเร็วแพ็กเก็ตให้สม่ำเสมอแม้ความยาวแต่ละ hop จะต่างกัน
- **Packet Loss & Failure Animation**:
  - `protocol-explorer` มี flag `lost` ในข้อมูล packet เพื่อจำลองแพ็กเก็ตตกหล่นกลางทาง `[Observed]`
  - `designed-to-scale` แยกสัญลักษณ์ `failed request` และโหนด `ghost` (เส้นประ) สำหรับเซิร์ฟเวอร์ที่ล่ม `[Observed]`
  - ในทางปฏิบัติสามารถหยุด interpolation ที่ `t ≈ 0.55` แล้ว trigger WAAPI (`element.animate`) เพื่อ fade-out/shrink หรือแตก burst ณ จุดตกหล่น `[Inferred]`

### `prefers-reduced-motion` & Web Animations API (WAAPI)
- ทั้งสองเว็บตรวจสอบ `window.matchMedia('(prefers-reduced-motion: reduce)')` และ CSS `@media (prefers-reduced-motion: reduce)` `[Observed]`
- เมื่อผู้ใช้เปิดลดการเคลื่อนไหว ให้ข้าม interpolation loop ของ packet flight และกระโดดไปยังสถานะปลายทาง (เช่น เผยแถวใน Packet Flow Table และ highlight endpoint ของ step นั้นทันที) `[Observed]`
- สำหรับการสลับธีม Light/Dark และภาษา `protocol-explorer` ใช้ `document.startViewTransition` แบบ progressive enhancement (circular `clip-path` expand) โดยมี fallback ทันทีหากเบราว์เซอร์ไม่รองรับ `[Observed]`

---

## 3. Collision-Aware Auto-Layout & Camera Blending

จากหลักฐานใน `designed-to-scale` พบว่าความซับซ้อนสูงสุดของ Stage Engine คือการจัดวาง label และ floating HUD บนแผนภาพไม่ให้ทับโหนดหรือเส้นทางวิ่งแพ็กเก็ต (`layoutOf`, `planFor`, `cardClear`) `[Observed]` `[Inferred]`

### แนวทางแก้ปัญหา Collision แบบ Deterministic
1. **Entity Bounding Boxes (`ents`)**:
   - ทุก primitive renderer คืนค่า `{ element, bounds: { x, y, width, height } }` ใน logical SVG coordinate space `[Inferred]`
   - หากเป็น node อัตโนมัติ (auto-node layout) ที่ไม่ได้กำหนดพิกัดตายตัว ให้จัดวางลง grid isometric `(col, row)` ตาม topological depth (เช่น Client → Edge/LB → App Tier → Data Tier) แล้วตรวจ overlap ระหว่าง bounding box ของ node ก่อนสร้างเส้นเชื่อม `[Inferred]`
2. **Edge Label Placement**:
   - คำนวณจุดกึ่งกลางเส้นเชื่อม `M` และเวกเตอร์ตั้งฉาก (normal vector) `N = (-dy, dx) / |L|`
   - ทดสอบ candidate offsets `(+N * offset, -N * offset, 0.35L, 0.65L)` แล้วเลือกตำแหน่งที่มีพื้นที่ทับซ้อนกับ entity bounds และ label อื่นน้อยที่สุด `[Inferred]`
3. **Floating HUD Avoidance (`cardClear`)**:
   - ตรวจสี่มุมของ viewport/scene bounds (`top-left`, `top-right`, `bottom-left`, `bottom-right`) เทียบกับ bounding boxes ของ node สำคัญใน step ปัจจุบัน แล้ววาง floating SVG `panel` ในมุมที่ว่างที่สุด `[Observed]` `[Inferred]`
4. **Auto-Fit `viewBox` & Smooth Camera Blend**:
   - คำนวณ union bounding box ของ node ทั้งหมดที่ active ใน step ปัจจุบัน บวก padding และ lerp `viewBox` (`x, y, width, height`) ระหว่าง step เพื่อโฟกัสจุดที่กำลังทำงาน (เช่น ซูมไปที่ Client–DNS ใน step แรก แล้วขยายออกเมื่อถึง Web Server) `[Observed]` `[Inferred]`
   - รองรับ `ResizeObserver` เพื่อ re-fit viewport เมื่อเปิด/ปิด sidebar หรือเปลี่ยนขนาดหน้าต่าง รวมถึง 1-finger pan และ wheel/pinch zoom `[Observed]`

---

## 4. Dynamic Sequence Diagram SVG & Dual-View Sync

`protocol-explorer` แสดงความสามารถ **Dual-View Synchronized Simulation** ให้สลับระหว่าง **Network View** (`svg.network`) และ **Sequence View** (`.seq-scroll > svg.seq-svg`) ด้วยคลิกหรือคีย์ลัด `V` โดยผูกสถานะเข้ากับ **Packet Flow Table** และ **Step Details** `[Observed]`

### องค์ประกอบของ Time-Sloped Sequence SVG `[Observed]` `[Inferred]`
1. **Participant Header & Dashed Lifelines**:
   - แบ่งความกว้าง SVG เป็น `N` คอลัมน์เท่าๆ กันตามจำนวน `participants[]` ของโปรโตคอล (เช่น Client, Resolver, Server)
   - วาดหัวคอลัมน์ด้านบนและเส้นประแนวตั้ง (`stroke-dasharray`) ลงมาตามความสูงรวมของทุก packet
2. **Time-Sloped Propagation Arrows**:
   - แทนที่จะวาดลูกศรแนวนอนตรง (`y1 === y2`) ให้ใช้ **diagonal arrow (`y2 = y1 + propagationDelayPx`)** เพื่อสื่อความจริงทางฟิสิกส์ว่าข้อมูลใช้เวลาเดินทางข้ามเครือข่าย (propagation delay) `[Observed]`
   - รองรับสัญลักษณ์ lock icon บนเส้นข้อความที่เข้ารหัส (`encrypted: true`) และสีแยกประเภทโปรโตคอล/สถานะ (`lost: true` หยุดกลางคันพร้อมเครื่องหมาย `×`) `[Observed]` `[Inferred]`
3. **State Milestone Pill Badges**:
   - แทรก pill badge กึ่งกลางบน lifeline เมื่อเกิดการเปลี่ยน state สำคัญ (เช่น `SHARED SECRET COMPUTED` ใน TLS, `ESTABLISHED` ใน TCP) `[Observed]`
4. **2-Way Sync กับ Packet Flow Log**:
   - ทุก arrow และ table row ผูก `data-packet-id` ตรงกัน; เมื่อ playback เดินหน้า แถวในตารางเปลี่ยน `data-shown="0"` → `"1"` พร้อม auto-scroll ใน `.seq-scroll` และตาราง log เพื่อให้ packet ล่าสุดอยู่ในสายตา `[Observed]` `[Inferred]`

---

## 5. Byte-Level Packet Inspector & Protocol Frame Dissector

เมื่อคลิก packet ใดๆ ใน **Packet Flow Table** หรือ **Sequence View** บน `protocol-explorer` พื้นที่ Stage กลางจะเปิด **Packet Inspector Panel** เพื่อผ่าโครงสร้าง encapsulation ในระดับไบต์ `[Observed]`

### โครงสร้าง 3 ส่วนที่ซิงค์กัน 1:1 `[Observed]` `[Inferred]`
1. **Stacked Proportional Layer Bar (`.ins-bar`)**:
   - แสดงแถบแนวนอนแบ่งสัดส่วนความกว้างตาม `byteLength` ของแต่ละชั้น (เช่น `Ethernet II 14B` | `IPv4 20B` | `TCP 32B` | `TLS 180B`) ใช้สีประจำ layer
2. **Decoded Field Tree (`.ins-tree`)**:
   - แสดงโครงสร้างแบบพับ/กางได้ราย layer และราย field (เช่น Source Port, Destination Port, Sequence Number, Flags, Checksum)
   - ติด badge `E.G.` สำหรับค่าตัวอย่างที่สมมติขึ้นในแล็บ และใช้สัญลักษณ์ `··` แทน byte ที่เป็น payload สุ่มหรือข้อมูลเข้ารหัส `[Observed]`
3. **Hex + ASCII Dump Table (`.ins-hex`)**:
   - แสดงตาราง 16 bytes ต่อแถว (Offset | Hex Bytes | ASCII) โดยระบายสีพื้นหลังตาม layer และไฮไลต์ช่วง `[byteOffset, byteOffset + byteLength)` เมื่อผู้ใช้ hover หรือเลือก field ใน `.ins-tree` `[Observed]` `[Inferred]`

### กฎความถูกต้องของ Schema (Schema Integrity) `[Inferred]`
- ใช้ค่า IP ที่สงวนไว้สำหรับเอกสาร/ตัวอย่างตาม **RFC 5737** (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`) หรือ private IP (`192.168.1.x`) ร่วมกับโครงสร้าง header จาก **IETF RFCs** (RFC 9293 TCP, RFC 9110 HTTP, RFC 8446 TLS 1.3) `[Inferred]`
- เขียน unit test ตรวจสอบเสมอว่า:
  `sum(layers.map(l => l.byteLength)) === frame.bytes.length`
  และทุก field ภายใน layer ต้องไม่ overlap ช่วง bit/byte เกินขอบเขตของ layer นั้น `[Inferred]`

---

## 6. ตารางสรุปความเชื่อมั่นของข้อมูลใน Reference

| หัวข้อ | ระดับความมั่นใจ | ที่มาในคลังวิเคราะห์ |
|---|---|---|
| Master SVG 929 nodes, Dual-View `NETWORK`/`SEQUENCE`, Byte Inspector, `rAF` + WAAPI + `ViewTransition` | `[Observed]` | [`protocol-explorer.md`](../../../../docs/interactive-learning-analysis/sites/protocol-explorer.md) |
| 6-Layer SVG, 9 Primitives, Consistent Hashing Ring, Collision Solver (`cardClear`/`layoutOf`), Hash Routing | `[Observed]` | [`designed-to-scale.md`](../../../../docs/interactive-learning-analysis/sites/designed-to-scale.md) |
| สมการ Isometric projection, Polyline `t ∈ [0..1]` algorithm, `cardClear` candidate scoring, Byte parity test | `[Inferred]` | สังเคราะห์จากโครงสร้าง DOM/bundle ในรายงานทั้งสอง |
| พฤติกรรมเฉพาะของโปรโตคอล/บทเรียนที่ไม่ได้เปิดเรนเดอร์จริง (อีก ~37 โปรโตคอล และ ~37 บทเรียน) | `[Unknown]` | ส่วน `Unknowns` ท้ายรายงานทั้งสองฉบับ |
