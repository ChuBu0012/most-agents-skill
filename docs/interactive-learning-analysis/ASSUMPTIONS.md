# Assumptions & Tooling Audit

บันทึกข้อสันนิษฐาน ขอบเขตการทำงาน และผลการตรวจสอบเครื่องมือสำหรับภารกิจวิเคราะห์เว็บสอนแบบ interactive 10 แห่ง และสร้างชุด Agent Skill

## 1. Tooling Audit (Phase 0)

- **Browser / Headless Rendering (`[Observed]`):**
  - พบ `Google Chrome 158.0.8127.108` ที่ `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` และทดสอบ `--headless=new --dump-dom` ผ่านแล้ว
  - ไม่มี `playwright`, `playwright-core`, `puppeteer`, หรือ `puppeteer-core` ใน Node/Python บนเครื่องนี้
  - **ผลกระทบและแนวทางทดแทน:** ใช้สคริปต์ Node `v22.23.4` (`WebSocket` + `fetch` ในตัว) คุยกับ Chrome DevTools Protocol (CDP) โดยตรงเพื่อ render SPA, จับภาพ screenshot (`desktop` 1440×900 และ `mobile` 390×844), เก็บ network responses, `performance.getEntriesByType('resource')`, Canvas context (`2d`/`webgl`/`webgl2`), SVG node count, ฟอนต์ และ DOM telemetry ได้ครบโดยไม่ต้องติดตั้ง dependency เพิ่ม
- **Fetching & Scripting (`[Observed]`):**
  - มี `Node v22.23.4`, `Python 3.13.5`, และ `curl` พร้อมใช้งาน ทดสอบ `curl -sI` กับ `https://byte-sized-algorithms.vercel.app/` ได้ `HTTP/2 200`

## 2. Scope & Isolation Decisions

- **Workspace Isolation:** ผลงานทั้งหมดของภารกิจนี้เก็บแยกไว้ใต้ `interactive-learning-skills/` โดยไม่แก้ไข `.agents/skills/`, `README.md`, `AGENTS.md` หลักของ repo และไม่ทำการ `git commit` หรือ `git push` เอง
- **Unattended `/goal` Execution:** เมื่อมีจุดตัดสินใจย่อยที่ไม่ติด blocker ร้ายแรง จะบันทึกข้อสันนิษฐานลงไฟล์นี้และดำเนินการต่อจนครบ Phase 4 (จะหยุดถามผู้ใช้เฉพาะเมื่อเกิดความกำกวมใหญ่ที่แก้ไม่ได้จากหลักฐานจริง)
- **Rate Limiting & Ethics:** เปิดเว็บเป้าหมายทีละหน้าแบบเบามือ ทิ้งช่วงรอ hydration อย่างเหมาะสม ไม่ crawl รัวๆ ไม่ล็อกอิน ไม่คัดลอกเนื้อหาบทเรียน โค้ดต้นฉบับ หรือ asset ของเว็บต้นแบบมาใส่ใน `skills/`

## 3. Initial Assumptions (Updated After Phase 2 If Needed)

- **Taxonomy Baseline:** ใช้ 8 หมวดย่อยตั้งต้นจากโจทย์ (`lesson-architecture`, `viz-algorithm-and-data`, `viz-3d-and-mechanical`, `viz-circuits-and-hardware`, `viz-network-and-systems`, `viz-outdoor-and-procedural`, `ui-elements-and-design-system`, `assets-and-resources`) จนกว่าจะสังเคราะห์หลักฐานจาก Phase 1 ครบทั้ง 10 เว็บ (โดยเฉพาะเว็บ #8 `backcountry-101` และ #9 `fable-rover`) แล้วจึงปรับชื่อหรือเพิ่มหมวดตามข้อเท็จจริง
- **Phase 2 Taxonomy Verification (`[Observed]`):** หลังวิเคราะห์ครบทั้ง 10 เว็บ ยืนยันว่าทั้ง 8 หมวดครอบคลุมหลักฐานจริงได้ครบโดยไม่ต้องแตกหมวดที่ 9:
  - `#8 backcountry-101` ใช้สถาปัตยกรรม Field-Guide Procedural 3D (14 Step-by-step + 5 Explore + Canvas2D terrain + Time-sliced `MessageChannel` thumbnails + `URLSearchParams` routing) เข้าหมวด `viz-outdoor-and-procedural` ได้ตรงตัว
  - `#9 fable-rover` คือ Interactive 3D Engineering Sheet ("ER-6 Terrain Explorer") จำลองรถสำรวจ 6 ล้อบนภูมิประเทศ procedural 9 แบบ ด้วย Three.js WebGL2 dual-renderer + custom GLSL + Canvas2D telemetry เข้าหมวด `viz-3d-and-mechanical` (และแชร์เทคนิค procedural terrain/explore กับ `viz-outdoor-and-procedural`)
- **Author Attribution Note:** 9 ใน 10 เว็บระบุผู้สร้าง `@DilumSanjaya` ชัดเจน ส่วน `fable-rover` ไม่ปรากฏชื่อผู้สร้างในเอกสาร/bundle จึงแยกบันทึกเป็น `[Unknown]` ในรายงานและ `gaps-and-conflicts.md` โดยไม่เหมารวม
- **Cross-Agent Compatibility:** ออกแบบไฟล์หลักตามมาตรฐาน Agent Skills (`SKILL.md` + YAML frontmatter `name`, `description`) และจัดทำคู่มือแปลงใช้งานสำหรับ Claude Code, Cursor, Windsurf, Copilot และ system rules ทั่วไปไว้ใน `skills/README.md`
