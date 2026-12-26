# Design System — ไพ่โดเรม่อน (Burgundy Cloth & Warm Ivory)

## Visual World

Built for dimly lit Thai social tables on shared smartphones and iPads: deep oxblood-burgundy cloth ground paired with warm uncoated cotton-ivory playing cards, burnished hot-foil gold hairlines, and lacquer scarlet/charcoal custom SVG suit iconography. Zero emojis across the entire interface.

## Color Tokens

| Role | Token | Value | Purpose |
| --- | --- | --- | --- |
| Ground | `--bg-table` | `#1B0C10` | Primary burgundy cloth tabletop canvas |
| Deep Ground | `--bg-table-deep` | `#13070A` | Recessed pills, list items, inputs |
| Chrome / Rail | `--bg-rail` | `#261117` | Top header bar, rule panel, tablet cards, drawers |
| Interactive Surface | `--bg-surface` | `#30171F` | Secondary buttons, chips, close actions |
| Accent Gold | `--gold` / `--gold-bright` | `#DBB46E` / `#F0D294` | Primary draw CTA, active King seals, card-back lattice, focus rings |
| Hairline Borders | `--border-subtle` / `--border-strong` | `rgba(219, 180, 110, 0.17)` / `0.38` | Fine metallic rule dividers and drawer edges |
| Primary Ink | `--ink-primary` | `#F6EFE4` | Headings, active rule titles, primary controls |
| Secondary Ink | `--ink-secondary` | `#D4C0BA` | Rule descriptions and supporting copy (tinted from burgundy) |
| Muted Ink | `--ink-muted` | `#B09496` | Counters, indices, placeholders |
| Card Stock | `--card-paper` / `--card-edge` | `#F8F2E7` / `#DFD2BC` | Physical playing card face and stacked deck edges |
| Suit Inks | `--suit-red` / `--suit-black` | `#B82428` / `#1D1618` | Hearts/Diamonds and Spades/Clubs |
| Final King State | `--state-danger` | `#D63E39` | K4 final penalty seal and card/panel highlight |
| Relax State | `--state-safe` | `#7AB38B` | Card 8 calm panel border accent |

## Typography

- **Display & Rule Titles**: `Pridi` (weights 500, 600, 700) — sculpted Thai serif legible at arm's length across a table.
- **Interface & Descriptions**: `Anuphan` (weights 400, 500, 600, 700) — crisp Thai sans-serif with `tabular-nums` for deck counts (`52 / 52`, `#1`–`#52`).
- **Playing Card Indices**: `Bodoni Moda` (weights 600, 700) — sharp high-contrast corner indices for `A`–`K`.

## Layout & Responsive Grammar

- **Mobile Portrait (`< 768px`)**: Zero-scroll `100dvh` stacked tabletop — compact top bar, slim King 1–4 + active-rules status rail, centered tappable playing-card stack with physical edge thickness, arm's-length active rule card, and thumb-reachable bottom action bar (`สับใหม่` + `จั่วไพ่ใบถัดไป`). Circle rules open as a bottom sheet; History and A–K Rules open as slide-over drawers.
- **iPad & Desktop (`≥ 768px`)**: Balanced two-column tabletop (`1.05fr / 0.95fr`) — left full-height card stage and primary controls; right persistent live rule readout, 4-slot King progression panel, and always-visible circle rules board with inline rule entry.

## Signature Interaction & Motion

- **Physical Deck Thickness**: Five layered card-edge strips beneath the active card progressively retract as remaining cards drop from 52 to 0.
- **3D Flip & Organic Settle**: First draw flips from the burgundy-and-gold lattice back (`rotateY(0deg)` → `180deg`); subsequent draws pop smoothly with subtle per-card table tilt (`-1.2deg` to `+1.2deg`), honoring `prefers-reduced-motion`.
- **Zero-Emoji Custom Vector Art**: All 4 suits, traditional French-deck pip layouts (`2`–`10`), ornate `A` frame, geometric `J`/`Q`/`K` medallions, and 1.75px uniform-stroke UI icons are authored inline SVGs.
