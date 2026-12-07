---
name: interactive-learning-router
description: >-
  ตัวกลางจำแนกงานและเลือกชุด Agent Skill สำหรับสร้างหรือวางแผนเว็บสอนแบบ
  interactive (ทั้ง Builder และ Reference): เลือกระหว่างโครงสร้างบทเรียน,
  visualize algorithm/SQL, ฉาก 3D กลไก/เครื่องยนต์, วงจรไฟฟ้า/Arduino,
  network protocol/system design, คู่มือภาคปฏิบัติ, UI elements, หรือ
  checklist เตรียม resource/asset ใช้เมื่อผู้ใช้พูดถึง เว็บสอน,
  interactive lesson, บทเรียนเชิงโต้ตอบ, visualize algorithm, อธิบายวงจร,
  โมเดล 3D, หรือขอดูแนวทางจากเว็บต้นแบบทั้ง 10 แห่ง
---

# Interactive Learning Router

ตัวกลางสำหรับ **จำแนกโจทย์ → เลือก Sub-skill ที่ตรงหมวด (1–3 ตัว) → ส่งต่อ** โดยไม่ทำซ้ำรายละเอียดเชิงลึกของแต่ละหมวด

## เมื่อไหร่ควรใช้ / ไม่ควรใช้

- **ควรใช้เมื่อ:** ผู้ใช้ต้องการสร้างเว็บสอน interactive ใหม่, ออกแบบ visualization ทางการศึกษา, เช็กว่าต้องเตรียม asset/library อะไรก่อนเริ่มงาน, หรืออ้างอิงแนวทางจากเว็บต้นแบบ 10 แห่ง
- **ไม่ควรใช้เมื่อ:** งานเว็บทั่วไปที่ไม่ใช่การสอนเชิงโต้ตอบ (เช่น e-commerce, landing page ขายของ, CRUD dashboard ทั่วไป)

## ขั้นตอนทำงาน

1. **จำแนกเป้าหมายของผู้ใช้**:
   - ต้องการ **สร้างใหม่ (Builder)** หรือ **ศึกษาแนวทาง/เตรียมทรัพยากร (Reference)**
   - ระบุโดเมนเนื้อหา: Algorithm/SQL, 3D/กลไก, วงจร/Arduino, Network/Systems, คู่มือภาคสนาม/Procedural, หรือ UI/โครงสร้างบทเรียน
2. **เปิดคู่มือตัดสินใจ**: อ่าน [references/decision-guide.md](references/decision-guide.md) เพื่อจับคู่โจทย์กับ Sub-skill 1–3 ตัวที่ต้องใช้ร่วมกัน
3. **เลือก Site Card อ้างอิง (ถ้าต้องการต้นแบบ)**: เปิดอ่านการ์ดสรุปใน `references/site-cards/<slug>.md` (10 เว็บต้นแบบ) เพื่อดูรูปแบบ UI, tech stack และข้อจำกัดของแนวนั้น
4. **ส่งต่อให้ Sub-skill ทำงาน**: โหลด `SKILL.md` (และ `README.md` กรณีสรุป resource ให้ผู้ใช้) ของ Sub-skill ที่เลือกจากโฟลเดอร์พี่น้องภายใต้ `../<sub-skill-name>/`
   - โครงสร้างบทเรียน/routing/i18n → `lesson-architecture`
   - Algorithm / SQL trace → `viz-algorithm-and-data`
   - 3D กลไก / เครื่องยนต์ / รถสำรวจ → `viz-3d-and-mechanical`
   - วงจรไฟฟ้า / Breadboard / Arduino → `viz-circuits-and-hardware`
   - Network protocol / System scaling → `viz-network-and-systems`
   - คู่มือภาคสนาม / Step-by-step + Explore + Terrain → `viz-outdoor-and-procedural`
   - UI Elements / Workbench / Design Tokens → `ui-elements-and-design-system`
   - เตรียม Resource / Procedural Fallback / Budget → `assets-and-resources`
5. **กรณีวิเคราะห์เว็บสอนแห่งใหม่**: ทำตาม [references/analyze-new-site-playbook.md](references/analyze-new-site-playbook.md)

## สิ่งที่ต้องเตรียม

- ไฟล์ [references/decision-guide.md](references/decision-guide.md) และ [references/site-cards/](references/site-cards/byte-sized-algorithms.md)
- ชื่อโฟลเดอร์ของทั้ง 8 Sub-skills ที่ติดตั้งอยู่ระดับเดียวกันใน `skills/`
- หากต้องการสร้างโปรเจกต์ตามสูตรผสม แนะนำให้เปิด `assets-and-resources` เพื่อเช็ก pre-flight checklist ก่อนลงมือเขียนโค้ด

## ข้อผิดพลาดที่พบบ่อย

- **โหลดทุก Sub-skill พร้อมกันโดยไม่จำแนก:** ทำให้ context บวมเกินจำเป็น ควรเลือกเฉพาะ 1–3 ตัวที่ตรงโจทย์
- **ข้าม `assets-and-resources` เมื่อทำงาน 3D/เสียง:** ทำให้สับสนเรื่องไฟล์ `.glb`/WebGL2/WebAudio fallback
- **สับสนระหว่างสาย Isometric SVG กับ WebGL 3D:** Algorithm/SQL/Network ใน 10 เว็บต้นแบบใช้ SVG+DOM เป็นหลัก (เร็วกว่า, ไม่ต้องพึ่ง GPU), ส่วนกลไก/วงจร/ภาคสนามใช้ Three.js procedural

## เกณฑ์ตรวจว่างานเสร็จ

- [ ] จำแนกโจทย์ชัดเจนและระบุ Sub-skill เป้าหมายได้แม่นยำ 1–3 ตัว
- [ ] ชี้แหล่งอ้างอิง Site Card หรือ Playbook ได้ถูกต้องโดยไม่คัดลอกเนื้อหา/โค้ดต้นฉบับ
- [ ] หากงานเกี่ยวข้องกับ asset ภายนอก ได้แจ้ง checklist หรือส่งต่อ `assets-and-resources` เรียบร้อยแล้ว
