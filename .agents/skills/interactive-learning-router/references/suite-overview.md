# ชุด Agent Skills สำหรับสร้างและอ้างอิงเว็บสอนแบบ Interactive

> **อ่านหน้านี้ภายใน 2 นาที** เพื่อเลือก Skill ที่ตรงกับงานของคุณ ทั้งโหมด **Builder** (ให้ Agent ลงมือสร้าง) และโหมด **Reference** (เช็กว่าต้องเตรียม asset/stack/UI อะไรบ้าง) โดยสังเคราะห์จากหลักฐานจริงของเว็บสอน interactive 10 แห่ง

---

## 1. ตารางตัดสินใจเร็ว: ถ้างานของคุณคือ ___ → ใช้ Skill ___

| ถ้างานของคุณคือ... | ใช้ Skill นี้ | เสริมด้วย (ถ้ามี) | แรงบันดาลใจจากเว็บต้นแบบ |
|---|---|---|---|
| **ยังเลือกไม่ถูก / ทำเว็บครบทั้งระบบ** | [interactive-learning-router](../../interactive-learning-router/README.md) | Router จะเลือก 1–3 ตัวล่างให้อัตโนมัติ | ทั้ง 10 เว็บ |
| **สอน Algorithm, Data Structure, Sorting, SQL Query** | [viz-algorithm-and-data](../../viz-algorithm-and-data/README.md) | `lesson-architecture`, `ui-elements-and-design-system` | [byte-sized-algorithms](https://byte-sized-algorithms.vercel.app/), [well-structured-queries](https://well-structured-queries.vercel.app/) |
| **ฉาก 3D กลไก, เครื่องยนต์, Exploded View, ยานสำรวจ** | [viz-3d-and-mechanical](../../viz-3d-and-mechanical/README.md) | `assets-and-resources`, `ui-elements-and-design-system` | [spark-to-wheels](https://spark-to-wheels.vercel.app/), [fable-rover](https://fable-rover.vercel.app/) |
| **วงจรไฟฟ้า, LED + ตัวต้านทาน, Breadboard, Arduino** | [viz-circuits-and-hardware](../../viz-circuits-and-hardware/README.md) | `assets-and-resources`, `lesson-architecture` | [electronics-101](https://electronics-101-six.vercel.app/), [learn-arduino](https://learn-arduino-red.vercel.app/), [how-its-wired](https://how-its-wired.vercel.app/) |
| **Network Protocol (TCP/TLS/HTTP), Distributed System, Scaling** | [viz-network-and-systems](../../viz-network-and-systems/README.md) | `lesson-architecture`, `ui-elements-and-design-system` | [protocol-explorer](https://protocol-explorer-alpha.vercel.app/), [designed-to-scale](https://designed-to-scale.vercel.app/) |
| **ทักษะภาคปฏิบัติ, How-to ทีละขั้น, คู่มือภาคสนาม, Terrain** | [viz-outdoor-and-procedural](../../viz-outdoor-and-procedural/README.md) | `lesson-architecture`, `assets-and-resources` | [backcountry-101](https://backcountry-101.vercel.app/?lesson=fire) |
| **โครงสร้างบทเรียน, Content Schema, Routing, Progress, i18n** | [lesson-architecture](../../lesson-architecture/README.md) | `ui-elements-and-design-system` | ทั้ง 10 เว็บ |
| **UI Elements, Dual-Pane Workbench, Playback Bar, Design Tokens** | [ui-elements-and-design-system](../../ui-elements-and-design-system/README.md) | `lesson-architecture` | ทั้ง 10 เว็บ |
| **ตรวจ Resource, ไม่มีโมเดล `.glb`, Browser Gate, Bundle Budget** | [assets-and-resources](../../assets-and-resources/README.md) | Sub-skill เฉพาะทางตามหมวดภาพ | ทั้ง 10 เว็บ |

---

## 2. ตาราง Resource รวมทุกหมวด (ต้องเตรียมอะไรก่อนลงมือ?)

จากการวิเคราะห์เว็บต้นแบบทั้ง 10 แห่ง (`[Observed]`): **0 จาก 10 เว็บใช้ `.glb`/`.gltf`, WASM engine (`sql.js`/`avr8js`), Web Workers, หรือ API Key** — ทุกเว็บเลือกใช้ **Procedural Geometry/SVG + Precomputed/Behavioral State** เพื่อให้โหลดเร็วและทำงานในเบราว์เซอร์ได้ทันที

| หมวด Skill | ไลบรารี / Engine หลัก | Assets ภายนอกที่ต้องเตรียม | ข้อกำหนด Browser | วิธีทดแทนเมื่อไม่มี Asset จริง |
|---|---|---|---|---|
| `lesson-architecture` | Vanilla TS / Router (`Hash` หรือ `URLSearchParams`) | ไฟล์ JSON/TS schema บทเรียน, คำแปล i18n (ถ้ามีหลายภาษา) | `localStorage` | ใช้ array object ฝั่ง client แทน CMS/DB ภายนอก |
| `viz-algorithm-and-data` | Custom Trace Engine + SVG / DOM + WAAPI | ชุดข้อมูลตัวอย่าง (arrays, graphs, SQL tables), ฟอนต์ Mono | Modern DOM + WAAPI | สร้างข้อมูลสังเคราะห์ + custom syntax highlighter แทน WASM/Monaco |
| `viz-3d-and-mechanical` | Three.js (WebGL2) + GLSL / Ink-Outline shaders | *ไม่จำเป็นต้องมี `.glb`* (ถ้ามีควร `< 2 MB` ต่อโมเดล) | WebGL2 + `.no-webgl` fallback | ประกอบโมเดลจาก Primitive Shapes (`Box`, `Cylinder`, `Lathe`) + `CanvasTexture` |
| `viz-circuits-and-hardware` | Three.js (`InstancedMesh`) + SVG Schematic + Transient Solver | ฟอนต์ Mono, ข้อมูล pinout/ตารางค่าตัวต้านทาน | WebGL2 + Web Audio API (ถ้ามีเสียง) | ใช้ Behavioral State Machine แทน `avr8js` WASM และใช้ `OscillatorNode` แทนไฟล์ `.mp3` |
| `viz-network-and-systems` | Custom Isometric SVG + `requestAnimationFrame` packet loop | โครงสร้าง node/edge topology และสเปก field ของ packet | Modern SVG + rAF | ใช้ SVG primitives 9 ชนิด + collision-aware auto-layout |
| `viz-outdoor-and-procedural` | Three.js Ink-Outline + Canvas2D Terrain + `MessageChannel` | *ไม่จำเป็นต้องมี Mapbox API* | WebGL2 + Canvas2D | สร้าง contour map บน Canvas2D และแบ่ง world chunk โหลดทีละบท |
| `ui-elements-and-design-system` | CSS Custom Properties (`light-dark()`, OKLCH) + ARIA | Google Fonts (`Inter`, `JetBrains Mono`) หรือ system fonts | `prefers-reduced-motion` | ใช้ inline SVG icons และ system UI/monospace fallback |
| `assets-and-resources` | `scripts/check-assets.mjs` (Node.js) | ตารางสรุป asset budget และ fallback plan | ตรวจ COOP/COEP (เฉพาะถ้าใช้ WASM threads) | ใช้ Procedural Geometry, `CanvasTexture`, Synthetic Data ครบชุด |

---

## 3. สารบัญ Skill ทั้งหมดในชุดนี้

- **ตัวหลัก (Router):**
  - [interactive-learning-router](../../interactive-learning-router/README.md) — ตัวกลางจำแนกงาน, [decision-guide](../../interactive-learning-router/references/decision-guide.md), [10 Site Cards](../../interactive-learning-router/references/site-cards/byte-sized-algorithms.md), และ [Playbook วิเคราะห์เว็บใหม่](../../interactive-learning-router/references/analyze-new-site-playbook.md)
- **Sub-skills หมวดสถาปัตยกรรม ระบบ และทรัพยากร:**
  - [lesson-architecture](../../lesson-architecture/README.md) — โครงสร้างบทเรียน, Routing, Progress, Schema + `scripts/validate-lesson.mjs`
  - [ui-elements-and-design-system](../../ui-elements-and-design-system/README.md) — Workbench layout, Step bar, Callout pins, Design tokens CSS
  - [assets-and-resources](../../assets-and-resources/README.md) — Pre-flight checklist, Procedural fallbacks, WebGL/Audio gates + `scripts/check-assets.mjs`
- **Sub-skills หมวด Visualization เฉพาะทาง:**
  - [viz-algorithm-and-data](../../viz-algorithm-and-data/README.md) — Step-through trace, 2.5D Isometric SVG, SQL/Pseudocode sync
  - [viz-3d-and-mechanical](../../viz-3d-and-mechanical/README.md) — Procedural 3D, Exploded view, Dual-renderer, GLSL shaders
  - [viz-circuits-and-hardware](../../viz-circuits-and-hardware/README.md) — Breadboard 3D + SVG schematic, `InstancedMesh` กระแสไฟ, Line tracer, Web Audio
  - [viz-network-and-systems](../../viz-network-and-systems/README.md) — Isometric packet flow, Sequence diagram, Byte inspector
  - [viz-outdoor-and-procedural](../../viz-outdoor-and-procedural/README.md) — Field-guide dual mode (Step-by-step + Explore), Canvas2D terrain, Time-sliced thumbnails

---

## 4. ความเข้ากันได้ข้าม Agent (Cross-Agent Compatibility)

ทุก Skill ในโฟลเดอร์นี้เขียนตามมาตรฐาน **Agent Skills** (`SKILL.md` + YAML frontmatter `name`, `description` + `references/` + `templates/` + `scripts/` แบบ Zero-Dependency) จึงนำไปใช้ได้กับทุก AI Coding Agent ดังนี้:

1. **Agent ที่รองรับมาตรฐาน Agent Skills โดยตรง** (เช่น Antigravity, Codex CLI, OpenCode):
   - คัดลอกหรือทำ symlink โฟลเดอร์ภายใต้ `skills/` ไปยัง `.agents/skills/` ของโปรเจกต์ หรือ `~/.agents/skills/` (Global) แล้วเรียกใช้งานได้ทันที
2. **Claude Code** (`.claude/skills/`):
   - คัดลอกโฟลเดอร์จาก `skills/` ไปวางที่ `.claude/skills/<skill-name>/` หรืออ้างอิงใน `CLAUDE.md` เช่น:
     ```markdown
     When building interactive lessons, follow `skills/interactive-learning-router/SKILL.md`
     and route to the matching sub-skill under `skills/<sub-skill-name>/`.
     ```
3. **Cursor / Windsurf / GitHub Copilot / Generic System Rules**:
   - คัดลอกเนื้อหาใต้ frontmatter ของ `SKILL.md` ไปวางใน `.cursor/rules/*.mdc`, `.windsurfrules`, หรือ `.github/copilot-instructions.md` พร้อมระบุ path ของ `references/` และ `templates/` ให้ถูกต้อง เช่น:
     ```markdown
     # Interactive Visualization Rule
     Follow the workflow in `.agents/skills/viz-algorithm-and-data/SKILL.md`.
     Read `references/step-trace-and-svg-patterns.md` and start from `templates/step-trace-engine.ts`.
     ```
