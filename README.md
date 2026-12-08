# most-agents-skill 🚀

คลังรวบรวม **Agent Skills** คุณภาพสูง พัฒนาโดย Most ([@most-too](https://github.com/most-too)) ออกแบบมาสำหรับใช้งานร่วมกับ AI Coding Agents ยุคใหม่ (เช่น Google Antigravity, Claude Code, Cursor, GitHub Copilot)

ทุก Skill ในคลังนี้ถูกสร้างขึ้นภายใต้ปรัชญา **Pure Markdown (Zero-Dependency)** — สะอาด, น้ำหนักเบา, ไม่มี package ตกค้าง และพร้อมให้ Agent อ่านแล้วนำไปสร้างผลงานลงใน Workspace จริงได้ทันที

---

## 🗂️ Skills Catalog (สารบัญ Skills)

| Skill | Directory | Description |
|---|---|---|
| **`vscode-extension-creator`** | [`.agents/skills/vscode-extension-creator`](.agents/skills/vscode-extension-creator/SKILL.md) | ระบบช่วยสร้าง, สถาปัตยกรรม, พัฒนา, ทดสอบ, และ Publish Visual Studio Code Extensions ครอบคลุม VS Code API ทั้งหมด 60+ หน้า พร้อม AI/Copilot extensibility และ Starter Blueprints |
| **`find-or-create-skill`** | [`.agents/skills/find-or-create-skill`](.agents/skills/find-or-create-skill/SKILL.md) | ค้นหา ตรวจสอบความปลอดภัย และติดตั้ง Agent Skills จาก Open Ecosystem (`npx skills`, `skills.sh`, GitHub, Marketplace) หรือส่งต่อ `skill-creator` สร้างใหม่เมื่อไม่พบ |
| **`skill-creator`** | [`.agents/skills/skill-creator`](.agents/skills/skill-creator/SKILL.md) | สร้าง ปรับปรุง ทดสอบ (evals/benchmark) และ optimize description ของ Agent Skills (ติดตั้งจาก `anthropics/skills`) |
| **`unslop-ui`** | [`.agents/skills/unslop-ui`](.agents/skills/unslop-ui/SKILL.md) | ลดความซ้ำซากและตกแต่งเกินจำเป็นใน UI/Chart (ติดตั้งจาก `felipebasurto/unslop-ui`) |
| **`deslop`** | [`.agents/skills/deslop`](.agents/skills/deslop/SKILL.md) | ลบ AI code slop ใน diff/โค้ด เช่น คอมเมนต์รก, `try/catch` ฟุ่มเฟือย, `any` cast (ติดตั้งจาก `cursor/plugins`) |
| **`unslop`** | [`.agents/skills/unslop`](.agents/skills/unslop/SKILL.md) | ตัดสำนวนและแพตเทิร์นการเขียนแบบ AI ออกจากข้อความและเอกสาร (ติดตั้งจาก `cursor/plugins`) |
| **`design-library`** | [`.agents/skills/design-library`](.agents/skills/design-library/SKILL.md) | ค้นหา เลือกใช้ และจัดเก็บไฟล์ `DESIGN.md` ในคลัง `designs/` พร้อม sync สารบัญอัตโนมัติ |
| **`stitch-extract-design-md`** | [`.agents/skills/stitch-extract-design-md`](.agents/skills/stitch-extract-design-md/SKILL.md) | สกัด `DESIGN.md` จาก URL เว็บตัวอย่างหรือโค้ด frontend โดยตรง (ติดตั้งจาก `google-labs-code/stitch-skills`) |
| **`ui-ux-pro-max`** | [`.agents/skills/ui-ux-pro-max`](.agents/skills/ui-ux-pro-max/SKILL.md) | คลังแนวทางออกแบบ UI/UX, styles, palettes, font pairings และ UX guidelines ครบวงจร (ติดตั้งจาก `nextlevelbuilder/ui-ux-pro-max-skill`) |
| **`slides`** | [`.agents/skills/slides`](.agents/skills/slides/SKILL.md) | สร้าง HTML presentations พร้อม Chart.js, design tokens, responsive layouts และสูตร copywriting (ติดตั้งจาก `nextlevelbuilder/ui-ux-pro-max-skill`) |
| **`diagram-design`** | [`.agents/skills/diagram-design`](.agents/skills/diagram-design/SKILL.md) | วาด editorial diagrams 54 ประเภทเป็น HTML+SVG ไฟล์เดียว พร้อม brand onboarding (ติดตั้งจาก `cathrynlavery/diagram-design`) |
| **`gsap-core`** | [`.agents/skills/gsap-core`](.agents/skills/gsap-core/SKILL.md) | พื้นฐาน GSAP tweens, timelines, easing และ control methods (ติดตั้งจาก `greensock/gsap-skills`) |
| **`gsap-scrolltrigger`** | [`.agents/skills/gsap-scrolltrigger`](.agents/skills/gsap-scrolltrigger/SKILL.md) | ScrollTrigger สำหรับ pin, scrub, parallax และ scroll storytelling (ติดตั้งจาก `greensock/gsap-skills`) |
| **`animation-vocabulary`** | [`.agents/skills/animation-vocabulary`](.agents/skills/animation-vocabulary/SKILL.md) | แนวคิด spring physics, easing, stagger และ UI motion craft (ติดตั้งจาก `emilkowalski/skills`) |
| **`threejs-fundamentals`** | [`.agents/skills/threejs-fundamentals`](.agents/skills/threejs-fundamentals/SKILL.md) | พื้นฐาน Three.js scene, camera, renderer และ object3D (ติดตั้งจาก `cloudai-x/threejs-skills`) |
| **`threejs-animation`** | [`.agents/skills/threejs-animation`](.agents/skills/threejs-animation/SKILL.md) | Three.js keyframe animation, mixer, morph targets และ skeletal rigging (ติดตั้งจาก `cloudai-x/threejs-skills`) |
| **`threejs-shaders`** | [`.agents/skills/threejs-shaders`](.agents/skills/threejs-shaders/SKILL.md) | Custom GLSL/TSL shaders, ShaderMaterial และ procedural effects (ติดตั้งจาก `cloudai-x/threejs-skills`) |
| **`build-threejs-scroll-worlds`** | [`.agents/skills/build-threejs-scroll-worlds`](.agents/skills/build-threejs-scroll-worlds/SKILL.md) | สร้างประสบการณ์ 3D scrollytelling ด้วย Three.js ผูกกับ scroll chapters (ติดตั้งจาก `mengto/skills`) |
| **`architecture-diagram`** | [`.agents/skills/architecture-diagram`](.agents/skills/architecture-diagram/SKILL.md) | สร้างแผนภาพสถาปัตยกรรมแบบ interactive คลิกดูแต่ละ flow พร้อม mode toggles (ติดตั้งจาก `konraddzbik/architecture-diagram-skill`) |
| **`interactive-learning-router`** | [`.agents/skills/interactive-learning-router`](.agents/skills/interactive-learning-router/SKILL.md) | ตัวกลางจำแนกงานและเลือกชุด Skill สำหรับสร้างเว็บสอน interactive (Router + 10 Site Cards + Playbook) |
| **`lesson-architecture`** | [`.agents/skills/lesson-architecture`](.agents/skills/lesson-architecture/SKILL.md) | โครงสร้างบทเรียน interactive, Unified Schema, Routing, `localStorage` และ Lazy i18n |
| **`viz-algorithm-and-data`** | [`.agents/skills/viz-algorithm-and-data`](.agents/skills/viz-algorithm-and-data/SKILL.md) | Step-Through Trace, 2.5D Isometric SVG, Hybrid DOM+SVG และ SQL/Pseudocode sync |
| **`viz-3d-and-mechanical`** | [`.agents/skills/viz-3d-and-mechanical`](.agents/skills/viz-3d-and-mechanical/SKILL.md) | ฉาก 3D กลไก/เครื่องยนต์แบบ Procedural Three.js, Exploded View, Dual Viewport และ Shaders |
| **`viz-circuits-and-hardware`** | [`.agents/skills/viz-circuits-and-hardware`](.agents/skills/viz-circuits-and-hardware/SKILL.md) | วงจรไฟฟ้า 3D/SVG Schematic sync, `InstancedMesh` กระแสไฟ, Code Tracer และ Web Audio |
| **`viz-network-and-systems`** | [`.agents/skills/viz-network-and-systems`](.agents/skills/viz-network-and-systems/SKILL.md) | Isometric packet flow, Collision-aware layout, Sequence Diagram และ Byte Inspector |
| **`viz-outdoor-and-procedural`** | [`.agents/skills/viz-outdoor-and-procedural`](.agents/skills/viz-outdoor-and-procedural/SKILL.md) | คู่มือภาคปฏิบัติ Dual-mode (Step-by-step + Explore), Canvas2D terrain และ Time-sliced thumbnails |
| **`ui-elements-and-design-system`** | [`.agents/skills/ui-elements-and-design-system`](.agents/skills/ui-elements-and-design-system/SKILL.md) | Dual/3-column Workbench, Playback Bar, Callout Pins, OKLCH/`light-dark()` tokens และ A11y |
| **`assets-and-resources`** | [`.agents/skills/assets-and-resources`](.agents/skills/assets-and-resources/SKILL.md) | Pre-flight Resource Checklist, Procedural Fallbacks (ไร้ `.glb`/WASM) และ Bundle Budget |
| **`thai-natural-writing`** | [`.agents/skills/thai-natural-writing`](.agents/skills/thai-natural-writing/SKILL.md) | เขียนและเกลาภาษาไทยให้เป็นธรรมชาติ ไร้สำนวนแปลอังกฤษ พร้อม Playbook ปรับโทน 7 บริบท (ลูกค้า, เพื่อนสนิท, ทางการ, สมัครงาน, อีเมล, รายงาน, ข้อความ UI/แปลเมนูแอป) |

*(กำลังทยอยเพิ่ม Skills อื่น ๆ เพิ่มเติมอย่างต่อเนื่อง)*

---

## 📁 Repository Structure

```
most-agents-skill/
├── .agents/
│   ├── memory/                               # Project context & memory rules
│   │   ├── project.md
│   │   └── rules.md
│   └── skills/                               # 🌟 Central skills directory
│       ├── animation-vocabulary/             # [Skill 13] UI Motion Craft (from emilkowalski/skills)
│       │   └── SKILL.md
│       ├── architecture-diagram/             # [Skill 18] Interactive Architecture Diagrams (from konraddzbik/architecture-diagram-skill)
│       │   └── SKILL.md
│       ├── assets-and-resources/             # [Skill 27] Resource Checklists & Procedural Fallbacks
│       │   └── SKILL.md
│       ├── build-threejs-scroll-worlds/      # [Skill 17] 3D Scrollytelling (from mengto/skills)
│       │   └── SKILL.md
│       ├── deslop/                           # [Skill 5] Remove AI Code Slop (from cursor/plugins)
│       │   └── SKILL.md
│       ├── design-library/                   # [Skill 7] Manage & Apply DESIGN.md Library
│       │   └── SKILL.md
│       ├── diagram-design/                   # [Skill 10] Editorial HTML+SVG Diagrams (from cathrynlavery/diagram-design)
│       │   └── SKILL.md
│       ├── interactive-learning-router/      # [Skill 19] Interactive Learning Router & Site Cards
│       │   └── SKILL.md
│       ├── lesson-architecture/              # [Skill 20] Lesson Schema, Routing & Persistence
│       │   └── SKILL.md
│       ├── find-or-create-skill/            # [Skill 2] Find, Vet, Install or Create Skills
│       │   ├── SKILL.md                      # Entrypoint: 9-step discovery, install & create workflow
│       │   └── references/
│       │       ├── install-methods.md        # All 6 installation methods & fallbacks
│       │       └── vetting-checklist.md      # Pre-install security & quality checklist
│       ├── gsap-core/                        # [Skill 11] GSAP Core Tweens & Timelines (from greensock/gsap-skills)
│       │   └── SKILL.md
│       ├── gsap-scrolltrigger/               # [Skill 12] GSAP ScrollTrigger (from greensock/gsap-skills)
│       │   └── SKILL.md
│       ├── skill-creator/                    # [Skill 3] Skill Creator (from anthropics/skills)
│       │   └── SKILL.md                      # Skill authoring, evals & description tuning
│       ├── slides/                           # [Skill 29] Strategic HTML Presentations (from nextlevelbuilder/ui-ux-pro-max-skill)
│       │   ├── SKILL.md
│       │   └── references/
│       ├── stitch-extract-design-md/         # [Skill 8] Extract DESIGN.md from URL/Code (from google-labs-code/stitch-skills)
│       │   └── SKILL.md
│       ├── thai-natural-writing/             # [Skill 28] Natural Thai Writing & 7 Context Playbooks
│       │   ├── SKILL.md
│       │   └── references/
│       │       ├── anti-ai-patterns.md
│       │       └── context-playbooks.md
│       ├── threejs-animation/                # [Skill 15] Three.js Animation (from cloudai-x/threejs-skills)
│       │   └── SKILL.md
│       ├── threejs-fundamentals/             # [Skill 14] Three.js Fundamentals (from cloudai-x/threejs-skills)
│       │   └── SKILL.md
│       ├── threejs-shaders/                  # [Skill 16] Three.js Shaders (from cloudai-x/threejs-skills)
│       │   └── SKILL.md
│       ├── ui-elements-and-design-system/    # [Skill 26] Workbench UI & OKLCH/light-dark() Tokens
│       │   └── SKILL.md
│       ├── ui-ux-pro-max/                    # [Skill 9] UI/UX Design Intelligence (from nextlevelbuilder/ui-ux-pro-max-skill)
│       │   └── SKILL.md
│       ├── unslop/                           # [Skill 6] Cut AI Writing Tells (from cursor/plugins)
│       │   └── SKILL.md
│       ├── unslop-ui/                        # [Skill 4] Strip AI UI/Chart Slop (from felipebasurto/unslop-ui)
│       │   └── SKILL.md
│       ├── viz-3d-and-mechanical/            # [Skill 22] Procedural 3D & Exploded Mechanical Stages
│       │   └── SKILL.md
│       ├── viz-algorithm-and-data/           # [Skill 21] Step-Through Trace & Isometric/SQL Visualizers
│       │   └── SKILL.md
│       ├── viz-circuits-and-hardware/        # [Skill 23] Circuits, Beads, Schematics & Arduino Tracers
│       │   └── SKILL.md
│       ├── viz-network-and-systems/          # [Skill 24] Isometric Packet Flows & Sequence Diagrams
│       │   └── SKILL.md
│       ├── viz-outdoor-and-procedural/       # [Skill 25] Dual-Mode Field Guides & Procedural Terrain
│       │   └── SKILL.md
│       └── vscode-extension-creator/          # [Skill 1] VS Code Extension Creator
│           ├── SKILL.md                      # Entrypoint: rules, decision tree, workflow
│           └── references/                   # 11 Modular domain guides & blueprints
│               ├── 01-architecture-and-anatomy.md
│               ├── 02-workbench-and-ui.md
│               ├── 03-webviews-and-custom-editors.md
│               ├── 04-language-features-and-lsp.md
│               ├── 05-ai-and-copilot-extensibility.md
│               ├── 06-ux-design-guidelines.md
│               ├── 07-advanced-extensibility.md
│               ├── 08-testing-and-debugging.md
│               ├── 09-bundling-publishing-and-ci.md
│               ├── 10-api-cheatsheet-and-contributions.md
│               └── 11-starter-recipes-and-boilerplates.md
├── designs/                                  # Curated DESIGN.md library
│   └── README.md                             # Central design catalog
├── docs/
│   └── interactive-learning-analysis/        # Evidence, site reports & synthesis from 10 interactive sites
├── AGENTS.md                                 # Workspace guidance for AI Agents
└── README.md                                 # This document
```

---

## 🚀 How to Use (วิธีการนำไปใช้งาน)

### 0. เลือกใช้แบบ Skill Sets ประหยัดพื้นที่และ Context (แนะนำสำหรับโปรเจกต์ใหม่ ⚡)
ดูตารางเทียบ 7 Presets + Add-ons ได้ที่ [`SKILL_SETS.md`](SKILL_SETS.md) แล้วรันคำสั่งเดียวเพื่อ Copy หรือ Symlink (`--link`) เฉพาะชุดที่ต้องการ:

```bash
./scripts/use-skill-set.sh --list
./scripts/use-skill-set.sh 3d-lab +ui-kit +thai --link ~/Desktop/my-project
```

### 1. ติดตั้งเป็น Global Skills ในเครื่องของคุณ (แนะนำที่สุด 🌟)
หากต้องการให้ AI Agent ในเครื่องของคุณสามารถเรียกใช้ทุก Skill ในคลังนี้ได้จากทุกโปรเจกต์:

```bash
mkdir -p ~/.agents/skills

# Symlink เฉพาะ skill ที่ต้องการ (เช่น vscode-extension-creator)
ln -s "$(pwd)/.agents/skills/vscode-extension-creator" ~/.agents/skills/vscode-extension-creator

# หรือ Symlink ทุก skills ในคลังนี้พร้อมกัน:
for skill in .agents/skills/*; do
  [ -d "$skill" ] && ln -sf "$(pwd)/$skill" ~/.agents/skills/$(basename "$skill")
done
```

### 2. นำไปใช้ในเครื่องอื่นผ่าน Git Clone
```bash
git clone https://github.com/most-too/most-agents-skill.git
cd most-agents-skill
```
จากนั้นทำ Symlink หรือก๊อปปี้โฟลเดอร์ใน `.agents/skills/` ไปยัง `~/.agents/skills/` ของเครื่องปลายทาง

### 3. นำไปใช้เฉพาะโปรเจกต์ (Project-level)
ก๊อปปี้โฟลเดอร์ของ Skill ที่ต้องการ (เช่น `.agents/skills/vscode-extension-creator`) ไปวางไว้ในไดเรกทอรี `.agents/skills/` ของโปรเจกต์เป้าหมาย

---

## ➕ การเพิ่ม Skill ใหม่ลงในคลังนี้ (Adding a New Skill)

เพื่อรักษามาตรฐานความสะอาดและความเป็นระบบของคลังนี้ ทุก Skill ใหม่ควรปฏิบัติตามข้อกำหนดดังนี้:
1. สร้างโฟลเดอร์ใหม่ภายใต้ `.agents/skills/<skill-name>/`
2. มีไฟล์ **`SKILL.md`** เป็นจุดเริ่มต้นหลัก พร้อม YAML frontmatter (`name`, `description`)
3. ใช้แนวคิด **Pure Markdown (Zero-Dependency)** — ห้ามใส่ `node_modules` หรือสร้าง `package.json` ค้างไว้ในโฟลเดอร์ Skill โดยเด็ดขาด ให้ใช้เป็น Code Blueprints / Recipes ในโฟลเดอร์ `references/` แทน
4. เพิ่มหรืออัปเดตรายชื่อ Skill ใน **Skills Catalog** ของ `README.md` และ `AGENTS.md` เสมอเมื่อมีการเพิ่มหรือแก้ไข Skill ใดๆ
