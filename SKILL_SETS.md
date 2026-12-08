# Skill Sets — คู่มือเลือกชุดสกิลแบบประหยัดพื้นที่และ Context

ไม่ต้องขนสกิลทั้งหมดไปทุกโปรเจกต์ เลือกเฉพาะ **Preset (2–5 ตัวหลัก)** ที่ตรงกับงาน แล้วเติม **Add-on** เฉพาะสิ่งที่ต้องใช้จริง เพื่อลดขนาด Context ของ Agent และประหยัดพื้นที่โปรเจกต์

---

## 1. เลือกชุดตามประเภทโปรเจกต์ (7 Presets)

| Preset | เหมาะกับงานแบบไหน | สกิลที่ได้ในชุด | จำนวน |
|---|---|---|---:|
| **`web-ui`** | สร้างหน้าเว็บ, App UI, Dashboard ที่สวยและคลีน | `design-library`, `ui-ux-pro-max`, `unslop-ui`, `deslop` | 4 |
| **`3d-lab`** | จำลอง 3D เชิงกลไก/อุปกรณ์, Cutaway, Virtual Bar/Lab | `viz-3d-and-mechanical`, `threejs-fundamentals`, `threejs-animation`, `threejs-shaders`, `assets-and-resources` | 5 |
| **`scrollytelling`** | เว็บเล่าเรื่องตาม Scroll, 3D Product Story, Portfolio | `build-threejs-scroll-worlds`, `threejs-fundamentals`, `gsap-core`, `gsap-scrolltrigger` | 4 |
| **`slides-diagrams`** | สร้างสไลด์ HTML และแผนภาพ/ชาร์ต Interactive | `slides`, `architecture-diagram`, `diagram-design`, `unslop-ui` | 4 |
| **`interactive-course`** | แพลตฟอร์มบทเรียนโต้ตอบที่มีหลายบท/หลายโหมด | `interactive-learning-router`, `lesson-architecture`, `ui-elements-and-design-system`, `assets-and-resources` | 4 |
| **`writing-thai`** | เขียน/ปรับสำนวนภาษาไทยและเอกสารให้เป็นธรรมชาติ | `thai-natural-writing`, `unslop` | 2 |
| **`vscode-ext`** | พัฒนา VS Code Extension | `vscode-extension-creator`, `deslop`, `unslop` | 3 |

---

## 2. Add-ons เสริม (เลือกใส่เพิ่มเฉพาะที่ต้องใช้)

| Add-on | ใช้เมื่อไหร่ | สกิลที่เพิ่มให้ |
|---|---|---|
| **`+thai`** | เว็บ/แอปมีข้อความ UI หรือคำอธิบายภาษาไทย | `thai-natural-writing` |
| **`+gsap`** | ต้องการแอนิเมชัน SVG/DOM หรือ Scroll Timeline | `gsap-core`, `gsap-scrolltrigger` |
| **`+clean`** | อยากได้ตัวเก็บกวาด UI, โค้ด, และข้อความ AI | `unslop-ui`, `deslop`, `unslop` |
| **`+design`** | ต้องการคลัง `DESIGN.md` หรือดูดสไตล์จากเว็บอื่น | `design-library`, `stitch-extract-design-md`, `ui-ux-pro-max` |
| **`+ui-kit`** | ต้องการ Layout แบ่งจอ, Playback bar, Callout Pins | `ui-elements-and-design-system` |
| **`+algo`** | บทเรียน Algorithm, Data Structure, SQL Trace | `viz-algorithm-and-data` |
| **`+circuits`** | บทเรียนวงจรไฟฟ้า, Schematic, Arduino | `viz-circuits-and-hardware` |
| **`+network`** | บทเรียน Network, Protocol, System Design | `viz-network-and-systems` |
| **`+outdoor`** | คู่มือภาคสนาม, แผนที่ Canvas2D, Explore Gallery | `viz-outdoor-and-procedural` |

*(สำหรับสกิลสายจัดการสกิลอย่าง `find-or-create-skill` และ `skill-creator` แนะนำให้ติดตั้งระดับ Global หรือใช้จาก repo นี้โดยตรง)*

---

## 3. วิธีติดตั้งเข้าโปรเจกต์ปลายทาง (คำสั่งเดียวจบ)

ใช้สคริปต์ [`scripts/use-skill-set.sh`](scripts/use-skill-set.sh) ได้เลย รองรับ 2 โหมด

- **โหมด Copy (ค่าเริ่มต้น):** ก๊อปไฟล์ไปไว้ใน `<target>/.agents/skills/` เหมาะกับโปรเจกต์ที่ต้องการความสมบูรณ์ในตัวและ push Git ให้ทีมใช้ต่อ
- **โหมด Symlink (`--link`):** สร้าง `ln -s` ชี้กลับมาที่ repo นี้ **ประหยัดพื้นที่ดิสก์ 100%** และเมื่ออัปเดตสกิลใน repo นี้ โปรเจกต์ปลายทางได้อัปเดตตามทันที

```bash
# 1. ดูรายชื่อ Preset และ Add-on ทั้งหมด
./scripts/use-skill-set.sh --list

# 2. ลองเช็กก่อนทำจริง (--dry-run)
./scripts/use-skill-set.sh 3d-lab +ui-kit +thai --dry-run ~/Desktop/virtual-coffee-bar

# 3. Copy เข้าโปรเจกต์ปลายทาง
./scripts/use-skill-set.sh web-ui +thai ~/Desktop/my-web-app

# 4. Symlink แบบประหยัดพื้นที่ดิสก์ (แนะนำสำหรับโปรเจกต์ส่วนตัวบนเครื่องเดียวกัน)
./scripts/use-skill-set.sh slides-diagrams --link ~/Desktop/my-deck

# 5. ผสมหลายชุดหรือระบุชื่อ skill เดี่ยวเพิ่มเติมได้
./scripts/use-skill-set.sh interactive-course +network +thai --link ~/Desktop/net-course
```

### ตัวอย่างสูตรผสมยอดนิยม
- **Virtual Coffee Bar (3D + 2D + ภาษาไทย):** `3d-lab +ui-kit +thai lesson-architecture`
- **Pitch Deck + Interactive Flow:** `slides-diagrams`
- **Landing Page สวยๆ + Scroll Animation:** `web-ui +gsap`
