# Design spec — ASCII terminal portfolio

Phosphor terminal look: near-black green page, ASCII-framed panels, bracket controls, and original ASCII art. Everything is drawn with text — no stock images and no decorative SVG. Colour is limited to green for headings and links, off-white body text, dim green-grey metadata, and amber, ice blue and soft pink accents for metric highlights and section tags.

## Structure
Single scrolling page with no router. Sections run top to bottom: hero with its ASCII terminal illustration, projects, quick links, resume, skills, experience, leadership, education, and contact last before the footer. The menubar links jump to `#top`, `#projects`, `#resumes`, `#skills`, `#experience`, `#leadership`, `#education` and `#contact`, and highlights the section at the top of the viewport.

The hero has three buttons: View projects, Resume and GitHub. LinkedIn and email live in the contact section. Projects shows two large featured cards (Text-to-SQL QLoRA Fine-Tuning with its headline stat block, and DocuMind) followed by a compact “Other work” list. The resume section shows only the AI/ML resume. There is no volunteering section.

The leadership section is a ruled list with one row per role. On desktop each role has a single header line with the title, organisation and dates on the left and right, followed by one short `>` detail line; the Paryawaran Welfare Society detail line includes the 60% event lead-time cut. On phones the header keeps the title and dates on one line, the organisation drops to its own line, and the detail line wraps naturally. The detail text lives in the `summary` field of each leadership entry in `src/data/portfolio.ts` and is rendered through the metric highlight.

## Tokens
- Surfaces: `--bg: #060907` page, `--bg-alt: #0a1310` banded sections, `--panel: #0b110d` cards, `--panel-raised: #101812` hover/menu, footer `#040705`, sticky menubar `rgba(6, 9, 7, 0.94)`.
- Lines: `--line: #46654f` rules; `--line-soft: #2d4636` subtle rules; hover border `#5e8a6b` on cards and tiles.
- Text: `--text: #f0f3ea` off-white body text; `--dim: #a2c1ac` secondary text and metadata.
- Accents: phosphor green `#7dff9e` (headings, links, labels, active menu item), amber `#ffd479` (metrics, dates, stat strip), ice blue `#9adfff` (counts, cyan tags), soft pink `#ffb765` (pink tags), plus red `#ff7a5c` reserved for errors. Selection and focus outline use the green accent.
- Headings: `h1` and `h2` use "Press Start 2P" in green; `h3` uses "VT323" bold in green. Body and everything else use "VT323" (monospace pixel terminal); monospace is required so ASCII art lines up. The root font size is 112.5%.
- Zero radius, zero blur, no drop shadows. A 3px repeating scanline at ~2.6% opacity sits over the page background.

## Components
- **MenuBar** — sticky terminal bar, thin bottom rule. `[AD]` wordmark, links prefixed `·` and `>` for the active section; mobile toggle reads `[menu]` / `[x]`.
- **Window (card)** — 1px border with a header strip reading `+-- TITLE ---------`, dashed rule under the header. Hover brightens the border and lifts the ASCII art from dim to green.
- **Button** — bracketed `[ label ]`: primary is a solid green block with dark text, secondary is green text that brightens on hover.
- **Chip** — `[ item ]` in dim text, no box; brightens on hover.
- **Tiles** — bordered rows with a dotted leader and `->` in green label text: `Projects ........ ->`. Contact uses three tiles (Email, LinkedIn, GitHub) plus a copy-email button below.
- **Resume tile** — one stacked tile linking the AI/ML resume, capped at `max-w-xl`.
- **Bullets** — `>` prompt markers instead of squares.
- **Page headers** — a `$` shell command above the heading (`$ ls -l ./projects`, `$ cat stack.txt`, `$ mail -s "hello"`), shown as a `tag`: green by default, with cyan, amber and pink variants per section.
- **Highlights** — metric fragments in body text and bullets: percentages and percentage points in amber, counts and multipliers in ice blue.
- **Featured project card** — full-width Window card with ASCII banner, optional large amber-bordered stat strip (Text-to-SQL only), bullets, chips and Source / Live demo buttons.
- **Other work** — compact ruled rows with title, Source button, chips and bullets; no banner.
- **Skills window** — one Window card holding the five skill rows.
- **Leadership rows** — ruled rows: header line (title, organisation and dates) plus one short `>` detail line.

## Skills
Skills live in `skillRows` in `src/data/portfolio.ts` and show only items backed by a project, experience entry or certification on the page. There are 5 rows and 17 items (the list was trimmed from 20+ items to remove skills without evidence):
- **Languages:** Python, SQL
- **ML / DL:** PyTorch, Scikit-Learn, XGBoost, SMOTE
- **NLP & GenAI:** RAG, Hugging Face, Ollama, Qdrant, FlashRank
- **Data:** Pandas, NumPy, Matplotlib, EDA
- **MLOps & Cloud:** FastAPI, AWS S3 (basics)

Each row is a bordered list item inside one Window titled `Skills`; the category name cycles through green, cyan, yellow and pink, and each item renders as a `[ chip ]`.

## ASCII art
All art lives in `src/components/AsciiArt.tsx` as plain ASCII inside `<pre>`:
- Hero: a terminal window with a prompt and a small node graph.
- Project banners (featured cards only): schema-to-SQL query (`query`), stacked PDFs into Qdrant (`documents`), Ahr valley terrain (`terrain`), neural network (`network`), survey responses (`survey`). Only `query` and `documents` are used by the two featured projects. The compact “Other work” list has no banner.
Art is `aria-hidden`, scales with `clamp()` and is clipped rather than scrolled on narrow screens.

## Layout
Container `min(100% - 2.5rem, 1080px)` centered. Sections use 4.5rem / 6rem block padding; alternate sections sit on `--bg-alt` between dashed rules. Featured project cards stack full width; “Other work” rows use solid top and bottom rules.

## Motion
Reveal-on-scroll once (opacity 0→1, translateY 8px→0, 200ms, IntersectionObserver); 100–150ms hover color changes. All disabled under `prefers-reduced-motion`.
