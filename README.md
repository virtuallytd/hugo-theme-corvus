<img src="images/banner.png" width="1280" alt="Corvus: a small, fast Hugo theme for technical writing. Plain CSS, light and dark mode, search, series and share images.">

A small, fast Hugo theme, built for [virtuallytd.com](https://virtuallytd.com). Plain CSS, a few KB of JavaScript, no Node, no Tailwind, no web fonts.

- A 404 page that turns the missing URL into a suggested search, links the main sections and lists the latest posts. Your server has to send `/404.html` for missing URLs (most hosts do; BusyBox httpd needs `E404:` in its config)
- Back-to-top button that appears after scrolling 1.5 screens down a long page (smooth scroll unless reduced motion is set)
- Light and dark mode: follows the OS, with a toggle that remembers the choice
- Wide-screen layout up to 72rem: home page posts and projects side by side, project cards two per row, and a sticky contents sidebar on articles that highlights the current section. Text stays at a readable 46rem. Single column on phones
- Home page intro, latest posts and latest projects
- Archive lists as a vertical timeline grouped by year, project cards, tag index
- Articles with cover image, collapsible contents, heading anchors, code copy buttons, related posts, author box, newer/older links
- Responsive WebP images for bundle images, Markdown images and thumbnails
- Click to enlarge: images wider than the text column link to a full-size copy (max 1920px) that opens in an overlay; arrow keys step through a page's images. Any image link in a post works, e.g. a gallery shortcode. Without JavaScript the link opens the image
- Search dialog (`/` to open, arrow keys to move through results) over a JSON index, including the post text, with highlighted excerpts. If no page matches every word, pages matching any of them are shown. No library
- Full-content RSS: absolute links and images, cover image, tags, author
- SEO: meta descriptions with fallbacks, canonical URLs, Open Graph and X cards, JSON-LD (WebSite, BlogPosting, BreadcrumbList, Person with `sameAs`), a sitemap without tag pages, `robots.txt` pointing to it, and `noindex` on thin tag pages, the 404 page and dev builds
- Share images for every page: wide covers are cropped to 1200×630, very wide banners are letterboxed, and pages without a usable cover get a generated card (title, section, date, logo, and app icon if there is one)
- Share bar on articles and projects: LinkedIn, Bluesky, X, Hacker News, Reddit, email, copy link, and the device share sheet. Plain links, no third-party scripts

Requires Hugo 0.158 or newer. The non-extended build is fine.

## Install

Either as a **Hugo module** (needs Go installed):

```toml
# config/_default/module.toml (or hugo.toml)
[[imports]]
  path = "github.com/virtuallytd/hugo-theme-corvus"
```

```bash
hugo mod init github.com/you/your-site   # once, if the site has no go.mod yet
hugo mod get -u                          # fetch or update the theme
```

or as a **git submodule**:

```bash
git submodule add https://github.com/virtuallytd/hugo-theme-corvus.git themes/corvus
```

```toml
theme = "corvus"   # at the top of config.toml, above any [table]
```

To try the example site from a clone of this repo:

```bash
hugo server --source exampleSite --themesDir ../..
```

Hugo doesn't apply a theme's `markup` settings, so add this to the site's `markup.toml` so images on their own line become `<figure>` with a caption from the image title:

```toml
[goldmark.parser]
  wrapStandAloneImageWithinParagraph = false
```

Syntax highlighting needs `[highlight] noClasses = false`, and raw HTML in posts (`<details>`, `<kbd>`, embeds) needs `[goldmark.renderer] unsafe = true`. `exampleSite/hugo.toml` has all three.

## Colour schemes

Pick one of four schemes; each sets the accent colour (links, buttons, the active menu item, timeline markers, highlights, the stripe on generated share images) in light and dark mode, all meeting WCAG AA contrast:

```toml
[params]
  colorScheme = "iris"   # iris (default), ember, raven or paper
```

| Scheme | Look |
| --- | --- |
| `iris` | indigo and periwinkle, from the Corvus logo |
| `ember` | charcoal and red |
| `raven` | aubergine and violet |
| `paper` | ink on warm paper (also tints the light-mode background) |

For your own colours, override the variables in `assets/css/custom.css`:

```css
:root { --accent: #0f766e; --accent-strong: #14b8a6; --badge-bg: #ccfbf1; }
:root[data-theme="dark"] { --accent: #5eead4; --accent-strong: #2dd4bf; --badge-bg: #133b37; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --accent: #5eead4; --accent-strong: #2dd4bf; --badge-bg: #133b37; }
}
```

`--accent` must be readable on the page background (it's used for links and as button backgrounds); `--accent-strong` is only used for decoration.

## Configuration

Site-level values the theme reads:

| Key | Use |
| --- | --- |
| `params.author.name`, `.image`, `.headline`, `.bio`, `.links` | Home intro, author box, footer links, structured data |
| `params.description` | Home page meta description and intro line |
| `params.dateFormat` | Date format on articles (Go layout) |
| `params.header.logo` | Logo under `assets/`; shown at 28px high. Site title text if unset |
| `params.homepage.recentLimit` | Items per home page section (default 5) |
| `params.homepage.showSections` | Sections listed on the home page (default `["posts", "projects"]`) |
| `params.article.showDateUpdated`, `showReadingTime`, `showTableOfContents`, `showAuthor`, `showPagination` | Article furniture |
| `params.article.undatedSections` | Sections rendered without date, tags or author (default `["projects"]`) |
| `params.list.paginate` | Split archives (sections such as Posts, and tag pages) into pages of `[pagination] pagerSize` posts, with newer/older links (default `false`: one page). Pages 2+ get their own title and canonical URL. Projects are never paginated |
| `params.list.timeline` | Timeline layout for year-grouped lists such as Posts, Links and tag pages (default `true`; `false` gives a plain dated list) |
| `params.article.showRelated`, `relatedLimit` | Related posts from the same section, ranked by shared tags (default on, 3 posts) |
| `params.article.showSharing` | Share bar (default `true`). Root pages such as About only show it with `showSharing: true` in their front matter |
| `params.article.sharingLinks` | Buttons, in order. Any of `native` (device share sheet, shown only where supported), `linkedin`, `bluesky`, `x`, `mastodon`, `facebook`, `reddit`, `hackernews`, `email`, `copy` (copy link). Default: all but `mastodon` and `facebook` |
| `params.search.fullText` | Include page text in the search index (default `true`). Adds about 90 KB gzipped for this site, downloaded only when search is first opened |
| `params.rss.sections` | Sections in the home page feed (default: the site's main section) |
| `params.rss.fullContent` | Whole post in `<content:encoded>` (default `true`); the summary is always in `<description>` |
| `params.seo.noindexTaxonomies` | `noindex, follow` on tag pages (default `true`) |
| `params.seo.twitter` | X handle for `twitter:site`. Default: taken from a `twitter`/`x` entry in `author.links` |
| `params.seo.ogLocale` | `og:locale`, e.g. `en_GB` (default: the language locale) |
| `params.images.quality`, `filter`, `losslessPNG` | Image processing: lossy quality for photos (default `85`), resampling filter (default `Lanczos`; Hugo's own default `Box` is softer), and keeping PNG sources lossless (default `true`), since lossy WebP blurs the edges and text of graphics and screenshots |
| `params.footer.showThemeAttribution` | "Built with Hugo and the Corvus theme" line in the footer, linking to both (default `true`) |
| `params.manifest.name`, `shortName`, `themeColor`, `backgroundColor`, `display`, `icons` | Web app manifest (`/site.webmanifest`). Defaults: the site title, white, `standalone`, and the `android-chrome-192x192.png`/`-512x512.png` icons |
| `params.sitemap.excludedKinds` | Page kinds left out of the sitemap (default `["taxonomy", "term"]`) |
| `menus.main` | Header nav. An item with `params.action = "search"` becomes the search button |
| `menus.footer` | Footer links |

Search needs `JSON` in the home page outputs: `[outputs] home = ["HTML", "RSS", "JSON"]`.

Front matter: `summary` (a lone zero-width space counts as empty), `description`, `tags`, `keywords`, `showTableOfContents`, `showAuthor`, `showSharing`, `showRelated`, `featureAlt`/`coverAlt`, `coverCaption`, `noindex` (also drops the page from the sitemap), `socialImage` (a bundle image to use as the share image, cropped to 1200×630), and on projects `thumbnail`, `feature` and `externalUrl`.

`description` is what search engines and link previews show, so give every post one (roughly 70–160 characters). Section pages fall back to "Posts from <site>: <headline>"; an `_index.md` with a `description` is better.

### Updated dates

Articles show "Updated <date>" when a page's last-modified date is later than its publish date. To take that date from git, with `lastmod` in front matter overriding it when set, add to the site config:

```toml
enableGitInfo = true

[frontmatter]
  lastmod = ["lastmod", ":git", "date"]   # Hugo's default puts :git first
```

In CI, check out the full history (`fetch-depth: 0` with `actions/checkout`), or every page gets the date of the latest commit. A commit that touches many files at once (a rename or bulk edit) marks them all as updated; set `lastmod` on those pages to keep a meaningful date.

`robots.txt` needs `enableRobotsTXT = true` in the site config. It allows crawling only in production builds (`hugo`); `hugo server` serves `Disallow: /`.

Every image is offered at its original width (up to 2400px) as well as smaller sizes, and never upscaled, so for sharp results on high-resolution screens save covers and screenshots at least 1500px wide.

Project cards show a square crop from the centre of the thumbnail (`thumb*`, e.g. `thumbnail.png`). Use a square thumbnail of at least 192×192; if it's smaller, the card uses the cover instead so it stays sharp.

Bundle images are found by name: `*feature*` then `*cover*` for the article image, `*thumb*` (matches `thumbnail.png` too) for cards.

## New content

The theme ships archetypes, so `hugo new content` starts pages with every field it supports, the optional ones commented out with a note on each:

```bash
hugo new content posts/my-post        # page bundle: index.md, drop images alongside
hugo new content projects/my-tool     # project page with description, externalUrl, thumbnail
hugo new content about.md             # anything else
```

An archetype in the site's own `archetypes/` folder takes precedence over the theme's.

## Callouts

Note, tip, important, warning and caution boxes, written either way:

```markdown
{{< callout type="warning" title="Back up first" >}}
Markdown **works** in here, code blocks too.
{{< /callout >}}

> [!TIP]
> GitHub-style alerts render as the same boxes. A title can follow the type: > [!NOTE] My title
```

`type` defaults to `note`; `info`, `danger` and `success` are accepted as aliases. `title` defaults to the type name.

## Series

Group posts into a series with one line of front matter on each:

```yaml
series: "Virtual Solar"
seriesPart: 2   # optional: set on every part to fix the order; otherwise parts are ordered by date
```

Each part gets a "Part 2 of 3" box near the top listing every part, and a link to the next part after the text. Matching ignores case. If the site defines a `series` taxonomy (`[taxonomies] series = "series"`), the series name links to its page; otherwise no config is needed.

## Interface text and translations

Every label the theme shows ("Contents", "Share", "Related", "Part 2 of 3 in"…) lives in `i18n/en.toml`, including the text the script uses. To reword one, copy that key into your site's `i18n/en.toml`; to translate the theme, add `i18n/<language>.toml` with the same keys.

## Analytics and verification

Analytics scripts load only in production builds (`hugo`), never from `hugo server`, so previews aren't counted:

```toml
[params.analytics.umami]          # cloud or self-hosted
  websiteId = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
  src = "https://stats.example.com/script.js"   # default: https://cloud.umami.is/script.js
  # domains = "example.com"   doNotTrack = true
[params.analytics.plausible]
  domain = "example.com"         # src = "…" for a self-hosted instance
[params.analytics.fathom]
  site = "ABCDEFGH"
[params.analytics.goatcounter]
  code = "mysite"
# Google Analytics uses Hugo's own setting: [services.googleAnalytics] ID = "G-…"
```

Search engine verification tags (the same keys Congo used):

```toml
[params.verification]
  google = "…"      # Google Search Console
  bing = "…"        # Bing Webmaster Tools
  yandex = "…"
  pinterest = "…"
```

## Favicons

The theme ships favicons of the Corvus logo in `static/` (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`). Put files with the same names in your site's `static/` folder to use your own.

## Extending from the site

- `layouts/_partials/hooks/head-end.html` and `hooks/body-end.html` are included when present. `extend-head.html` also works.
- `assets/css/custom.css` is appended to the theme stylesheet when present.
- Any theme template can be overridden at the same path in the site's `layouts/`.

## Licence

[MIT](LICENSE). The share-card font, Inter Bold (`assets/fonts/Inter-Bold.ttf`), is © The Inter Project Authors under the [SIL Open Font License 1.1](assets/fonts/Inter-LICENSE.txt); it's only used to draw images at build time. The generated syntax-highlighting styles in `assets/css/chroma-*.css` come from [Chroma](https://github.com/alecthomas/chroma) (MIT).
