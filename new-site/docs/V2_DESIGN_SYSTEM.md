# V2 design system

This document describes the system implemented in `src/styles/v2.css` and used by
`src/layouts/V2Layout.astro`, `src/pages/index.astro`, `src/pages/blog/index.astro`, and
`src/pages/blog/[slug].astro`. Every value below exists as a CSS custom property or a named
component class in that stylesheet.

## Direction

A calm page on warm off-white paper. **Whitespace goes between blocks; inside a block, information
sits tight.** Quality comes from proportion, alignment, whitespace and typographic contrast, not
from decoration: no figure labels, no dot grids, no extra display font. One sans-serif family, three
clear ink steps, and colour used sparingly: a muted four-colour palette appears only in data
graphics and as faint tints behind them. Personality comes from the writing, the two portraits, the
personal photos, and figures drawn from the projects' own data, each in its own style.

Homepage sections are set apart by space, not by rules, and consecutive sections never repeat the
same column grid: each lays its content out the way that content reads best. Hairlines stay where
they clarify structure inside a section (list rows, a column split, the tools strip, the footer).

Work and Life share the hero, panel, item, list-row and photo-band components. The writing index and
articles use the same header, type scale, list rows and link styles.

The two hero bodies share the height of the taller body. The layout measures their natural size
after fonts load and whenever the page width changes, so switching Work/Life keeps the next section
at the same vertical position.

## Tokens

### Color

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--paper` | `#faf9f6` | `#141513` | Page background, header (85% with a 12px blur) |
| `--surface` | `#f1efea` | `#1d1f1c` | Media frames, the portrait tile, view-switch track, code |
| `--raised` | `#ffffff` | `#242622` | Elevated and hover surfaces: active view-switch segment, button hover, dialogs |
| `--band` | `#f3f1ec` | `#1b1c1a` | The contact band and homepage footer |
| `--ink` | `#141414` | `#ecebe6` | Headings, primary button fill, names and links inside grey text |
| `--secondary` | `#4b4b4b` | `#bdbcb4` | Body copy: descriptions, ledes, nav links |
| `--muted` | `#727272` | `#94938b` | Metadata, dates, people, captions, arrows |
| `--line` | `#e6e4dd` | `#2e302c` | Hairlines: list rows, column splits, footer |
| `--line-strong` | `#d3d0c7` | `#464942` | Button borders, link underlines |
| `--tile-edge` | black at 4% | white at 6% | 1px border that keeps the pale figure tiles crisp on the paper |
| `--on-ink` | `#ffffff` | `#141513` | Text on ink or accent fills |

`--muted` is `#727272`, not a lighter grey: it is the lightest value that keeps 13px metadata at a
4.5:1 contrast on `--paper`.

**Palette.** Four colours, `--q1` blue `#5b7cf0`, `--q2` pink `#ec7fa3`, `--q3` yellow `#e9b949` and
`--q4` orange `#ee9560`, mapped to `--p1`…`--p4`. Life (`[data-v2-mode='life']` on `<html>`) rotates
the mapping (pink first) and warms the page a step further (`--paper` `#fbf8f3`, `--surface`
`#f3eee6`, `--band` `#f5f0e8`; dark `#161412`, `#201d1a`, `#1d1a17`). `--accent-bright` is
`--p1`; `--accent` is `--p1` mixed 78% with black (60% with white in dark mode) so text stays legible.

Each research or software entry takes the next palette colour as `--tc` (`:nth-child(4n+…)`). Its frame gets a 7%
tint of `--tc` over `--surface`, the graphic's ink is `--ink` mixed with 28% `--tc`, and the graphic's
single accent element is the full `--tc`. Nothing else on the page is coloured, apart from `--accent`
on hover and focus, the availability dot, and the active view-switch dot. Life photos share one warm grade (`.photo-grade`).

### Typography

One family: **Inter** (variable, weights 400–600). **JetBrains Mono** 400 only for code in articles.

| Token | Size | Role |
| --- | --- | --- |
| `--text-xs` | 13px | Metadata: dates, venue lines, people, labels, card actions, captions, chart labels |
| `--text-sm` | 14px (15px at ≤ 600px) | Secondary text and controls: summaries, list rows, tools, navigation, buttons, links, status line |
| `--text-md` | 16px | Body text: articles, the hero text, the Research focus text, section ledes, the contact line, post descriptions, card titles on Work |
| `--text-lg` | 18px | Item titles (`h3`), the lede under a page title |
| `--text-xl` | 20–26px | Section headings, `h2` in articles, the hero lede, dialog titles, the contact email |
| `--text-2xl` | 28–38px | Page titles (`h1` on Writing, articles, 404) |
| `--text-hero` | 48–112px (one line, 32–44px, at ≤ 600px) | Hero name, 600 weight, −0.045em, line height 0.95 |

These seven sizes are the whole scale. The Work view uses only five of them: 13, 14, 16 and 26px
and the name (the hero text and the Research focus text are both 16px; card titles are 16px). Every `font-size` in `v2.css` is one of these tokens (inline
code at `0.875em` is the one exception), and a role has the same size wherever it appears: a status
line is `--text-sm` in the hero and in the contact block, a button is `--text-sm` everywhere, an
item title is `--text-lg` on Work, Life and the writing index. Don't add a size between two steps;
pick the role instead.

Headings use 500, except the hero name, panel headings and item titles, which use 600. They are
set tight: −0.025em tracking (−0.02em at 18px) and a line height of 1.15 to 1.25. Body copy runs at
1.55 to 1.6, and standalone paragraphs (the hero text, a section lede) are capped near 60
characters a line. Metadata is sentence case in `--muted`; dates, years and figures use tabular
numerals wherever they appear. Nothing is uppercase or letter-spaced. Anything a
visitor reads as a sentence (descriptions, news, life stories) is at least `--text-sm`;
`--text-xs` is for dates, labels and counts.

### Spacing

`--space-1`…`--space-8`: 4, 8, 12, 16, 18, 24, 32, 44px. Gaps between homepage sections are larger
and fluid (`--section-gap`: 64px on a phone, 96 to 120px on a desktop); gaps inside a panel stay
at `--space-2`…`--space-6`.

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

- Radii: `--radius-sm` 4px (covers, code), `--radius` 8px (small frames and thumbnails),
  `--radius-lg` 16px (the portrait tile, figure tiles, Life photos, dialogs), `--radius-pill`
  (the hero button, the view switch).
- Transitions are 150ms on colour, background and border; card hovers take 200ms
  (`--duration-hover`). Every card hovers the same way: its figure lifts 2px, its title takes the
  accent, and a graphic's ink dims so its accent stands out. Motion only answers the visitor:
  graphics are drawn from the start (no scroll-in reveal) and the availability dot stays still.
  `prefers-reduced-motion` turns the hover transitions off.

## Grid and breakpoints

- **Hero:** `minmax(0, 1fr) | minmax(14rem, 27rem)` with a 44px gap. The copy is vertically
  centered beside the portrait tile, which is at least 4:5 and grows to the copy's height when
  that is taller, so the two share their top and bottom edges. The hero gets its height from
  spacing between its parts (larger above 860px), never from larger parts.
- **Work view:** `.dense--work`. Under the hero, `.work-pair` (1fr | 1fr) puts *Research focus*
  (`#focus`, two paragraphs of the bio) beside *News*, both ending on the same line (see News).
  Then *Research* full width as cards two to a row (one at ≤ 960px), *Software* as two groups side
  by side (*Research tools* | *Side projects*), and *Experience & education* as a 60/40 split with
  a hairline between roles and degrees. No two consecutive sections repeat a grid. Writing is linked from the navigation
  and listed on the Life side only.
- **Life view:** `.dense--life`, also 12 columns: A bit about me as a four-column photo band, then
  Listening (a `.panel--third`) beside Writing (`.panel--two-thirds`: the latest posts as text, two to
  a row, each under a hairline), then On my shelves full width.
- **Section rhythm:** `--section-gap` (64–120px) between homepage sections and no rule; 80% of
  that between the hero and the first section; 24px from a heading to its content.

| Breakpoint | Changes |
| --- | --- |
| ≤ 1000px | The article contents list is hidden |
| ≤ 960px | The Life grid becomes one column; Life stories 2×2 |
| ≤ 860px | Hero portrait column is `clamp(14rem, 34vw, 19rem)`; the name stays on one line down to 601px |
| ≤ 767px | The first row stacks: Research focus, then News (no inner scrolling); the Software groups stack; the contact band puts its heading above; degrees go under the roles with a hairline between |
| ≤ 720px | Navigation collapses into a menu panel |
| ≤ 600px | Everything is one column; card figures shrink to 88px; stories are 104px-thumbnail rows; the hero leads with a wide 16:10 portrait tile (head to chest), then the name on one line (`clamp(2rem, 10.2vw, 2.75rem)`), the lede, text, buttons and status, the same on Work and Life; Life band photos 2×2 |
| ≤ 380px | Tighter header controls |

## Components

### Header and navigation

- Sticky, 52px tall, `--paper` at 85% with a 12px blur and a bottom hairline, so content never
  ghosts through it.
- Left: wordmark "Johannes Roth". On the homepage it is hidden while the hero's heading is on
  screen (the name would stand there twice) and fades in once that has scrolled under the header:
  the head script sets `.brand-at-top` on `<html>` before first paint, and an
  `IntersectionObserver` in the layout script keeps it in step. It keeps its space. Right: nav links (`--secondary`, current page in `--ink`), the view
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

- `.button`: pill with a `--line-strong` border, `--raised` on hover; `.button--primary` fills
  with `--ink` and turns `--accent` on hover. Pills are for the hero's one button, the view switch
  and a dialog's main action. Nothing on a card is a pill.
- `.arrow-link`: the text link beside a primary button (`Get in touch →`; `↗` when it leaves the
  site), `--ink` at 500, accent on hover.
- `.link`: standalone text link with a `--line-strong` underline that turns accent on hover.
- **Arrow rule:** `.link`s to `http` or `.pdf` get a muted `↗` from CSS. Internal and mail links,
  nav items, buttons and list-row titles have none.
- `.stretched` makes a whole entry or row clickable through one link, so each has one tab stop.

### Hero

`h1` at `--text-hero`, then a lede (`--text-xl`, Life only), then the secondary text (`--text-md`,
max 36rem, 12px between paragraphs), one primary button with an `.arrow-link` beside it, and an
optional status line with the accent dot. No eyebrow, no "now" row. On Work there is no lede line:
the name is followed directly by the first paragraph of Johannes's bio (`heroText` in
`index.astro`, his wording; change it only with him). The other two paragraphs are the Research
focus section under the hero (`focusText`, `.focus-text`, 16px like the hero text). The portrait tile grows with the text. The
button is 40px tall with the same `--text-sm` label as every other button; the status line follows
closely. Links inside running text (`.inline-links`) are `--ink` at weight 500 in the grey text
around them, underlined on hover only, so a linked paper title over two lines stays quiet.

The portrait is a transparent cut-out in a quiet tile (`.hero-portrait`: `--surface`, 16px radius,
no pattern or caption). The figure rises from the tile's bottom edge with 7% of the tile's height
clear above the head. Work uses the Oxford-shirt portrait, Life the climbing portrait.

### Panels

`.panel` is every homepage section: `.panel-head` (an `h2` at `--text-xl`, 600; an optional muted
count; an optional right-aligned `.link`), an optional `.panel-lede` (`--text-md`, up to 34rem),
and the body. On the homepage a panel has no top rule; `--section-gap` sets it apart. The page
steps from the name to the section heading, the entry title (`--text-lg`) and the text
(`--text-sm`). On other pages `.panel` keeps its rule and 16px heading. `.panel--split` puts the
heading in a quarter-width column beside the content (News; the contact band does the same).

### News

`.news` inside a `.panel--side`: dated one-liners, newest first (`news` in `index.astro`), from the
Cosyne 2021 poster to the NeurIPS 2026 paper. It sits beside the Research focus text
(`.work-pair`). Above 768px the list counts only its minimum height towards the row (`height: 0;
min-height: 8rem`), so the text sets the row's height and the list ends on its last line, also
when scrolled to the end. The list scrolls inside, with an always-visible 4px scrollbar, a fade at
the bottom and an "Older news ↓" strip over the faded part that scrolls by most of a screenful;
`news-scroll.ts` sets `.is-end` at the end of the list, which removes the fade and hides the strip.
A `.news-row` has the muted date above the sentence at `--text-sm`, with a hairline under every
row but the last. Each links the paper, project or talk it names. Below 768px News goes under the
focus text, full width, with no inner scrolling: it shows the three latest items, and "Older news ↓"
under them opens the rest (`.is-open`) and goes away.

### Writing rows

`.posts` lists the latest posts as `.post` rows: a 5rem 4:3 `.post-thumb` (a mask graphic from the
post's own data, or a book cover) beside the date, title and description. Thumbnails are mapped by slug
in `postThumbs` in `index.astro`; a post without one spans the full row.

### Project dialogs

Every Research and Software card opens a native `<dialog class="project-dialog">`: the card's title
is a `button.stretched.card-open` (`data-dialog="project-<id>"`) over the whole card, and the action
row starts with a muted "Details" that clicks pass through. The dialog
(`src/scripts/project-dialogs.ts`) is narrow (42rem): the card's figure as a 104px square beside the
title, venue line and people, then three short sections one under the other (*What it is*, *What I
did*, *What came out of it*), optional `.project-related` blocks for work built on it (ReLAION-natural
under the sampling paper; re:vision and the Conwell replication under LAION-fMRI) and its links at
the foot (`.dialog-actions`: the first a primary button, the rest `.arrow-link`s). Escape, the close
button and a backdrop click close it; the page behind does not scroll. Entries and dialogs render
from the same `research` and `software` lists, so each is written once.

### Items

`.item` is the one entry used for everything in Research and Software. It is a compact card: a
square 104px figure tile (8px radius, a `--tile-edge` border) beside the head: the title at
`--text-md` (a `short` title of one line where the full one is long; the full title is in the
dialog and the tooltip), one `.venue` line (venue or kind in `--ink`, year, one key fact) and the
people on one line (`.item-people`, three names then "… & Hebart" for long lists, own name in
`--ink` at 600). Venue and people never wrap. Below, at full width: the summary (about 200
characters, three lines at two to a row, so the cards match) and the actions. Every head row is at
least `--head-min` tall, so all heads match. Each card spans three rows of the list's grid as a
subgrid (head, summary, actions), so cards side by side start their summaries and actions on the
same lines. An award goes into the summary as a sentence, not a badge. Research is ordered by date,
newest first.

Software has two `.item-group`s side by side under `.list-label`s: *Research tools* (thingsvision,
then the smaller tools as one-line links in a `.tool-list`: the name in `--ink` with an arrow and a
few muted words) and *Side projects* (Horrorverse, Scribble). Each group is a label, a lead card and a second block under a hairline
(`.item-group-second`: the tool list, or the second project); the groups share three rows as a
subgrid, so both hairlines sit on one line and both columns end together, the tools spreading over
the second row to match Scribble's height. These `.item--side` cards put their summary beside the
figure (`.item-summary`) in place of the venue line and have no summary row.

`.card-actions` is the row at the bottom of every card: "Details" (muted), then every link
of the entry (`Paper ↗ · Code ↗`). Links are `--ink` at 13px and 500, accent on hover, with a muted
dot between them; the row clips the dot before the first action of a line, also when it wraps.
There are no pill buttons on cards.

### List rows

`.entry`: `.entry-meta` (date) in the 96px meta column beside `.entry-title` and `.entry-text`,
separated by hairlines. On the homepage `.rows` puts the date above the text instead and drops
the rules (roles and degrees), stacked in one column. `.list-label` is the quiet 13px label above a list inside a section.

### No skills list

There is no skills section, tools row or per-role tags. Tools are named in the text of the
project they were used in, and the full CV (linked from the Experience & education header) carries
the keyword list.

### Experience and education

`.exp-lists` splits 60/40: *Experience* on the left, *Education* on the right behind a vertical
hairline, each a single stacked column (under 768px Education goes below, behind a horizontal
hairline). There is no chart. A row is the date, the title, the organisation in `--ink` and one or
two sentences on what the work was (`description` in `roles` and `education`). Experience shows the
PhD and the three machine-learning roles before it; a `.toggle` ("More roles") opens the other two
(`earlier: true` in `roles`). Education ends in a `.list-note` (13px, muted) that explains the
German grade scale.

### Frames and data graphics

`.frame` is the only media container: `--surface` background, `overflow: hidden`, an 8px radius
for small frames and 16px for the portrait tile, figure tiles and Life photos.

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

Listening is the Spotify embed alone (152px; named so it does not repeat the "Music" story about
the band). The cover
wall has "Reading now" (accent-ringed covers) and one dense "Loved" wall with title, author and
category as tooltip and alt text. "Books I found okay" stays in a `.disclosure`.

### Disclosures

`.disclosure` is a full-width summary row with a trailing `+`/`−` on native `<details>`.

### Contact and footer

`.contact-strip` closes both views as a band on `--band` that runs to the window's edges and
continues through the footer, so the page ends on its own surface. "Say hi" stands in the
quarter-width column, as the News heading does; beside it the email at `--text-xl`, a line of
context, the availability status and the profile links. A click on the address also copies it and
shows "Copied" beside it for a moment (`src/scripts/copy-email.ts`); the link still opens the mail
app. The footer is a row with copyright, location and "Back to top" behind a hairline.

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
- Hover changes color only, except the surface fills on buttons and icon buttons and the 2px lift
  of a card's figure, which are limited to `(hover: hover)` devices.
- Skip link, `inert` on the hidden view, `aria-pressed` on the theme toggle, `aria-expanded` on the
  menu, and `aria-current` on the active view and page are all kept.
- Theme: `data-theme` on `<html>` follows the system setting (`prefers-color-scheme`) until the
  visitor uses the toggle; that choice is persisted in `localStorage` under `v2-theme` and wins from
  then on. Every color token has a dark value.

## Adding to the system

- New homepage sections are `.panel`s, full width, with no rule above. Give a new section a
  layout that differs from the sections before and after it.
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
