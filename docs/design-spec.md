# Design spec — ASCII terminal portfolio

Monochrome phosphor terminal look: near-black green page, ASCII-framed panels, bracket controls, and original ASCII art. Everything is drawn with text — no stock images and no decorative SVG.

## Structure
Single scrolling page with no router. Sections run top to bottom: hero with its ASCII terminal illustration, quick links, resumes, projects, skills, experience, leadership, education, and contact last before the footer. The menubar links jump to `#top`, `#resumes`, `#projects`, `#skills`, `#experience`, `#leadership`, `#education` and `#contact`, and highlights the section at the top of the viewport.

## Tokens
- `--bg: #060907` page, `--bg-alt: #0a1310` banded sections, `--panel: #0b110d` cards, `--panel-raised: #101812` hover/menu
- `--line: #46654f` rules; `--text: #d6f0dd`; `--dim: #a2c1ac` secondary text
- Accents: phosphor green `#7dff9e`, amber `#ffd479`, ice `#9adfff`
- Fonts: "VT323" (monospace pixel terminal) for everything; "Press Start 2P" for h1/h2 only. Monospace is required so ASCII art lines up.
- Zero radius, zero blur, no drop shadows. A 3px repeating scanline at ~2.6% opacity sits over the page background.

## Components
- **MenuBar** — sticky terminal bar, thin bottom rule. `[AD]` wordmark, links prefixed `·` and `>` for the active section; mobile toggle reads `[menu]` / `[x]`.
- **Window (card)** — 1px border with a header strip reading `+-- TITLE ---------`, dashed rule under the header. Hover brightens the border and lifts the ASCII art from dim to green.
- **Button** — bracketed `[ label ]`: primary is a solid green block with dark text, secondary is dim text that turns green on hover.
- **Chip** — `[ item ]` in dim text, no box; brightens on hover.
- **Tiles** — bordered rows with a dotted leader and `->`: `Projects ........ ->`.
- **Bullets** — `>` prompt markers instead of squares.
- **Page headers** — a `$` shell command above the heading (`$ ls -l ./projects`, `$ cat stack.txt`, `$ mail -s "hello"`).

## ASCII art
All art lives in `src/components/AsciiArt.tsx` as plain ASCII inside `<pre>`:
- Hero: a terminal window with a prompt and a small node graph.
- Project banners: knowledge graph (`graph`), stacked PDFs into Qdrant (`documents`), Ahr valley terrain (`terrain`), neural network (`network`), trend line (`trend`).
Art is `aria-hidden`, scales with `clamp()` and is clipped rather than scrolled on narrow screens.

## Layout
Container `min(100% - 2.5rem, 1080px)` centered. Sections use 3.5rem / 4.5rem block padding; alternate sections sit on `--bg-alt` between dashed rules.

## Motion
Reveal-on-scroll once (opacity 0→1, translateY 8px→0, 200ms, IntersectionObserver); 100–150ms hover color changes. All disabled under `prefers-reduced-motion`.
