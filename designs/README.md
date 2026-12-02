# Design Library (`designs/`)

คลังรวบรวมไฟล์ `DESIGN.md` สำหรับกำหนดทิศทาง UI, Typography, Color Palette, Spacing และ Component Rules เพื่อนำไปใช้กับโปรเจกต์ต่างๆ

## Catalog

| Design | Style / Tags | Best For | Path |
|---|---|---|---|
| **Apple** | `minimalism`, `whitespace`, `sf-pro`, `light-first` | Product landing pages, marketing sites, hardware/software showcases | [designs/apple/DESIGN.md](apple/DESIGN.md) |
| **Notion** | `warm-minimal`, `reading-first`, `inter`, `light-first` | Knowledge bases, docs, workspaces, note-taking apps | [designs/notion/DESIGN.md](notion/DESIGN.md) |
| **Vercel** | `monochrome`, `dark-first`, `geist`, `developer` | Developer tools, SaaS dashboards, CLI/cloud platforms | [designs/vercel/DESIGN.md](vercel/DESIGN.md) |
| **ElysiaJS** | `pastel-vivid`, `mauve-oklch`, `aurora-ray`, `developer` | Framework landing pages, docs, expressive dev tools | [designs/elysiajs/DESIGN.md](elysiajs/DESIGN.md) |

## Structure Convention

```text
designs/
├── README.md
└── <design-name>/
    ├── DESIGN.md        # Required: design tokens, layout, typography, rules
    └── preview.png      # Optional: reference screenshot or visual preview
```

## How to Add a New Design

1. Create a lowercase, hyphenated folder under `designs/<design-name>/`.
2. Add `DESIGN.md` with clear sections: **Overview**, **Color Palette**, **Typography**, **Layout & Spacing**, **Components**, and **Do / Don't**.
3. Register the new design in the **Catalog** table above.
