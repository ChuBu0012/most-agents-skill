---
name: design-library
description: >-
  Browse, select, apply, or add `DESIGN.md` design systems stored in the
  `designs/` library. Trigger when the user wants to pick a design style for a
  UI/project, apply a `DESIGN.md`, or save/organize a new `design.md` into the
  repository (e.g. "เลือก design", "ใช้ design.md", "เพิ่ม design ใหม่").
---

# Design Library

Manage and apply curated `DESIGN.md` files from `designs/`.

**Language rule:** Always respond in the same language the user used.

## Mode 1 — Select & Apply a Design

1. **Read the catalog:** Open [designs/README.md](../../../designs/README.md)
   first—do not scan every subfolder unless the catalog is empty or out of sync.
2. **Match & recommend:** Based on the user's product/screen type, present 1–3
   matching designs from the catalog (or tell the user if the catalog is empty
   and offer Mode 2 or `unslop-ui`).
3. **Confirm choice:** Ask the user which design to apply before editing UI
   code.
4. **Load & apply:** Read `designs/<design-name>/DESIGN.md` in full, then apply
   its palette, typography, spacing, and component rules to the target UI.
   Respect existing project constraints and avoid decorative AI slop.

## Mode 2 — Add a New `DESIGN.md`

1. **Name & scope:** Ask for or confirm a lowercase hyphenated `<design-name>`,
   plus short `Style / Tags` and `Best For` notes.
2. **Create folder:** Write `designs/<design-name>/DESIGN.md` using a clean
   structure:
   - `Overview` (mood, target audience, inspiration)
   - `Color Palette` (roles + exact hex/tokens)
   - `Typography` (font families, scale, weights)
   - `Layout & Spacing` (grid, container widths, rhythm)
   - `Components & Interaction` (surfaces, borders, states)
   - `Do / Don't` (explicit visual guardrails)
3. **Save optional assets:** Place any screenshots/previews in the same
   `designs/<design-name>/` folder.
4. **Sync catalog:** Update the Catalog table in
   [designs/README.md](../../../designs/README.md) immediately.
