# Ray Qin — RQS research, engineering, and poetry

Ray Qin’s bilingual personal site introduces his investment research, consulting and engineering work. The opening landscape, five-photo album and links to X and Telegram lead into the five research theses. RQS is Ray’s personal research system. Consulting inquiries go to Ray directly. There is no public investment product.

The English and Chinese homepages present five working theses in Ray’s voice. A short paragraph under each headline explains the reasoning and what he watches. The headline links to the corresponding research passage for the full argument, what would change his mind, and primary sources. A US housing note follows the five theses. Engineering projects, essays, and Jian Qin’s poetry and art collection have separate links on the homepage. The local review viewer opens the English homepage at desktop and phone sizes.

The website is static. Its small generator and checks use Node.js standard-library modules; the local preview uses Python 3. No npm installation, framework, API, database, analytics service, or recurring job is required.

## Source and generated files

| Edit here | Responsibility |
| --- | --- |
| `tools/build.mjs` | Page templates, shared navigation/footer, bilingual interface copy, metadata, routes, and sitemap |
| `tools/outlook.mjs`, `assets/theses.css`, `assets/theses.js` | Bilingual public research theses, homepage introduction, primary sources and research layout |
| `tools/housing-note.mjs`, `assets/outlook.css` | Bilingual housing note, national Census estimates, table definitions and calculation |
| `tools/projects.mjs`, `assets/projects.css`, `assets/projects.js` | Projects, previous work, ways to collaborate and keyboard-accessible photo and video views |
| `tools/art.mjs` | Bilingual art overview, homepage collection link, and artwork detail templates |
| `tools/site-index.mjs`, `assets/search.js`, `assets/search.css` | Public bilingual index, local filtering, shareable queries and no-script browsing |
| `tools/browser-qa.py`, `tools/social-cards.py` | Optional Chrome checks and local export of social previews |
| `assets/fonts/` | Self-hosted Latin fonts DM Sans and Newsreader, with both SIL Open Font Licenses |
| `_portfolio/articles.json` | Original article paragraphs, publication timestamps, source links, bilingual summaries, and separately labeled Chinese reading translations |
| `_portfolio/projects.json` | Project descriptions, contributions, status, limits, and image captions |
| `_portfolio/artworks.json` | Five supplied artworks: original poems, reading translations, author/source attribution, commentary, source links, and original-image hashes |
| `assets/ray.css` | Shared typography, layout, responsive styles, and reduced-motion behavior |
| `assets/art.css` | Artwork grids, uncropped detail images, and poem layouts |
| `assets/ray.js` | Photo viewer, copy-link action, and reading progress |
| `media/` | Reviewed public photographs, development previews and existing assets |

Edit the source and regenerate; do not maintain separate hand-edited versions of the generated pages. Commit the generated HTML alongside its source because GitHub Pages serves the checked-in files. The generator also updates the legacy English URL redirects and `sitemap.xml`.

The current build contains 32 core pages, 16 in each language.

| Page | Chinese interface | English interface |
| --- | --- | --- |
| Home | `/zh/` | `/` |
| Search | `/zh/search.html` | `/search.html` |
| RQS research archive | `/zh/outlook.html` | `/outlook.html` |
| Household formation note | `/zh/outlook/2026-11-18-household-formation.html` | `/outlook/2026-11-18-household-formation.html` |
| Work and capabilities | `/zh/work.html` | `/work.html` |
| Writing index | `/zh/writing.html` | `/writing.html` |
| About | `/zh/about.html` | `/about.html` |
| Poetry and visual work | `/zh/art.html` | `/art.html` |
| Each article | `/zh/writing/<slug>.html` | `/writing/<slug>.html` |
| Each of the five artworks | `/zh/art/<slug>.html` | `/art/<slug>.html` |

English is the default at the root. The Chinese link is always visible in the header, including on phones, outside the navigation menu. Language switches preserve the page and translate linked paragraph anchors between the English `p` and Chinese `t` IDs. The three articles contain 171 original English paragraphs and 171 Chinese reading-translation paragraphs. English article pages retain the originals. Chinese pages offer a separately labeled AI-assisted reading translation, plus an expandable English original. Every essay links to the original X post and records its publication timestamp; a translation is not presented as Ray’s original wording.

Each artwork detail preserves the Chinese poem, identifies its author and source separately from the visual work, and labels its English reading translation. Both languages retain access to the complete original PNG. The five artworks are `snow-upon-the-bow-and-blade`, `a-star-within-the-sleeve`, `when-the-world-turns-white`, `ninety-thousand-li`, and `three-blessings-one-peach-tree`. The artwork inventory records SHA-256 hashes and pixel dimensions for the originals; small JPEG derivatives serve the overview. These are user-supplied works, so an X post is not required as their source.

The 16 `/en/` core URLs redirect to the matching English root pages, preserving queries and anchors. Chinese pages have canonical `/zh/` URLs. Old root article links with a `t` translation anchor resolve to the corresponding English `p` paragraph; switching to Chinese restores the translated paragraph. `x-default` points to English. Product privacy/support pages are legacy documents outside the generated bilingual core; this revision does not claim to translate them.

The Prism Duo site plays two public media files from this site so phone browsers can request individual byte ranges. Keep the existing crystal render and the 47-second development preview in `media/projects/` stable. The preview uses synthetic sales data, an iPhone simulator, automated taps and original music. Coordinate any replacement with the product website and its caption tracks. The static checks pin both movies.

## Build, check, and preview

Run from the repository root:

```bash
node tools/build.mjs
node tools/check.mjs
node tools/review.mjs
python3 tools/preview.py --port 8769
```

Open `http://127.0.0.1:8769/artifacts/relaunch-review/` for the interactive review. Both frames open the English homepage. The page and content-language selectors update both frames and the standalone link. The address bar retains the selection so you can reopen it. Use `?page=work.html` for Projects or `?page=work.html&lang=zh` for the Chinese version. For the English research index, use `?page=outlook.html`. For the Chinese housing note, use `?page=outlook/2026-11-18-household-formation.html&lang=zh`. Explicit `lang=en` links still work. Standalone sites start at `/` for English and `/zh/` for Chinese. Browser screenshots belong in the ignored review directory. The preview binds to loopback. Press Ctrl-C when finished.

`tools/check.mjs` is a read-only static gate. It checks every generated core page for local links and anchors, duplicate IDs, a single H1, head metadata, reciprocal language links, English default metadata, legacy URL redirects, sitemap entries, and an entrance to the art overview in the current language. It compares rendered article originals and Chinese translations with their separate JSON paragraphs, requires translation labeling and retained originals, and checks original X links and publication dates.

For all five artworks, it checks both overview entries and detail pages, exact original poem lines, reading translations and their language markers, literary attribution and declared source links, full-image use, and the original PNG’s SHA-256 and pixel dimensions. It also scans for obvious private-path, credential, or unfinished-copy patterns, checks JavaScript syntax and asset size budgets, and preserves the baseline files below. HTML budgets are 96 KiB per core page and 192 KiB per article detail to accommodate complete bilingual long-form text. Errors return a nonzero exit code.

These checks do not prove browser rendering, keyboard interactions, accessibility, external-link availability, or editorial quality. Inspect complete desktop and phone previews, including small-screen overflow, navigation, photo dialogs, article reading, focus behavior, and reduced motion. Keep the actual QA results and review screenshots outside the published content; this README does not claim those checks have passed or that this revision has been deployed.

## Optional Chrome review

For a focused check of the homepage and Projects, run `node scripts/check-site.cjs` where the Node Playwright package and Google Chrome are available. It exercises the Prism Duo calculator, the downloaded CSV bytes, keyboard navigation, language switching and legacy English links at phone and desktop sizes. Screenshots go to the ignored `artifacts/projects-check/` folder. Use `SITE_CHECK_OUTPUT` to choose another directory.

Use a local Python environment with Playwright and Google Chrome installed. These tools run independently of the static site. The review server binds only to loopback. The checks open fresh browser contexts and save the screenshots and JSON report under ignored `artifacts/browser-qa/`. To include automated accessibility checks, supply the local file from the axe-core package.

```bash
python3 tools/browser-qa.py
python3 tools/browser-qa.py --axe path/to/axe.min.js
python3 tools/browser-qa.py --only concurrent
```

The suite opens both languages at five viewport sizes, decodes the images and sharing cards, checks support policy layouts and exercises research links, search, galleries, reading positions, photo comparison and video playback. It tests six simultaneous cold page loads in three rounds, simulates network failures, throttles a mobile visit and checks the site with JavaScript disabled. The copy-link test captures the intended text without writing to the system clipboard. Manually inspect typography, artwork, page transitions and editorial claims before publication.

After changing a headline or adding an essay, build the HTML first. Run `python3 tools/social-cards.py` to preview the 1200 × 630 layouts under `artifacts/social/`. Inspect both languages, then run `python3 tools/social-cards.py --write` and the static check. Only the finished cards under `media/social/` belong in the public site.

## Content and image boundaries

Introduce each project through the problem Ray worked on and what a reader can inspect. Keep qualifications close to the relevant evidence.

- The two UC San Diego photos show 1:8 track-car setups. Keep claims limited to the hardware and software on the track.
- The ZipRecruiter account covers sign-in, recommendations and AI-assisted development. Check the public career history before adding metrics.
- Keep the Lens Duo photo pair, replay and magnified detail together. The sample edit came from a separate AI experiment.
- The Life Garden screen uses fictional records. Enterprise OS illustrates how a coding task can change hands. Neither entry makes an availability claim.
- Pulse is an earlier visualization project. Its maps illustrate a line of research Ray is carrying into RQS.

### Selected retained assets

| Public asset | Provenance and interpretation |
| --- | --- |
| `media/education/{ray-speaking,autonomous-car,trail-running,ray-outdoors,strength}.jpg` | Original personal and project photographs. The album uses WebP thumbnails with a separate 640 px JPEG fallback. |
| `media/education/ridge.webp`, `media/education/mist-small.webp` | AI-generated decorative landscape and a smaller fallback, separate from the signed poetry collection |
| `media/art/*-screen.webp` | Full-resolution WebP versions for mobile reading. The image viewer opens the original PNG. |
| `media/projects/car.jpeg` | Second UC San Diego track-car setup with the camera and electronics visible |
| `media/work/life-garden.png` | Retained Life Garden development screen with fictional records |
| `media/pulse/world-iron-ore.png` | Native Pulse QA capture: `native-world-reset/selected-goods-2601-normal.png` |
| `media/pulse/steel-routes.png` | Native Pulse QA capture: `making-understanding/steel-comparison-entry-normal.png` |
| `media/pulse/steel-mechanism.png` | Native Pulse QA capture: `trade-to-iron-2026-10-02/global-ore-direct-entry-normal.png` |

The work page pairs the trade map and the steel comparison. The manufacturing examples are independent of the trade data. Keep the dates and source captions with both images.

Everything committed to this public repository is public, including generator inputs. GitHub Pages exclusions for `tools`, `_portfolio`, and review artifacts control site serving; they are not access controls for GitHub. Do not commit personal archives, private recordings, unpublished notes, credentials, internal reports, or local machine paths.

## Publication and rollback

GitHub Pages publishes the repository root of `main`. Generation is local; Pages does not run `tools/build.mjs`. Do not import or run the retired private Studio export over this repository.

The original protected assets are checked against commit `101471de6c7355a376334e61f578c31a627193f9`. The checker permits exactly one presentation fix in the Pulse privacy page so the long support URL can wrap on narrow screens. It checks the entire policy against the original with that CSS rule applied.

Keep these baseline files unchanged during this revision:

- The five original personal/project photographs listed above.
- Archived résumé files `media/Ray_Qin_Resume.pdf`, `media/Ray_Qin_Resume.docx`, and `media/Ray_Resume.pdf`.
- The full Pulse and Life Garden policy and support text. Keep the Lens Duo support and privacy pages accessible at their current URLs.

Develop on the review branch, regenerate, run the static gate, and inspect the desktop and phone previews. Ray reviews the actual result before merging to `main`; merging publishes the change. Recheck remote `main` before release, preserve intervening work, and verify the resulting live site after deployment. Record release and QA evidence separately.

If a released revision needs rollback, revert its change commits through normal Git history and let Pages rebuild. Do not force-reset the remote or overwrite another workspace’s uncommitted work. Git already preserves the previous site.
