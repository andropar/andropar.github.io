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
on hover and focus, the availability dot, the active view-switch dot, the current role's timeline bar,
and the award note. Life photos share one warm grade (`.photo-grade`).

### Typography

One family: **Inter** (variable, weights 400–600). **JetBrains Mono** 400 only for code in articles.

| Token | Size | Role |
| --- | --- | --- |
| `--text-xs` | 13px | Metadata: dates, venue lines, people, labels, card actions, captions, chart labels |
| `--text-sm` | 14px (15px at ≤ 600px) | Secondary text and controls: summaries, list rows, tools, navigation, buttons, links, status line |
| `--text-md` | 16px | Body text: articles, the hero text, section ledes, the contact line, post descriptions |
| `--text-lg` | 18px | Item titles (`h3`), the lede under a page title |
| `--text-xl` | 20–26px | Section headings, `h2` in articles, the hero lede, dialog titles, the contact email |
| `--text-2xl` | 28–38px | Page titles (`h1` on Writing, articles, 404) |
| `--text-hero` | 48–112px (40px at ≤ 600px) | Hero name, 600 weight, −0.045em, line height 0.95 |

These seven sizes are the whole scale. Every `font-size` in `v2.css` is one of these tokens (inline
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
- Transitions are 150ms on colour, background and border; card and timeline hovers take 200ms
  (`--duration-hover`). Data graphics draw in once with a left-to-right wipe when they scroll into
  view. Every card hovers the same way: its figure lifts 2px, its title takes the accent, and a
  graphic's ink dims so its accent stands out. The availability dot pulses.
  `prefers-reduced-motion` turns all of this off.

## Grid and breakpoints

- **Hero:** `minmax(0, 1fr) | minmax(14rem, 27rem)` with a 44px gap. The copy is vertically
  centered beside the portrait tile, which is at least 4:5 and grows to the copy's height when
  that is taller, so the two share their top and bottom edges. The hero gets its height from
  spacing between its parts (larger above 860px), never from larger parts.
- **Work view:** `.dense--work`, two rows under the hero. The first (`.work-pair`, 2fr | 1fr)
  has *Research* as compact cards two to a row (one below 1280px) in two thirds, and *News* above *Software* in
  the third beside it; both columns end on the same line (see News). Then *Experience &
  education* is the timeline across the section over a 60/40 split with a hairline between roles
  and degrees. No two consecutive sections repeat a grid. Writing is linked from the navigation
  and listed on the Life side only.
- **Life view:** `.dense--life`, also 12 columns: A bit about me as a four-column photo band, then
  Listening, Horror movie night and Writing as three `.panel--third`s, then On my shelves full width.
- **Section rhythm:** `--section-gap` (64–120px) between homepage sections and no rule; 80% of
  that between the hero and the first section; 24px from a heading to its content.

| Breakpoint | Changes |
| --- | --- |
| ≤ 1000px | The article contents list is hidden |
| ≤ 960px | The Life grid becomes one column; Life stories 2×2 |
| ≤ 860px | Hero portrait column is `clamp(14rem, 34vw, 19rem)`; the name stays on one line down to 601px |
| ≤ 767px | The first row stacks: Research, then News (no inner scrolling), then Software; the contact band puts its heading above; degrees go under the roles with a hairline between |
| ≤ 720px | Navigation collapses into a menu panel |
| ≤ 600px | Everything is one column; card figures shrink to 88px; stories are 104px-thumbnail rows; the hero puts name and lede beside a 3:4 portrait tile; Life band photos 2×2 |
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

`h1` at `--text-hero` → lede (`--text-xl`) → secondary text (`--text-md`, max 33rem) → one
primary button with an `.arrow-link` beside it → optional status line with the accent dot. No
eyebrow, no "now" row. On Work the secondary text is two sentences (`heroText` in `index.astro`):
position, supervisor and topic, then applied machine learning. It stays that short, one paragraph
of about five lines, so the name, button and portrait fit one screen; anything longer goes into a
section. It names no software projects (thingsvision and Horrorverse live under Software). The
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

`.news` inside a `.panel--side`: six dated one-liners, newest first (`news` in `index.astro`).
It sits in the side column above Software, beside Research (`.work-pair`), so it is near the top
without leading the page. The News list counts only its minimum height towards the row (`height: 0;
min-height: 9rem` above 768px), so Research sets the row's height; Software keeps its natural height at the bottom of the side column and News fills
the rest, scrolling inside with a fade at the bottom if its items don't fit (`news-scroll.ts`
removes the fade at the end of the list). Above 1280px, where Research runs two to a row, News
shows two or three items and scrolls; below that it fits. A `.news-row` has the muted date above the sentence at `--text-sm`, with a hairline under
every row but the last. Each links the paper, project or talk it names. Below 768px News goes
under Research, full width.

### Writing rows

`.posts` lists the latest posts as `.post` rows: a 5rem 4:3 `.post-thumb` (a mask graphic from the
post's own data, or a book cover) beside the date, title and description. Thumbnails are mapped by slug
in `postThumbs` in `index.astro`; a post without one spans the full row.

### Project dialogs

An entry with `facts` gets a `Details` action (`data-dialog="project-<id>"`) in its actions row; it
opens a native `<dialog class="project-dialog">`. The dialog
(`src/scripts/project-dialogs.ts`) shows the entry's figure large and still explorable, its title
and venue line, then three short sections (*What it is*, *What I did*, *What came out of it*), optional
`.project-related` blocks for work built on it (the Conwell replication under re:vision) and its
links at the foot (`.dialog-actions`: the first a primary button, the rest `.arrow-link`s). Escape, the close button and a backdrop click close it; the page behind does not scroll.
Entries and dialogs render from the same `research` and `software` lists, so each is written once.

### Items

Research opens with a `.panel-lede`: one sentence on the approach (`researchLede`).

`.item` is the one entry used for everything in Research and Software: papers, datasets,
initiatives, apps and libraries. It is a compact card. In Research (two to a row above 1280px,
one below) a square 104px figure tile (8px radius, a `--tile-edge` border) sits beside the head:
the title at `--text-md`, one `.venue` line (venue or kind in `--ink`, year, one key fact) and the
people on one line (`.item-people`, three names then "… & Hebart" for long lists, own name in
`--ink`). Venue and people never wrap (ellipsis as a last resort, so keep them short). Below, at
full width: an `.award` line with a small trophy where there is one, the summary, and the actions.
Every head row is at least `--head-min` (7rem) tall, room for a three-line title, so all heads
match. Each card spans three rows of the list's grid as a subgrid (head, summary, actions), so
cards side by side start their summaries and actions on the same lines. Research lists the papers
first, then the datasets and the initiative.

Software sits in the side column (`.item--side` cards, 80px 4:3 figure) in two `.item-group`s
under a `.list-label`: *Research tools* (thingsvision, then the smaller tools as one-line links in
a `.tool-list`: the name in `--ink` with an arrow and a few muted words) and *Side projects*
(Horrorverse, Scribble). A side card puts its summary beside the figure (`.item-summary`) in place
of the venue line and has no summary row; the kind and the numbers are in its Details dialog.

`.card-actions` is the row of text actions at the bottom of every card: `Details` for its dialog,
then every link of the entry (`Paper ↗ · Code ↗`), the first repeating the title's target so
each card shows where it leads. They are `--ink` at 13px and 500, accent on hover, with a muted dot
between them; the row clips the dot before the first action of a line, also when it wraps. There
are no pill buttons on cards.

### List rows

`.entry`: `.entry-meta` (date) in the 96px meta column beside `.entry-title` and `.entry-text`,
separated by hairlines. On the homepage `.rows` puts the date above the text instead and drops
the rules (roles and degrees), stacked in one column. `.list-label` is the quiet 13px label above a list inside a section.

### No skills list

There is no skills section, tools row or per-role tags. Tools are named in the text of the
project they were used in, and the full CV (linked from the Experience & education header) carries
the keyword list.

### Timeline

Experience opens with `.timeline` across the section: one row per role or degree (label | track) on
a shared 2014–now axis with year ticks. Its labels have their own 10.5rem column (`--rail`).
Labels and ticks are `--text-xs` at every width; on phones every
other tick is hidden instead of shrinking the type. Bars are 38% ink, the current role `--accent-bright`, degrees hatched.
Each row is a link (`a.tl-row`) to its entry below, so the chart is reachable by keyboard.

Below it, `.exp-lists` splits 60/40: *Experience* on the left, *Education* on the right behind a
vertical hairline, each a single stacked column (under 768px Education goes below, behind a
horizontal hairline). A row is the date, the title, the organisation in `--ink` and one or two
sentences on what the work was (`description` in `roles` and `education`), which is where the
page says what was built. Experience shows the PhD and the three machine-learning roles before it;
a `.toggle` ("More roles") opens the other two (`earlier: true` in `roles`). All of them stay on
the timeline. Education ends in a `.list-note` (13px, muted) that explains the German grade scale.

The chart and the lists point at each other (`src/scripts/experience-sync.ts`). Every bar and
entry carries `data-exp` with the same key (`key` in `roles` and `education`; the doctorate points
at the PhD's bar with `bar`). Hovering a bar, or focusing it with the keyboard, marks its entry
(date in the accent) and dims the other bars and entries to 55%; hovering an entry turns its bar
to the accent the same way. A bar whose entry is in the closed "More roles" disclosure marks the
disclosure's summary instead, and following the bar's link opens it.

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

Listening (Spotify embed; named so it does not repeat the "Music" story about the band) and Horror
movie night (the atlas graphic) are 152px media blocks. The cover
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
