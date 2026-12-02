# DESIGN.md: The Mechanical Mind

## 1. Design Read & Liveliness Dials

Reading this as: personal developer portfolio and custom CMS for engineering peers, collaborators, clients, and recruiters, in a Precision Analog Instrument style, dial `ENERGY 3 / RHYTHM 3 / MOTION 2`.

- **ENERGY 3 (Bold):** High-contrast serif display typography (`Cormorant Garamond`), crisp body sans (`Plus Jakarta Sans`), and technical monospace (`IBM Plex Mono`), paired with a custom chamfered `AR` hallmark monogram and an optimized 3D planetary gear assembly (with automatic 2D blueprint Lite mode on mobile and reduced-motion setups).
- **RHYTHM 3 (Varied):** Every section adopts a distinct layout composition rather than repeating one uniform card grid:
  1. **Hero:** Asymmetric identity and specification readout flanking the flagship AKURA system schematic.
  2. **About:** Two-column editorial profile paired with a numbered index of active interest areas.
  3. **Skills:** Filterable 6-category technical stack with honest usage context and no fabricated proficiency bars.
  4. **Projects:** Full-width featured project schematic followed by a two-column secondary project layout, quick summary modal, and dedicated bilingual `/projects/[slug]` detail pages.
  5. **Experiments:** Collapsible research logbook list with expandable technical notes.
  6. **Education:** Verified academic record paired with an honest current-focus panel.
  7. **Contact:** Direct social links flanking a server-validated contact form and clean footer with `AR` hallmark.
- **MOTION 2 (Purposeful & Lightweight):** GSAP ScrollTrigger drives the single-mesh extruded 3D gear assembly smoothly on capable desktop screens, pausing automatically when hidden, paused, or under `prefers-reduced-motion: reduce`, with a one-click `3D: Aktif / 3D: Ringan` toggle in the header.

## 2. Color System & Verified WCAG Contrast

All pairings are verified mathematically using the WCAG 2.x relative luminance formula:

### Theme A: Obsidian Chassis (Default Dark Mode)
- **Obsidian Base (`#171716`):** Primary background representing blackened steel.
- **Machined Plate (`#1F1F1D` / `#262522`):** Elevated sub-surfaces for plates and dialogs.
- **Warm Ivory (`#E8E0D0`):** Primary typography (`13.67:1` contrast on `#171716`, WCAG AAA).
- **Brushed Steel (`#A8A69D`):** Secondary body prose (`7.35:1` contrast on `#171716`, WCAG AA).
- **Antique Gold (`#B08A48`):** Primary accent for active indicators, focus rings, monogram highlights, and primary CTAs (`5.62:1` contrast on `#171716`, and `#171716` text on `#B08A48` is `5.62:1`, WCAG AA).
- **Iron Steel (`#77766F`):** Machined borders and subtle dividers (`3.93:1` non-text contrast on `#171716`).
- **Rust Copper (`#75452E`):** Status badge surface for R&D items paired with `#E8E0D0` Warm Ivory text (`6.05:1` contrast, WCAG AA).

### Theme B: Ivory Blueprint (Light Mode)
- **Warm Ivory Base (`#E8E0D0`):** Primary background recalling archival engineering paper.
- **Obsidian Ink (`#171716`):** Primary text (`13.67:1` contrast on `#E8E0D0`).
- **Tempered Iron (`#4A4944`):** Secondary body copy (`6.88:1` contrast on `#E8E0D0`).
- **Engraved Brass (`#6E5324`):** Primary accent text and active borders (`5.47:1` contrast on `#E8E0D0`).
- **Rust Copper (`#75452E`):** Secondary status badge surface paired with `#E8E0D0` (`6.05:1` contrast).

## 3. Written Purpose Statements (Rule R-31)

- **Why this color palette?** Derived directly from `profile.json` (`#171716`, `#B08A48`, `#75452E`, `#77766F`, `#E8E0D0`) to represent blackened steel, antique brass, oxidized copper, and archival ivory.
- **Why these typefaces?** `Cormorant Garamond` brings editorial authority to headings; `Plus Jakarta Sans` delivers crisp readability for Indonesian and English prose outside default AI font picks; `IBM Plex Mono` serves concise labels, dates, and technical tags.
- **Why the chamfered `AR` hallmark logo?** Replaces generic gear clip-art with a custom geometric monogram rooted in Akbar Riansyah's initials and chamfered plate geometry.
- **Why chamfered tight radii (`2px` to `4px`) and corner hex bolts?** Repeats the physical language of machined metal plates without resorting to generic pill shapes or excessive glassmorphism (blur capped to header and modal backdrop only per R-10).
- **Why Lite 2D fallback by default on mobile?** Keeps first paint instant and saves battery/GPU on phones while keeping the full 3D gear train available via one tap.
