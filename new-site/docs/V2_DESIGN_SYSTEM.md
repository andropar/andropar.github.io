# V2 design system

This document describes the system implemented in `src/styles/v2.css` and used by
`src/layouts/V2Layout.astro`, `src/pages/index.astro`, `src/pages/blog/index.astro`, and
`src/pages/blog/[slug].astro`. Every value below exists as a CSS custom property or a named
component class in that stylesheet.

## Direction

A dense, white page. **Whitespace goes between blocks; inside a block, information sits tight.** One
sans-serif family, compact type, hairline rules on top of every panel, and colour used sparingly: a
muted four-colour palette appears only in data graphics and as faint tints behind them. Personality
comes from the writing, the two portraits, the personal photos, and figures drawn from the projects'
own data, each in its own style.

Work and Life share the hero, panel, item, list-row and photo-band components. The writing index and
articles use the same header, type scale, list rows and link styles.

The two hero bodies share the height of the taller body. The layout measures their natural size
after fonts load and whenever the page width changes, so switching Work/Life keeps the next section
at the same vertical position.

## Tokens

### Color

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--paper` | `#ffffff` | `#141513` | Page background, header (92% with blur) |
| `--surface` | `#f3f3f1` | `#1d1f1c` | Media frames, view-switch track, code, hover fills |
| `--raised` | `#ffffff` | `#242622` | Active view-switch segment, image dialog |
| `--ink` | `#1c1d1a` | `#ecebe6` | Headings, body, primary button fill |
| `--secondary` | `#4d4f49` | `#bdbcb4` | Descriptions, ledes, nav links |
| `--muted` | `#6b6d66` | `#94938b` | Metadata, dates, captions, arrows, footer |
| `--line` | `#e7e7e3` | `#2e302c` | Rules inside panels, list rows, image hairlines |
| `--line-strong` | `#cfcfca` | `#464942` | Panel top rules, button borders, link underlines |
| `--on-ink` | `#ffffff` | `#141513` | Text on ink or accent fills |

**Palette.** Four colours, `--q1` blue `#5b7cf0`, `--q2` pink `#ec7fa3`, `--q3` yellow `#e9b949` and
`--q4` orange `#ee9560`, mapped to `--p1`…`--p4`. Life (`[data-v2-mode='life']` on `<html>`) rotates
the mapping (pink first) and warms `--surface` to `#f5f2ee` (dark `#201d1a`). `--accent-bright` is
`--p1`; `--accent` is `--p1` mixed 78% with black (60% with white in dark mode) so text stays legible.

Each research or software entry takes the next palette colour as `--tc` (`:nth-child(4n+…)`). Its frame gets a 7%
tint of `--tc` over `--surface`, the graphic's ink is `--ink` mixed with 28% `--tc`, and the graphic's
single accent element is the full `--tc`. Nothing else on the page is coloured, apart from `--accent`
on hover and focus, the availability dot, the active view-switch dot, the current role's timeline bar,
and the award note. Life photos share one warm grade (`.photo-grade`).

### Typography

One family: **Inter** (variable, weights 400–600). **JetBrains Mono** 400 only for code in articles.

| Token | Size | Role |
| --- | --- | --- |
| `--text-xs` | 13px | Metadata: dates, venue lines, people, labels, chips, captions, chart labels |
| `--text-sm` | 14px (15px at ≤ 600px) | Secondary text and controls: summaries, news, list rows, navigation, buttons, links, status line |
| `--text-md` | 16px | Body text: articles, the hero text, section ledes, post descriptions |
| `--text-lg` | 18px | Item titles (`h3`), the contact email, the lede under a page title |
| `--text-xl` | 20–26px | Section headings, `h2` in articles, the hero lede, dialog titles |
| `--text-2xl` | 28–38px | Page titles (`h1` on Writing, articles, 404) |
| `--text-hero` | 48–112px (40px at ≤ 600px) | Hero name, 600 weight, −0.045em, line height 0.95 |

These seven sizes are the whole scale. Every `font-size` in `v2.css` is one of these tokens (inline
code at `0.875em` is the one exception), and a role has the same size wherever it appears: a status
line is `--text-sm` in the hero and in the contact block, a button is `--text-sm` everywhere, an
item title is `--text-lg` on Work, Life and the writing index. Don't add a size between two steps;
pick the role instead.

Headings use 500, except the hero name, panel headings and item titles, which use 600. Metadata is
sentence case in `--muted` with tabular numerals. Nothing is uppercase or letter-spaced. Anything a
visitor reads as a sentence (descriptions, news, life stories) is at least `--text-sm`;
`--text-xs` is for dates, labels and counts.

### Spacing

`--space-1`…`--space-8`: 4, 8, 12, 16, 18, 24, 32, 44px. Gaps between homepage sections are larger
and fluid (`clamp(4rem, 7vw, 6.5rem)`); gaps inside a panel stay at `--space-2`…`--space-5`.

### Layout

| Token | Value | Use |
| --- | --- | --- |
| `--width-page` | 920px | The text column on writing pages |
| `--width-grid` | 1312px | The homepage column (`.layout-wide`) |
| `--width-text` | 736px | Cap for list-row descriptions |
| `--width-wide` | 760px | Article header and article images |
| `--measure` | 600px | Running text and ledes |
| `--meta-col` | 96px | Left column of list rows |
| `--gutter` | 20–48px (`5vw`) | Page side margins |
| `--header-height` | 52px | Sticky header; also drives `scroll-padding-top` |

The homepage passes `wide` to `V2Layout`, which sets `--width-page` to `--width-grid`, so header,
hero, sections and footer share one 1312px edge. Running text keeps its own caps. Writing pages keep
the centered 920px column. `body` clips horizontal overflow.

### Shape and motion

- Radii: `--radius-sm` 4px (covers, code), `--radius` 8px (every frame), `--radius-pill` (buttons,
  view switch).
- Transitions are 150ms on colour, background and border. Data graphics draw in once with a
  left-to-right wipe when they scroll into view; hovering an entry dims its graphic's ink so the accent
  stands out, and the availability dot pulses. `prefers-reduced-motion` turns all of this off.

## Grid and breakpoints

- **Hero:** `minmax(0, 1fr) | minmax(14rem, 27rem)` with a 44px gap. The copy is vertically centered;
  the cut-out portrait is bottom-aligned and stands on the first panel's rule, so `.dense` has no
  top padding on the homepage. The hero gets its
  height from spacing between its parts (larger above 860px), never from larger parts.
- **Work view:** `.dense--work`, four full-width panels under the hero: *News*, *Research*,
  *Software* and *Experience & education*. They share one column grid, set on `#work` and the
  contact block: `--cols` columns (three; two at ≤ 1100px; one on phones) with `--work-gap` between
  them. A news item, a figure card, a role and a tool each take one column, so the same vertical
  edges run from the first news item to the contact links. Figures sit above their text, like the
  photos on the Life side, and dates sit above theirs. Don't give a list its own column widths;
  span grid columns instead (Roles span two). Writing is linked from the navigation and listed on
  the Life side only.
- **Life view:** `.dense--life`, also 12 columns: A bit about me as a four-column photo band, then
  Listening, Horror movie night and Writing as three `.panel--third`s, then On my shelves full width.
- **Section rhythm:** `--section-gap` (52–72px) between homepage sections, 16px from a section's
  rule to its heading, 18px from the heading to the content.

| Breakpoint | Changes |
| --- | --- |
| ≤ 1000px | The article contents list is hidden |
| ≤ 1100px | The Work grid goes from three columns to two; smaller tools take the cell beside the third software card; degrees run two to a row under the roles |
| ≤ 960px | The Life grid becomes one column; Life stories 2×2 |
| ≤ 860px | Hero portrait column is `clamp(15rem, 38vw, 20rem)`; the name stays on one line down to 601px and may run into the cut-out's clear margin |
| ≤ 720px | Navigation collapses into a menu panel |
| ≤ 600px | Everything is one column; figure cards become compact (an 88px figure beside an entry's title and venue only, the rest below at full width); stories are 104px-thumbnail rows; the hero puts name and lede beside a 3:4 tinted portrait tile; Life band photos 2×2 |
| ≤ 380px | Tighter header controls |

## Components

### Header and navigation

- Sticky, 52px tall, translucent `--paper` with a blur and a bottom hairline.
- Left: wordmark "Johannes Roth". Right: nav links (`--secondary`, current page in `--ink`), the view
  switch and the theme toggle.
- Nav links follow the view: Work shows *Research, Software, Writing, CV* (Writing opens the
  writing index); Life shows *About, Shelves, Writing, CV*.
- At ≤ 720px the links move into a full-width panel opened by a menu button. Escape and link clicks
  close it.

### View switch

A segmented control: `--surface` pill track, two segments, the active one on `--raised` with its 6px
dot filled with the accent. It links to `#work` and `#life`. The head script sets the mode before
first paint; the layout script syncs `aria-current`, `hidden` and `inert`, and moves focus to the
visible `h1` when focus was inside the hidden view.

### Buttons and links

- `.button`: pill with a `--line-strong` border; `.button--primary` fills with `--ink` and turns
  `--accent` on hover. Each hero has one of each.
- `.link`: standalone text link with a `--line-strong` underline that turns accent on hover.
- **Arrow rule:** `.link`s to `http` or `.pdf` get a muted `↗` from CSS. Internal and mail links,
  nav items, buttons and list-row titles have none.
- `.stretched` makes a whole entry or row clickable through one link, so each has one tab stop.

### Hero

`h1` at `--text-hero` → lede (`--text-xl`) → secondary text (`--text-md`, max 36rem) → button pair
→ optional status line with the accent dot. No eyebrow, no "now" row. On Work the secondary text is
two sentences (`heroText` in `index.astro`): position, supervisor and topic, then applied machine
learning. It stays that short, one paragraph of about five lines, so the name, buttons and portrait
fit one screen; anything longer goes into a section. It names no software projects (thingsvision
and Horrorverse live under Software). The hero's buttons are 40px tall with the same `--text-sm`
labels as every other button; the status line follows them closely. Links inside running text (`.inline-links`) are
`--ink` at weight 500 in the grey text around them, underlined on hover only, so a linked paper
title over two lines stays quiet. Work uses the Oxford-shirt portrait, Life the climbing
portrait; both are transparent 4:5 cut-outs.

### Panels

`.panel` is every homepage section: a `--line-strong` top rule, then `.panel-head` (an `h2` at
`--text-xl`, 600; an optional muted count; an optional right-aligned `.link`), an optional
`.panel-lede` (`--text-md`, up to 40rem), and the body. The page steps from the name to the section
heading, the entry title (`--text-lg`) and the text (`--text-sm`). On other pages `.panel` keeps its
16px heading.

### News

`.rows.rows--news`: six dated one-liners, newest first, one per grid column with the date above
the sentence (`news` in `index.astro`). Each links the paper, project or talk it names. The list
reads across, so six items make two rows of three or three rows of two.

### Writing rows

`.posts` lists the latest posts as `.post` rows: a 5rem 4:3 `.post-thumb` (a mask graphic from the
post's own data, or a book cover) beside the date, title and description. Thumbnails are mapped by slug
in `postThumbs` in `index.astro`; a post without one spans the full row.

### Project dialogs

An entry with `facts` gets a `Details` chip (`data-dialog="project-<id>"`) in its actions row; it
opens a native `<dialog class="project-dialog">`. The dialog
(`src/scripts/project-dialogs.ts`) shows the entry's figure large and still explorable, its title
and venue line, then three short sections (*What it is*, *What I did*, *What came out of it*), optional
`.project-related` blocks for work built on it (the Conwell replication under re:vision) and its
links as buttons (`.dialog-actions`, the first one primary). Escape, the close button and a backdrop click close it; the page behind does not scroll.
Entries and dialogs render from the same `research` and `software` lists, so each is written once.

### Items

Research opens with a `.panel-lede`: one sentence on the approach (`researchLede`).

`.item` is the one entry used for everything in Research and Software: papers, datasets,
initiatives, apps and libraries. It is a figure card, one grid column wide: a 16:10 figure on top
and the text below, so a section reads as rows of large figures. Below the figure (`.item-body`): the
title at `--text-lg` (the entry's `.stretched` link), one `.venue` line (venue or kind in `--ink`,
then year and key facts such as role, scale or usage, then an `.award` with a small trophy in the
accent), the people (`.item-people`, own name in `--ink`), a one- or two-sentence summary, and the
actions as chips. Cards in a row are equally tall and their chips sit on the bottom edge. Research
lists the papers first, then the datasets and the initiative. On phones the card is compact: a
small 4:3 figure beside the title and venue, the rest below.

`.chip` is a small pill (26px, 32px on phones) for an entry's actions: `Details` for its dialog and
any link besides the title's. The title already carries the main link, so that one is not repeated.

Smaller tools do not get cards (`.item--tools`, `tools` in `index.astro`): under a hairline, a
label and then one tool per grid column with its name and one line. In the two-column grid they
take the cell beside the third software card instead.

### List rows

`.entry`: `.entry-meta` (date) in the 96px meta column beside `.entry-title` and `.entry-text`,
separated by hairlines. On the homepage `.rows` puts the date above the text instead and drops
the rules (News, roles, degrees), one row per grid column. `.list-label` is the quiet 13px label above a list inside a section.

### No skills list

There is no skills section, tools row or per-role tags. Tools are named in the text of the
project they were used in, and the full CV (linked from the Experience & education header) carries
the keyword list.

### Timeline

Experience opens with `.timeline` across the section: one row per role or degree (label | track) on
a shared 2014–now axis with year ticks. Its labels have their own 10.5rem column (`--rail`).
Labels and ticks are `--text-xs` at every width; on phones every
other tick is hidden instead of shrinking the type. Bars are 38% ink, the current role `--accent-bright`, degrees hatched.

Below it, `.exp-lists` on the page grid: *Roles* (`.exp-list--wide`) span two columns with two
roles to a row, *Education* takes the third; in the two-column grid Education runs two to a row
under the roles. A row is the date, the title, the organisation in `--ink` and one or two
sentences on what the work was (`description` in `roles` and `education`), which is where the
page says what was built. Roles show the PhD and the three machine-learning roles before it; a
`.toggle` ("More roles") opens the other two (`earlier: true` in `roles`). All of them stay on
the timeline.

### Frames and data graphics

`.frame` is the only media container: 8px radius, `--surface` background, `overflow: hidden`.

Entries use figures drawn from each project's real data instead of photos or logos: hex
halftone dots of the Horrorverse atlas, a colour contact sheet of ReLAION photos (the one real-photo
figure, `relaion-photos.webp`), a LAION-fMRI brain slice with selective regions, the re:vision model
scores as fine bars, a pooled thingsvision similarity matrix, and per-paper figures. Most are two
alpha masks in `public/v2/graphics/` (`<name>-ink.png`, `<name>-accent.png`) painted through CSS
`mask` so they follow theme and palette, each with exactly one accent element.
`scripts/card_graphics.py` regenerates them from data outside this repo.

`src/scripts/graphics.ts` makes some explorable with a mouse: `data-hover="<name>"` loads
`<name>-hover.json` and labels the nearest point (films on the atlas, models on re:vision, category
pairs on the matrix); `data-scrub="laion-sprite"` scrubs a 16-frame sprite of brain slices with the
pointer. Touch devices keep the static image.

### Photo bands

Work has no photos; a small footer link ("Off the clock" / "Back to work") switches views.
`.stories--band` (A bit about me, on Life) shows the four life stories as four columns, photo on top.

### Shelves

Listening (Spotify embed; named so it does not repeat the "Music" story about the band) and Horror
movie night (the atlas graphic) are 152px media blocks. The cover
wall has "Reading now" (accent-ringed covers) and one dense "Loved" wall with title, author and
category as tooltip and alt text. "Books I found okay" stays in a `.disclosure`.

### Disclosures

`.disclosure` is a full-width summary row with a trailing `+`/`−` on native `<details>`.

### Contact and footer

`.contact-strip` closes both views: "Say hi" as a section heading, then the email at `--text-lg`
with a line of context in the first grid column, and the availability status and profile links
from the second column on (stacked on phones). The footer is a muted row with copyright, location and "Back to
top".

### Writing index

"A century of fear" is an interactive essay: its post has an empty body, and `[slug].astro` renders
`src/components/CenturyOfFear.astro` instead (data in `public/writing/a-century-of-fear/`, refreshed
by `scripts/century_of_fear_data.py`; styles in `src/styles/century-of-fear.css`, with its own
categorical chart palette). Its reading time comes from `postMinutes()` in `src/data/posts.ts`.

Posts with a `link` in their front matter are pieces published elsewhere: they get no article page, open the external page in a new tab, and show the host
("On horrorverse.jroth.space") instead of a reading time. The CMS has an optional "External link"
field for this.

`.page-head` (`h1` at `--text-2xl`, lede at `--text-lg`), then posts grouped by year: the year sits
in the 120px meta column, and each post has a title at `--text-lg`, a description at `--text-md`,
and a date and reading time at `--text-xs`. Each post is fully clickable; the title turns accent on hover.

### Article

- Header (max `--width-wide`): back link → `h1` (`--text-2xl`) → description lede (`--text-lg`) → date and reading time (`--text-xs`)
  beside tag `.pills`, closed by a hairline 48px above the text.
- Posts with three or more `h2`s get a sticky contents list in the right column above 1000px. Prose
  then keeps `--measure` for everything, including images, and the entry for the section in view is
  marked with an accent rule.
- `.prose`: 17px/1.75 Inter. Text blocks are capped at `--measure`, while images, image rows, and
  figures can widen to `--width-wide`. Paragraph spacing is 1.25em, `h2` sits 2em above and `h3`
  1.8em above, and both clear floats. Links have a 55%-accent underline and turn accent on hover.
  Blockquotes use a 2px `--line-strong` rule. Code uses JetBrains Mono at 0.875em on `--surface`.
  Tables scroll horizontally. Images have an 8px radius and a 1px `--line` ring.
- `.image-row` is a two-column grid (one column at ≤ 600px) with 13px muted captions.
  `.image-float-right` images float right within the text measure at `min(180px, 40%)` and stack
  at ≤ 600px.
- Image enlargement: the article script wraps each non-linked prose image in a zoom-in button and
  carries the float class across. The `<dialog>` uses `--raised`, an 8px radius, a 72% black
  backdrop, and a circular close button. It closes on the button, on a backdrop click, or with Escape.
- Footer (max `--measure`): hairline, older and newer post links (13px label over a 500-weight
  title), then "All writing" and "Have a thought? Say hi".

## Interaction and accessibility

- Focus: a 2px `--accent` outline at a 3px offset on every focusable element. Programmatic focus on
  view headings shows no ring.
- Hover changes color only, except the surface fills on buttons and icon buttons, which are limited
  to `(hover: hover)` devices.
- Skip link, `inert` on the hidden view, `aria-pressed` on the theme toggle, `aria-expanded` on the
  menu, and `aria-current` on the active view and page are all kept.
- Theme: `data-theme` on `<html>` follows the system setting (`prefers-color-scheme`) until the
  visitor uses the toggle; that choice is persisted in `localStorage` under `v2-theme` and wins from
  then on. Every color token has a dark value.

## Adding to the system

- New homepage sections are `.panel`s placed in the view's 12-column grid: full width when they
  carry figures, paired with a section of similar weight when they are short text.
- New dated or indexed items are `.entry` rows. New visual items are items with a tinted
  `.frame` and a graphic drawn from real data.
- Sizes come from the `--text-*` steps; spacing comes from `--space-*`. Colour comes only from the palette, via `--tc`.
- Labels are 13px sentence-case `.meta`. Arrows follow the arrow rule above.

## Published routes

The homepage is `/`, writing is `/blog`, and the editor is `/admin`. The `/v2` routes render the same
components with canonical links to the main routes. `/about`, `/now`, and `/projects` redirect to the
corresponding homepage sections.

`/sitemap.xml` and `/rss.xml` are small endpoints (`src/pages/sitemap.xml.ts`, `rss.xml.ts`) that list
the listed posts; `public/robots.txt` names the sitemap. Every page shares one link-preview card,
`public/og.jpg` (1200×630), which repeats the Work hero and is drawn from `scripts/og-image.html`;
the commands to regenerate it are in that file.
