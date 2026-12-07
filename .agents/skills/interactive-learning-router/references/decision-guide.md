# Decision Guide: จำแนกงานและเลือก Sub-skill

คู่มือจับคู่ความต้องการของผู้ใช้กับชุด Sub-skill ทั้ง 8 หมวด (อ้างอิงจากผลสังเคราะห์ 10 เว็บ `[Observed]`)

---

## 1. ตารางจำแนกงานหลัก (Single & Multi-Skill Routing)

| คำขอ / ประเภทบทเรียนที่ต้องการสร้าง | Sub-skill หลัก (Visualization/Core) | Sub-skill เสริมที่แนะนำประกอบคู่กัน | เว็บต้นแบบอ้างอิง |
|---|---|---|---|
| สอน **Algorithm, Data Structure, Sorting, Graph, Big-O** | `viz-algorithm-and-data` | `lesson-architecture`, `ui-elements-and-design-system` | [byte-sized-algorithms](site-cards/byte-sized-algorithms.md) |
| สอน **SQL, Query Execution, Joins, B-Tree, Query Planner** | `viz-algorithm-and-data` | `lesson-architecture`, `ui-elements-and-design-system` | [well-structured-queries](site-cards/well-structured-queries.md) |
| สอน **ระบบกลไก, เครื่องยนต์, Exploded View, รถ/หุ่นยนต์ 3D** | `viz-3d-and-mechanical` | `assets-and-resources`, `ui-elements-and-design-system` | [spark-to-wheels](site-cards/spark-to-wheels.md), [fable-rover](site-cards/fable-rover.md) |
| สอน **วงจรไฟฟ้า, LED + ตัวต้านทาน, Breadboard, Arduino, Embedded** | `viz-circuits-and-hardware` | `assets-and-resources`, `lesson-architecture`, `ui-elements-and-design-system` | [electronics-101](site-cards/electronics-101.md), [learn-arduino](site-cards/learn-arduino.md), [how-its-wired](site-cards/how-its-wired.md) |
| สอน **Network Protocol (TCP/TLS/HTTP), Distributed System, Scaling** | `viz-network-and-systems` | `lesson-architecture`, `ui-elements-and-design-system` | [protocol-explorer](site-cards/protocol-explorer.md), [designed-to-scale](site-cards/designed-to-scale.md) |
| สอน **ทักษะภาคปฏิบัติ, How-to ทีละขั้น, คู่มือภาคสนาม, แผนที่ภูมิประเทศ** | `viz-outdoor-and-procedural` | `lesson-architecture`, `assets-and-resources`, `ui-elements-and-design-system` | [backcountry-101](site-cards/backcountry-101.md) |
| ออกแบบเฉพาะ **โครงสร้างบทเรียน, Routing, Progress, Schema, i18n** | `lesson-architecture` | `ui-elements-and-design-system` | ทุกเว็บในชุด 10 แห่ง |
| ออกแบบเฉพาะ **Layout 2–3 คอลัมน์, Playback Bar, Design Tokens, Accessibility** | `ui-elements-and-design-system` | `lesson-architecture` | ทุกเว็บในชุด 10 แห่ง |
| วางแผน **Resource / Asset / GLB Fallback / Browser Gate / Bundle Budget** | `assets-and-resources` | Sub-skill ตามหมวดภาพที่จะสร้าง | ทุกเว็บในชุด 10 แห่ง |

---

## 2. สูตรผสม Sub-skill สำหรับโปรเจกต์เต็มรูปแบบ (Composition Recipes)

### สูตร A: เว็บสอน Algorithm / SQL (2D/2.5D เบา โหลดไว)
1. เริ่มจาก `lesson-architecture` เพื่อออกแบบ schema บทเรียน (`step-through`) และ routing
2. ใช้ `viz-algorithm-and-data` สร้าง Step Trace Engine + SVG/DOM Diff renderer
3. เสริม `ui-elements-and-design-system` สำหรับ Dual-pane workbench, step bar และ keyboard shortcut (`←`/`→`/`Space`)

### สูตร B: เว็บสอน 3D กลไก / วงจร / Arduino (ไม่มีไฟล์โมเดล `.glb`)
1. เริ่มจาก `assets-and-resources` เพื่อกำหนด fallback เป็น Procedural Geometry + `CanvasTexture` และตรวจ browser gate (`.no-webgl` / preloader timeout)
2. เลือก `viz-3d-and-mechanical` (กลไก/เครื่องยนต์/ยานพาหนะ) หรือ `viz-circuits-and-hardware` (วงจร/Arduino/Web Audio)
3. ใช้ `lesson-architecture` จัดกลุ่มบทเรียน + inline `[data-param]`
4. ใช้ `ui-elements-and-design-system` จัด Dual-pane stage + Callout leader lines + Inspector tabs

### สูตร C: เว็บสอน System Architecture / Network Protocol
1. ใช้ `viz-network-and-systems` สร้าง Isometric SVG topology + rAF packet loop + Sequence toggle
2. ใช้ `lesson-architecture` และ `ui-elements-and-design-system` สำหรับ 3-column workbench, Legend bar และ State readout

---

## 3. กฎตัดตัวเลือกเมื่อผู้ใช้ถามเฉพาะจุด
- ถ้าผู้ใช้ถาม **"ต้องเตรียมอะไรบ้าง"** → ส่ง `assets-and-resources` ร่วมกับ sub-skill เฉพาะทาง 1 ตัวเสมอ
- ถ้าผู้ใช้ถาม **"ไม่มีไฟล์โมเดล 3D ทำอย่างไร"** → ส่ง `viz-3d-and-mechanical` + `assets-and-resources`
- ถ้าผู้ใช้ส่ง **URL เว็บสอนใหม่** มาให้วิเคราะห์ → ทำตาม [analyze-new-site-playbook.md](analyze-new-site-playbook.md)
