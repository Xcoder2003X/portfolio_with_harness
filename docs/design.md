# Design

## Reference status
- Checked `design/reference/`: only `links.md` exists, and it contains no links ("Links to the design you like:").
- No screenshots/images were provided. I could not open a visual reference, so I did **not** guess a reference design.

Per instructions, here are two distinct directions. Please pick one (or mix specific elements) and I’ll treat that as approval for Task 1.

## Direction A — "Editorial / Calm"
A confident, minimal portfolio with strong typography and lots of breathing room. Feels trustworthy and easy to scan for recruiters.

- **Palette (CSS variables):**
  - `--bg: #F7F6F3` (warm off-white)
  - `--surface: #FFFFFF` (cards/sections)
  - `--text: #1C1C1A` (primary)
  - `--muted: #5F5F5A` (secondary text)
  - `--border: #E6E4DF`
  - `--accent: #1F5C4E` (deep green, buttons/links)
  - `--accent-ink: #F7F6F3`
  - `--error: #B42318`
- **Fonts:**
  - Headings: `"Source Serif 4"` / Georgia fallback (editorial, credible)
  - Body/UI: `"IBM Plex Sans"` / system-ui fallback (clean, readable)
  - Mono (small tech tags): `"IBM Plex Mono"` fallback
- **Layout:**
  - Single-page anchored sections: Hero / Projects / Experience / Skills / Education / Certifications / Contact
  - Max width 1120px, generous vertical spacing (72–96px section rhythm)
  - Hero: left-aligned text, clear name/role/pitch, primary CTA (Contact) + secondary (Download CV)
  - Projects: 2-column cards on desktop, 1-column on mobile; each card shows problem / what I did / stack / links
  - Experience/Education: simple timeline/list with dates on the right (stacked on mobile)
  - Skills: grouped chips/tags by category (not progress bars)
  - Contact: simple form + direct email link
- **Motion (respects `prefers-reduced-motion`):**
  - Default: subtle fade/slide-up on section reveal (150–220ms, ease-out), small hover color shift
  - Reduced motion: no transforms/scroll animations; instant state changes only
- **Visual details:** thin borders, soft radius (8–10px), no heavy shadows; focus rings clearly visible.

## Direction B — "Technical / Product"
A modern developer-product feel with crisp contrast and structured cards. Emphasizes engineering credibility (DevOps/AI/full-stack).

- **Palette (CSS variables):**
  - `--bg: #0F141B` (near-black blue)
  - `--surface: #171D26` (panels)
  - `--text: #EDF2F7` (primary)
  - `--muted: #A8B3C2` (secondary)
  - `--border: #2A3442`
  - `--accent: #4CC9A6` (mint/teal, actions/highlights)
  - `--accent-ink: #0F141B`
  - `--error: #F97066`
- **Fonts:**
  - Headings: `"Space Grotesk"` / system-ui fallback (modern, technical)
  - Body/UI: `"Inter"` / system-ui fallback
  - Mono (stack/tags): `"JetBrains Mono"` fallback
- **Layout:**
  - Same single-page anchored structure (matches spec)
  - Max width 1160px, slightly denser rhythm (56–72px)
  - Hero: strong headline + role badge + highlights row (Full-stack / Cloud-DevOps / Applied AI) + CTAs
  - Projects: featured-first card layout (top project larger), rest in responsive grid; tech tags prominent
  - Experience: compact cards with company/role/date header and bullet achievements
  - Skills: categorized panels with tag lists; easy to scan
  - Contact: form in a panel with clear validation/error/success states
- **Motion (respects `prefers-reduced-motion`):**
  - Default: minimal hover lift (2px) + border/accent transition (120–180ms); optional stagger only on first hero load
  - Reduced motion: no lift/stagger/scroll animations; color changes only
- **Visual details:** crisp 1px borders, 12px radius, restrained glow only on focus/primary CTA; high contrast for accessibility.

## Shared constraints (both directions)
- Works from 360px wide; keyboard accessible; visible focus states.
- Respects `prefers-reduced-motion`.
- Loading/error/empty states for every API call.
- Real content only from `content/portfolio.json` (no invented facts).
- No other person’s text/images/logo.

## Approved
**Direction B — "Technical / Product"** approved by user (2026-12-23). Use this direction for implementation.
