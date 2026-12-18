# Oxio referral website

Referral code: RGYJA2F
Referral link: https://order.oxio.ca/?referral=RGYJA2F
Live site: https://oxiofreeinternet.com/

English and French pages, served by a Cloudflare Worker with static assets.

## How the site is built

The HTML pages are generated from one set of templates, so the header,
footer, code card and facts stay identical across all 10 pages.

```
src/site/config.mjs         Referral code, link, domain, site name
src/site/content/en.mjs     All English text
src/site/content/fr.mjs     All French text (same structure as en.mjs)
src/site/render.mjs         Page layouts, URLs, SEO tags, sitemap
src/site/clock.mjs          Live year/month placeholders
src/worker.js               Fills in the live date + referral analytics
scripts/build.mjs           Writes the pages into public/
public/styles.css           Design (edit by hand)
public/script.js            Copy button, theme, card tilt, tracking (edit by hand)
public/fonts/               Self-hosted fonts + their licences
public/_headers             Long browser caching for the font files
```

Fonts: Geist (text), Instrument Serif (headlines) and Geist Mono (the code),
all under the SIL Open Font License, which allows use on any website. The
licence files sit next to the fonts. The font files are cached for a year,
so give a replacement font a new file name rather than overwriting one.

The share images (`og-en.png`, `og-fr.png`) and icons (`favicon.svg`,
`favicon-96.png`, `apple-touch-icon.png`) are plain image files: replace
them if the design changes.

Pages:

| English | French |
| --- | --- |
| `/` | `/fr/` |
| `/how-to-use-oxio-referral-code/` | `/fr/comment-utiliser-le-code-oxio/` |
| `/oxio-referral-program/` | `/fr/programme-de-referencement-oxio/` |
| `/oxio-plans-and-fees/` | `/fr/forfaits-et-frais-oxio/` |
| `/faq/` | `/fr/faq/` |

The Worker sends `http://` to `https://` and `/page` or `/page/index.html` to
`/page/`, all with permanent (301) redirects, so each page has one address.

## Making a change

1. Edit the text in `src/site/content/en.mjs` **and** `fr.mjs` (or the
   layout in `render.mjs`, or the design in `public/styles.css`).
2. Rebuild the pages:

   ```bash
   node scripts/build.mjs
   ```

3. Commit and push. Cloudflare redeploys automatically.

```bash
git add .
git commit -m "Update site"
git push
```

Don't edit the `.html` files in `public/` directly: the next build
overwrites them.

## Dates update themselves

Pages never contain a typed year. The build writes `{{YEAR}}` and
`{{MONTH_YEAR}}` placeholders, and the Worker replaces them on every request
using the real clock in Toronto time. "Oxio Promo Code 2026" becomes
"Oxio Promo Code 2027" at midnight on January 1, with nothing to edit or
rebuild. The "Updated …" label and page titles follow the current month the
same way.

This depends on the Worker running for HTML pages (`run_worker_first` in
`wrangler.jsonc`). CSS, JS and images skip the Worker.

## Keeping the facts accurate

Oxio's ground rules allow sharing a referral code anywhere, but say you
can't misstate its value: **it's 1 free month, and that's it**. All claims on
the site come from oxio's own pages, which are linked in the "Sources"
boxes:

- https://oxio.ca/en/referral and https://oxio.ca/fr/referencement
- https://aide.oxio.ca/en/article/10bjz2t/ (1 free month on any plan, 1-month maximum, no stacking)
- https://aide.oxio.ca/en/article/how-can-i-add-a-referral-code-when-signing-up-12vtdh3/ (order summary box, Apply)

When you re-check them, update `factsCheckedIso` in `src/site/config.mjs`
and rebuild.

## After deploying a big change

In Google Search Console:

1. Indexing → Sitemaps: resubmit `sitemap.xml` (it now lists all 10 pages
   with their English/French alternates).
2. URL Inspection → Request indexing for the new pages, especially
   `/fr/`, `/fr/programme-de-referencement-oxio/` and
   `/oxio-referral-program/`.
3. In Performance, tick **Average position** to see where the pages rank.
   Clicks only start once a page reaches roughly the top 10.

Bing Webmaster Tools: import from Search Console, or submit the same sitemap.

## Getting more visitors

Ranking is mostly decided by links from other sites. Oxio encourages
sharing your code, so share the page link (not just the code):

- Referral threads on Reddit and RedFlagDeals (read each community's rules
  first).
- Friends, family, group chats and social media. The link previews with a
  custom image in English or French.

## Analytics

`public/script.js` sends `copy_referral_code` and `referral_click` events to
`/site-action`, which writes them to Cloudflare Analytics Engine
(`oxio_events`). Labels say which button was used, for example
`home-hero-copy`, `sticky-signup` or `howto-option1-referral`. Other events
(`faq_toggle`, `theme_change`, `language_switch`) go to `dataLayer` only.
