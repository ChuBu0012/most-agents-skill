# Interactive Learning Router

## 1. มันคืออะไร

**Interactive Learning Router** เป็น Skill ตัวหลักสำหรับช่วยจำแนกความต้องการสร้างเว็บสอนแบบ interactive และพาไปหา Sub-skill ที่ตรงหมวดที่สุด (ทั้งสาย Builder สำหรับสร้างจริง และ Reference สำหรับดูแบบอย่างและเตรียม resource) โดยอิงจากการวิเคราะห์เว็บสอน interactive จริง 10 แห่ง

---

## 2. เหมาะกับงานแบบไหน / ไม่เหมาะกับงานแบบไหน

- **เหมาะกับงาน:**
  - เริ่มต้นโปรเจกต์เว็บสอนเชิงโต้ตอบใหม่แล้วยังไม่แน่ใจว่าควรใช้สถาปัตยกรรมหรือ renderer แบบใด (SVG vs Three.js)
  - ต้องการจับคู่ Sub-skill หลายหมวดมาผสมกัน (เช่น Algorithm + UI Workbench + Lesson Schema)
  - ต้องการวิเคราะห์เว็บสอน interactive ใหม่ด้วยมาตรฐานเดียวกัน
- **ไม่เหมาะกับงาน:**
  - เว็บทั่วไปที่ไม่ใช่การเรียนรู้เชิงโต้ตอบ (เช่น บล็อก, landing page สินค้า, admin CRUD)
  - งานเฉพาะทางที่รู้ชัดอยู่แล้วว่าต้องการแค่หมวดเดียว (สามารถเปิด README ของ Sub-skill นั้นได้ทันที)

---

## 3. ตัวอย่างคำสั่งที่ใช้เรียก

```text
ช่วยวางแผนและสร้างเว็บสอน interactive อธิบายการทำงานของ sorting algorithm แบบมีปุ่ม step-by-step และ pseudocode sync
```

```text
อยากทำหน้าเว็บสอนวงจร LED กับตัวต้านทานแบบ interactive โดยไม่มีไฟล์โมเดล 3D ต้องเตรียมอะไรบ้าง และควรใช้สถาปัตยกรรมแบบไหน
```

```text
ช่วยวิเคราะห์เว็บสอน interactive จาก URL นี้ด้วย workflow มาตรฐาน และสรุปออกมาเป็น site card 1 หน้า
```

---

## 4. ต้องเตรียมอะไรก่อน

| หมวดงาน | Asset / ไลบรารีที่แนะนำ | ข้อกำหนด Browser | ทางเลือกทดแทนเมื่อไม่มีของจริง |
|---|---|---|---|
| **2D / Isometric (Algorithm, SQL, Network)** | Vite + Vanilla TS / Custom SVG / WAAPI | เบราว์เซอร์สมัยใหม่ทั่วไป (ไม่ต้องใช้ GPU) | ใช้ Procedural SVG + Trace JSON แทน WASM engine (`sql.js`) หรือ Monaco |
| **3D / Mechanical / Circuits / Field** | Three.js + Procedural Geometry + `CanvasTexture` | WebGL2 (และ Web Audio API หากมีเสียง) | สร้างโมเดลจาก Primitive Shapes (`Box`, `Cylinder`, `Lathe`, `Extrude`) แทน `.glb`/`.gltf` และเตรียม `.no-webgl` fallback |
| **ระบบบทเรียน & UI** | `localStorage`, URL routing, Fonts (`Inter`, `JetBrains Mono` / system fallback) | `prefers-reduced-motion`, `light-dark()` | ใช้ system sans/monospace fonts และ inline SVG icons แทนไอคอนแพ็กใหญ่ |

ดูตารางละเอียดและ Checklist เต็มได้ที่ [assets-and-resources](../assets-and-resources/README.md)

---

## 5. ผลลัพธ์ที่จะได้

1. การจำแนกโจทย์พร้อมรายชื่อ Sub-skill 1–3 ตัวที่ควรใช้ร่วมกัน
2. แนวทางเลือก Renderer, Routing และ State Management ที่ตรงกับโดเมนเนื้อหา
3. การ์ดอ้างอิงจากเว็บต้นแบบ ([references/site-cards/](references/site-cards/byte-sized-algorithms.md)) และ Checklist ทรัพยากรที่ต้องเตรียมก่อนลงมือ

---

## 6. Visualization และ Element ในหมวดนี้ (ตารางตัดสินใจ)

| ถ้างานของคุณคือ... | ใช้ Sub-skill หลัก | เสริมด้วย | เว็บต้นแบบอ้างอิง |
|---|---|---|---|
| สอน **Algorithm / Data Structure / SQL Query** | [viz-algorithm-and-data](../viz-algorithm-and-data/README.md) | `lesson-architecture`, `ui-elements-and-design-system` | [byte-sized-algorithms](https://byte-sized-algorithms.vercel.app/), [well-structured-queries](https://well-structured-queries.vercel.app/) |
| สอน **กลไก 3D / เครื่องยนต์ / Exploded View / รถสำรวจ** | [viz-3d-and-mechanical](../viz-3d-and-mechanical/README.md) | `assets-and-resources`, `ui-elements-and-design-system` | [spark-to-wheels](https://spark-to-wheels.vercel.app/), [fable-rover](https://fable-rover.vercel.app/) |
| สอน **วงจรไฟฟ้า / LED / Breadboard / Arduino** | [viz-circuits-and-hardware](../viz-circuits-and-hardware/README.md) | `assets-and-resources`, `lesson-architecture` | [electronics-101](https://electronics-101-six.vercel.app/), [learn-arduino](https://learn-arduino-red.vercel.app/), [how-its-wired](https://how-its-wired.vercel.app/) |
| สอน **Network Protocol / Distributed System / Scaling** | [viz-network-and-systems](../viz-network-and-systems/README.md) | `lesson-architecture`, `ui-elements-and-design-system` | [protocol-explorer](https://protocol-explorer-alpha.vercel.app/), [designed-to-scale](https://designed-to-scale.vercel.app/) |
| สอน **คู่มือภาคปฏิบัติ / ภาคสนาม / Terrain + Explore** | [viz-outdoor-and-procedural](../viz-outdoor-and-procedural/README.md) | `lesson-architecture`, `assets-and-resources` | [backcountry-101](https://backcountry-101.vercel.app/?lesson=fire) |
| ออกแบบ **โครงสร้างบทเรียน / Routing / i18n / Schema** | [lesson-architecture](../lesson-architecture/README.md) | `ui-elements-and-design-system` | ทั้ง 10 เว็บต้นแบบ |
| ออกแบบ **Workbench UI / Step Bar / Tokens / A11y** | [ui-elements-and-design-system](../ui-elements-and-design-system/README.md) | `lesson-architecture` | ทั้ง 10 เว็บต้นแบบ |
| ตรวจ **Resource / GLB Fallback / Browser Gate / Bundle** | [assets-and-resources](../assets-and-resources/README.md) | Sub-skill ตามประเภทภาพ | ทั้ง 10 เว็บต้นแบบ |

---

## 7. ข้อจำกัดและความมั่นใจของข้อมูล

- **สิ่งที่ยืนยันแล้ว (`[Observed]`):** ทั้ง 10 เว็บต้นแบบใช้สถาปัตยกรรม Zero-Framework (Vanilla JS/TS + Vite + LightningCSS), ไม่มีไฟล์ `.glb`/`.gltf` ภายนอก, ไม่มี WASM engine (`sql.js`/`avr8js`), และไม่ใช้ Monaco/CodeMirror
- **จุดที่เป็น `[Inferred]` / `[Unknown]`:**
  - ใน 10 เว็บที่ตรวจ พบปุ่มโหมด `"coming soon"` ใน 3 เว็บ (`Practice`, `Challenges`, `Cheatsheets`, `Design Lab`) จึงยัง `[Unknown]` ว่าสถาปัตยกรรมโหมดฝึกหัดในอนาคตจะใช้เครื่องมือใด
  - บทเรียนย่อยปลายทางและไฟล์แปลภาษาทั้งหมดไม่ได้ถูกเปิด render ครบ 100% เพื่อหลีกเลี่ยงการยิงเว็บหนัก และไม่ปรากฏชื่อผู้สร้างของ `fable-rover` ชัดเจนใน bundle (`[Unknown]`)
  - รายละเอียดข้อจำกัดทั้งหมดดูได้ที่ [gaps-and-conflicts.md](../../../docs/interactive-learning-analysis/synthesis/gaps-and-conflicts.md)
