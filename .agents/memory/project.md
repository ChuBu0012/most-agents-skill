# Project Context: most-agents-skill

## Purpose
คลังรวบรวมและพัฒนา Agent Skills (`most-agents-skill`) ส่วนตัวของ Most (@most-too) สำหรับใช้งานร่วมกับ AI Coding Agents ยุคใหม่ (Google Antigravity, Claude Code, Cursor) โดยมี `vscode-extension-creator` เป็น Skill แรก และพร้อมรองรับการเพิ่ม Skill อื่น ๆ ในอนาคต

## Scope
- **In Scope**:
  - Central Skills Directory: `.agents/skills/`
  - Skill 1: `vscode-extension-creator` (SKILL.md + 11 Modular Reference Guides)
  - Pure Markdown, Zero-Dependency Architecture
  - Global Documentation: `README.md`, `AGENTS.md`
- **Out of Scope**:
  - การใส่ `node_modules` หรือ runtime package.json ไว้ในตัวโฟลเดอร์ของ Skill

## Current State
- [Fact 2026-11-25] ปรับเปลี่ยนชื่อและบทบาทโปรเจกต์เป็น `most-agents-skill` เรียบร้อยแล้ว
- [Fact 2026-11-25] โครงสร้างพร้อมรองรับการเพิ่ม Skill ใหม่ ๆ ภายใต้ `.agents/skills/<skill-name>/`
- [Fact 2026-11-25] Skill `vscode-extension-creator` มีความสมบูรณ์ 100% ครอบคลุมเอกสาร VS Code API ทั้งหมด
- [Fact 2026-12-03] เพิ่ม Skill `find-or-create-skill` (เปลี่ยนชื่อจาก `find-install-skill` + เพิ่ม handoff ไป `skill-creator`) และอัปเดต Skill Catalog พร้อมกฎบังคับอัปเดต Catalog แล้ว
- [Fact 2026-12-03] ติดตั้ง `anthropics/skills@skill-creator` ระดับ Project ที่ `.agents/skills/skill-creator/` และ sync catalog แล้ว
- [Fact 2026-12-03] ติดตั้ง `felipebasurto/unslop-ui`, `cursor/plugins@deslop`, `cursor/plugins@unslop` ระดับ Project และ sync catalog แล้ว
- [Fact 2026-12-03] สร้างคลัง `designs/README.md` และ Skill `design-library` พร้อม sync catalog แล้ว
- [Fact 2026-12-03] เพิ่ม `designs/apple/DESIGN.md` (Apple design system) เข้าคลัง `designs/` แล้ว
- [Fact 2026-12-03] เพิ่ม `designs/notion/DESIGN.md` (Notion design system) เข้าคลัง `designs/` แล้ว
- [Fact 2026-12-03] เพิ่ม `designs/vercel/DESIGN.md` (Vercel design system) เข้าคลัง `designs/` แล้ว
- [Fact 2026-12-03] ติดตั้ง `google-labs-code/stitch-skills@stitch::extract-design-md` ระดับ Project ที่ `.agents/skills/stitch-extract-design-md/` และ sync catalog แล้ว
- [Fact 2026-12-03] ติดตั้ง `nextlevelbuilder/ui-ux-pro-max-skill@ui-ux-pro-max` ระดับ Project ที่ `.agents/skills/ui-ux-pro-max/` และ sync catalog แล้ว
- [Fact 2026-12-03] ติดตั้ง `cathrynlavery/diagram-design` (`diagram-design`) ระดับ Project และ sync catalog แล้ว (นำ `archify` และ `archify-pr` ออกแล้ว)
- [Fact 2026-12-03] สกัดและเพิ่ม `designs/elysiajs/DESIGN.md` (จาก `https://elysiajs.com/`) เข้าคลัง `designs/` แล้ว
- [Fact 2026-12-03] ติดตั้ง 7 skills (`gsap-core`, `gsap-scrolltrigger`, `animation-vocabulary`, `threejs-fundamentals`, `threejs-animation`, `threejs-shaders`, `build-threejs-scroll-worlds`) ระดับ Project และ sync catalog แล้ว
- [Fact 2026-12-04] เพิ่ม `architecture-diagram` ระดับ Project และ sync catalog ใน `README.md` / `AGENTS.md` แล้ว
- [Fact 2026-12-07] ย้ายชุด 9 interactive-learning skills จาก `interactive-learning-skills/skills/` เข้า `.agents/skills/` และย้าย `analysis/` ไป `docs/interactive-learning-analysis/` พร้อม sync `README.md` และ `AGENTS.md` แล้ว
- [Fact 2026-12-07] อัปเกรด `THAI_SKIL.md` เป็น Skill `.agents/skills/thai-natural-writing/` (`disable-model-invocation: true`, English directives + 6 Thai context playbooks & anti-AI reference) และลบ `THAI_SKIL.md` เดิมแล้ว

## Decisions
- [Decision 2026-11-25] รีแบรนด์โปรเจกต์เป็น `most-agents-skill` เพื่อเป็น Hub รวบรวม Skill ทั้งหมดของผู้ใช้
- [Decision 2026-11-25] บังคับใช้ Pure Markdown Architecture กับทุก Skill ในคลัง เพื่อความสะอาดและเบา 100%
- [Decision 2026-11-25] จัดเตรียมคู่มือการติดตั้งแบบ Global (`~/.agents/skills/`) ใน README.md
- [Decision 2026-12-03] ยกเลิกการใช้ `INTRODUCTION.md` โดยใช้เพียง `README.md` และ `AGENTS.md` เป็นหลัก (แทนที่แนวทางเดิม)

## Next Steps
- ผู้ใช้สามารถเพิ่ม Skill อื่น ๆ ในอนาคตลงใน `.agents/skills/<skill-name>/`
- สามารถสร้าง Git remote repository บน GitHub ในชื่อ `most-agents-skill` แล้ว push ขึ้นได้ทันที
