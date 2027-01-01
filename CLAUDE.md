# bb.style

Static site served by GitHub Pages from `main`. Plain HTML, CSS and JS: no build step, no dependencies.
`node serve.js` previews it at http://localhost:8000.

## Site-wide

- **Style**: succinct, clean, open. Bodoni Moda for display, JetBrains Mono for text, one orange accent.
- **Theme**: follows the browser (`prefers-color-scheme`) until the reader picks Light or Dark with the switch
  at the top right of every page (`theme.js`, loaded in each page's `<head>`); the choice is remembered.
  Colours come from the tokens at the top of `style.css`; never hard-code a colour that has to change between
  light and dark. Dark values are written twice (browser setting, reader's choice): keep the two blocks equal.
- **Loading comes first**: no images or video where inline SVG and CSS will do, no extra font files,
  nothing fetched that the page does not need.
- **Nothing unnecessary**: every line has to earn its place, and each thing is written once.
  - A page's `<head>` holds only: charset, viewport, `color-scheme`, `theme.js`, title, description, `noindex` where
    wanted, canonical, icon, the six `og:` tags, `twitter:card`, the fonts, the stylesheets. No keywords, no author,
    no `twitter:` copies of the `og:` tags, no analytics snippet.
  - Analytics lives only in `script.js`, which every page loads last.
  - The reader's saved choices (theme, and language on cooking pages) are applied only by `theme.js`.
  - The two link looks, the switch look and the focus ring are each defined once in `style.css`; a new link or
    button joins the existing selector instead of repeating the declarations.
  - No fallbacks for browsers from before 2023, no unused tokens or classes, no console output.
- **Homepage**: Projects, Experience, Blog, Cooking and Video & Photography are links of the same level, in one row.
  A page with nothing on it yet is not linked from the homepage (Research, for now); it says "Coming soon" in the
  shared `.soon` line, never in a pill.
- **Consistency**: every page is built from the same parts as the homepage. A new or changed page must have:
  - the background layers with the animated `#nn-canvas` and `script.js`;
  - `theme.js` in `<head>` (it adds the Light / Dark switch, `.switch`, at the top right);
  - a back link at the top left (`← bb.style`, or `← <parent page>` one level down);
  - a title in bold Bodoni with the orange full stop (in every language), and an orange uppercase kicker above it;
  - the same foot: page links in the homepage link style (`nav.links.nav-foot`: Home, Projects, Experience, leaving
    out the page itself; a page one level down puts its parent first), then the contact line (`.contact`);
  - a tab title of the form `<Page> | BB.STYLE`, and a share image (`og.png`, or the page's own).
  The frame these are built from (`.back-link`, `.page`, `.page-title`, `.lede`, `.nav-foot`, `.soon`, the number
  cards) lives once in `style.css`. A page's own `<style>` holds only what that page alone needs; never copy the
  frame into a page.
  Comfort, on every page: nothing a visitor has to read is smaller than 12px; on touch screens every link and
  switch answers to a finger-sized area (the `pointer: coarse` block in `style.css`); going from page to page is
  a short cross-fade (`@view-transition`), switched off for readers who ask for reduced motion.
  Links are underlined text in one of the homepage's two styles (`.links a` / `.cta a` for main links,
  `.cta a.quiet` for quiet ones). No pill buttons, no filled buttons.
  `projects/memory-evaluator.html` is a generated report: its site look lives in the marked
  "site chrome" blocks in that file (head tags and analytics, palette, background, back link, the "On this page"
  jump links and the Top link, foot and contact line) and has to be re-applied if the report is regenerated.
  The same block keeps the report readable on a phone: long strings wrap, small print is 12px, and one question's
  answers swipe sideways instead of stacking.
- **Found by search**: a page's description is at most 155 characters, the length a search result shows.
  `sitemap.xml` lists only the pages that may be indexed; when one of them changes, set its `lastmod` to that day.
- **`404.html`** is what GitHub Pages shows for any address that does not exist, at any depth, so its links and
  files start with `/`. It is never shared or indexed: no canonical, no `og:` tags, not in the sitemap.

## Projects (`projects.html`)

- Under the lede, one link per project (`nav.cta.pick`) jumps straight to it, so nobody has to scroll to find a
  project. A new project gets an `id` and a link there.
- Each project is told in this order: kicker, title, one-line tagline, **links** (live thing first, then evidence,
  then GitHub), **one picture**, four numbers, then at most two short paragraphs (the question, what it shows).
- The long write-up is not on this page. It lives in the project's GitHub README, which the page links to.
- The picture is drawn in HTML, CSS and inline SVG from the site tokens, so it follows the theme and reflows on a
  phone. A chart shows real numbers taken from the evidence, with the same numbers readable as text beside the bars.
- Mini studio carries a second picture above its chart: the system diagram (`.sys`), because how it is put together
  is what a visitor asks first. It is the same diagram as `docs/system.svg` in the mini-studio repository, in fewer
  words; change the two together. On a phone its layers stack in reading order and the database comes last.
- No em dashes, as on the rest of the site.

## Blog (`blog.html`, `blog/`)

- `blog.html` is a numbered list, like the cooking index. A post lives in `blog/` with its share image (1200 x 630)
  beside it, and its back link goes to the blog. Papers are not blog posts; they get a section of their own.
- What every post shares is written once, in `blog/blog.css` and `blog/blog.js` (loaded after `script.js`): the wide
  page, the opening, a section, the bars, the buttons, the list, the line to copy, the fine print. A post's own
  `<style>` and script hold only its own pictures and toys.
- To add a post: copy an existing one, make its share image in the same look (dark, kicker, title with the orange
  full stop, one italic line), then add a row to `blog.html` and an entry to `sitemap.xml`. Posts that belong
  together link to each other with a `.cta` link at the end of the section the link is about.
- **Calm and easy to read.** The post title tops out at 3rem and section titles at 2rem. Text is 1rem JetBrains Mono in
  the full text colour. Each section makes one point in two or three short paragraphs, with one picture or one thing to
  play with beside it (up to 1240px wide; one column under 900px). Extra charts and results go in the fine print.
- **Nothing moves behind the words.** In a post the sparks keep to the outer margins, and are off under 1300px. An
  opening animation plays twice, then rests.
- **No boxes, no mascots, no jokes in the margin.** Hairlines and open space do the separating.
- Say it short and plainly. Something to play with beats another paragraph.
- Motion explains. Readers who ask for reduced motion get the finished picture, and without JavaScript every chart is
  simply there. Every number is readable as text. Words put in a model's mouth are labelled as mine.
- What a test does not show is always visible in the fine print; only the data tables fold away.
- `writing/the-reason.html` only forwards to the first post, which was published there first.

## Video & Photography (`photography.html`, `photography/`)

- **Only web-size, watermarked copies are ever committed.** This repository is public: never add an original
  or full-resolution photograph, not even temporarily. The same goes for the film and the clips it is cut from.
- Make the copies with `python3 tools/prepare-photos.py --start <next number> <originals...>` (needs Pillow).
  It drops all camera data (including location) and writes three files per photo: `NN-s.webp` (720 px wide),
  `NN-l.webp` (1600 px on the long side; nothing larger is published), both stamped `@bb.style` at the bottom
  centre from `tools/watermark.png` and carrying author and copyright, and `NN-a.webp` (96 px, colours only).
- **The first screen is the film** *Catch.* (`photography/story.mp4`, with its still `story.webp`): an animated
  short generated with AI from the five photographs. It is as wide as a photograph, so the title keeps its margin
  on the left; the margin on the right says what it is (kicker, title, two short paragraphs, one link to the
  generator's repository). Where the title goes above, this text goes below the film. It has to tell a reader who
  has never heard of it three things in plain words: the film is AI-generated, the photographs are mine and left
  as they are, and which tool made it. The film starts by itself when its screen is showing, without sound
  (browsers allow nothing else); "Sound on" beside the link turns the music on. It stops once the visitor scrolls
  on, goes on when they come back, and returns to its still at the end. Readers who ask for reduced motion, and
  those without JavaScript, start it themselves, and until then only its still is fetched.
  One push moves from it to the first photograph. The page is named for both: "Video & Photography".
  To publish a new cut: `python3 tools/prepare-photos.py --story <finished film> --poster <seconds>` (needs
  ffmpeg), which makes it web-size, stamps it and keeps its music. The cut itself is made outside this repository.
- Below it the page is a full-screen reel, made to impress at first sight: one photograph per screen, shown whole
  (never cropped), with the entire background taking on that photograph's colours from its `-a` copy.
  While a photograph is showing, the colours of the next one glow along the bottom of the background.
  Scrolling slides the next photograph up over the current one as its colours rise to fill the screen;
  the pointer makes photo and backdrop lean slightly. The title sits in the margin to the left of the photograph;
  where the window is too tall or narrow to leave that margin, it goes above the photograph, never over it.
- **Among the photographs nothing moves until the visitor does** (the film above them is the one thing that plays
  by itself). No previews, no nudges, no edge of the next photograph showing:
  moving pictures made the page look messy. The only cue is the scroll sign in the band the photograph leaves
  free at the bottom of the first screen: a small mouse with a moving wheel and "Scroll" ("Swipe up" on touch
  screens). A rail of ticks on the right shows how many photographs there are and jumps to any of them.
- **One push moves exactly one photograph**, always ending in the same smooth glide: one wheel notch
  however small, one trackpad swipe (its fading tail is ignored), one arrow key, one click, one swipe.
  Never rely on the browser's scroll snapping alone for the wheel: a single notch springs back.
- To add a photo, paste the two pieces of markup the tool prints: an `<img>` into `.ambient` and a
  `<li class="frame">` into `.frames`, in the same order. Write a plain description as `alt`.
  Do not invent titles or places.
- Under each photograph's left corner is the year it was taken (`.when`; pass `--year` to the tool), and nothing else.
- Each photograph has its own address: `photography.html#photo-03` opens on the third, and the address follows
  the photograph being shown.
- The count at the bottom right ("01 / 05") opens the overview: every photograph at once, shown whole, to jump
  to any of them. Its pictures are not fetched until it is opened.
- `photography/share.jpg` is the picture shown when the page is shared. Remake it with
  `python3 tools/prepare-photos.py --share 01` if the first photograph changes.
- Only the current photograph and its neighbours are rendered, so the rest are not downloaded until needed.
  Without JavaScript the page is one full-height photograph after another.
- **One take** (`photography/film.mp4`) is the photographs as one moving take: it rests on each photograph while
  only its weather moves, then travels to the next. It opens from the One take link (bottom left; beside the kicker
  where the title sits above the photograph) and plays in a sheet of its own. It never plays by itself and
  nothing of it is fetched before the click. Without JavaScript the link opens the file.
- One take is generated from the published photographs, and the sheet says so; keep that line. To remake it:
  crop the watermark off each photograph (generators smear it); make one clip per photograph with it as the
  first frame and a locked camera, and one clip per pair with one photograph as the first frame and the next as
  the last; then `python3 tools/prepare-photos.py --film <clips in playing order>` (needs ffmpeg) cross-fades
  them together, makes the result web-size (1280 px on the long side), stamps it and drops any sound.

## Cooking (`cooking.html`, `cooking/`)

Design principles. These always hold:

1. **Every temperature is written in °C with its °F alongside**, e.g. `55°C (131°F)`. Never one without the
   other: in text, in the key numbers, in drawing labels and in the index.
2. **Everything is in English and Chinese.** Each piece of text is a pair of sibling elements,
   `lang="en"` and `lang="zh"`. Drawing descriptions and the tab title use `data-en` / `data-zh`.
   A cooking page is marked by `data-lang` on `<html>`; its language switch is a `.switch` in the markup, which
   `theme.js` moves into the corner beside the theme switch.
   Each version is pure: no Chinese in the English view, no English words in the Chinese view
   (units such as °C, the site name, and names with no Chinese form such as GitHub are fine). Pages open in English; Chinese is shown only
   after the reader picks it, and that choice is remembered.
   Chinese uses the reader's system fonts; do not add a Chinese web font.
3. **One page per dish.** `cooking.html` only lists dishes (one `<li>` each), so it stays light at 100+ dishes.
   A dish page carries only its own drawings.
4. **Every step is drawn**: an inline SVG line drawing that plays as a short loop while on screen.
   Drawings use the classes in `cooking/cooking.css` (`ln`, `pa`, `ac`, `tint`, ...) so they follow the theme.
   Loops reused across dishes live in `cooking.css`; a loop only one dish uses lives in that dish's `<style>`.
5. Keep the recipe to what was actually given: the numbers that matter, short steps, no invented quantities.

To add a dish: copy an existing page in `cooking/` (they share one structure), write the steps and their
drawings, then add one row to the list in `cooking.html`.

## Data center jobs (`datacenter-jobs.html`)

- The job site is not part of this site. It is the Data Center Job Index, built every day by the Jobpilot
  repository (`dcwatch/pages.py`) into a storage bucket and served from there: `https://storage.googleapis.com/dcjobs-121e61db/index.html`.
- `datacenter-jobs.html` only forwards to it, so `bb.style/datacenter-jobs` is a short address to share. It is not
  in the sitemap and asks not to be indexed. If the job site moves, change the address here and in the project's
  links on `projects.html`.
- The project's numbers on `projects.html` are a dated snapshot (the date is in the figure note); the live numbers
  are on the job site.

