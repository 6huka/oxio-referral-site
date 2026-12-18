import { TOKENS } from "./clock.mjs";
import enContent from "./content/en.mjs";
import frContent from "./content/fr.mjs";

/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
|
| Every page exists in both languages. Changing a URL here changes the
| links, hreflang tags, canonical tags and sitemap together.
|
*/

export const ROUTES = {
  home: { en: "/", fr: "/fr/" },
  howto: {
    en: "/how-to-use-oxio-referral-code/",
    fr: "/fr/comment-utiliser-le-code-oxio/"
  },
  program: {
    en: "/oxio-referral-program/",
    fr: "/fr/programme-de-referencement-oxio/"
  },
  fees: {
    en: "/oxio-plans-and-fees/",
    fr: "/fr/forfaits-et-frais-oxio/"
  },
  faq: { en: "/faq/", fr: "/fr/faq/" }
};

const LANGS = ["en", "fr"];
const PAGES = ["home", "howto", "program", "fees", "faq"];
const DEFAULT_LANG = "en";
const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/* Fonts preloaded on every page: body text and the display headline face. */
const PRELOAD_FONTS = ["/fonts/geist.woff2", "/fonts/instrument-serif.woff2"];

/*
|--------------------------------------------------------------------------
| Helpers
|--------------------------------------------------------------------------
*/

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/* Collapses ordinary whitespace only, so French non-breaking spaces survive. */
const stripTags = (html) =>
  String(html)
    .replace(/<[^>]+>/g, "")
    .replace(/[ \t\r\n\f]+/g, " ")
    .trim();

/* Content strings are trusted HTML; attributes get plain, escaped text. */
const attr = (html) => escapeHtml(stripTags(html));

const jsonLd = (data) =>
  JSON.stringify(data, null, 2).replace(/</g, "\\u003c");

const otherLang = (lang) => (lang === "en" ? "fr" : "en");

const pad = (number) => String(number).padStart(2, "0");

const EXTERNAL = 'target="_blank" rel="noopener"';

/*
|--------------------------------------------------------------------------
| Icons (inline SVG, no extra requests)
|--------------------------------------------------------------------------
*/

const icon = (name, paths, size = 20, stroke = 2) =>
  `<svg class="icon icon-${name}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;

const ICONS = {
  copy: icon(
    "copy",
    '<rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/>',
    18
  ),
  check: icon("check", '<path d="M20 6 9 17l-5-5"/>', 18, 2.4),
  tick: icon("tick", '<path d="M20 6 9 17l-5-5"/>', 13, 3),
  arrow: icon("arrow", '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>', 18),
  arrowDown: icon("arrow-down", '<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>', 18),
  external: icon("external", '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v4.5A1.5 1.5 0 0 1 17.5 20h-12A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5H10"/>', 14),
  sun: icon(
    "sun",
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    18
  ),
  moon: icon("moon", '<path d="M20.5 14.1A8.5 8.5 0 1 1 9.9 3.5a6.8 6.8 0 0 0 10.6 10.6z"/>', 18),
  plus: icon("plus", '<path d="M12 5v14M5 12h14"/>', 18),
  info: icon("info", '<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-4.5M12 8h.01"/>', 18),
  wifi: icon(
    "wifi",
    '<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.8 12.5a9.2 9.2 0 0 1 12.4 0"/><path d="M9.1 16a4.6 4.6 0 0 1 5.8 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor" stroke="none"/>',
    30,
    1.8
  )
};

const BRAND_MARK = `<svg class="brand-mark" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false"><rect class="bm-bg" width="32" height="32" rx="10"/><g class="bm-fg" fill="none" stroke-width="2.6" stroke-linecap="round"><path d="M9.28 13.28a9.5 9.5 0 0 1 13.44 0"/><path d="M12.46 16.46a5 5 0 0 1 7.08 0"/></g><circle class="bm-dot" cx="16" cy="20.2" r="2"/></svg>`;

/*
|--------------------------------------------------------------------------
| Shared components
|--------------------------------------------------------------------------
*/

function copyButton(p, { label, track, className = "btn btn-secondary btn-copy", aria = p.t.ui.copyAria }) {
  return `<button class="${className}" type="button" data-copy-referral="${escapeHtml(p.config.referralCode)}" data-track-label="${track}" aria-label="${attr(aria)}">${ICONS.copy}${ICONS.check}<span data-copy-text>${label}</span></button>`;
}

function referralLink(p, { label, track, className = "btn btn-primary" }) {
  return `<a class="${className}" href="${escapeHtml(p.config.referralUrl)}" target="_blank" rel="sponsored nofollow noopener" data-track-label="${track}">${label}${ICONS.arrow}</a>`;
}

/* The code shown as a premium card. Decorative chrome is aria-hidden. */
function referralCard(p, track) {
  const { ui } = p.t;
  const code = escapeHtml(p.config.referralCode);
  const perks = ui.perks.map((perk) => `<li>${perk}</li>`).join("");

  return `<div class="rcard" data-tilt>
          <div class="rcard-face">
            <div class="rcard-top">
              <span class="rcard-label">${ui.couponLabel}</span>
              ${ICONS.wifi}
            </div>
            <code class="rcard-code" translate="no">${code}</code>
            <div class="rcard-bottom">
              <ul class="rcard-perks" role="list">${perks}</ul>
              ${copyButton(p, { label: ui.copy, track: `${track}-copy`, className: "btn btn-glass btn-sm btn-copy" })}
            </div>
          </div>
        </div>`;
}

function phoneDemo(p) {
  const { demo } = p.t.ui;
  const code = escapeHtml(p.config.referralCode);

  return `<figure class="phone-figure">
          <div class="phone" aria-hidden="true">
            <div class="phone-screen">
              <span class="phone-island"></span>
              <div class="phone-status"><span>9:41</span><span class="phone-bars"><i></i><i></i><i></i></span></div>
              <div class="phone-app">
                <div class="phone-nav"><span class="skel skel-logo"></span><span class="skel skel-sm"></span></div>
                <span class="phone-progress"><i></i><i></i><i></i></span>
                <div class="phone-plan"><span class="phone-plan-dot"></span><span class="phone-plan-lines"><span class="skel skel-wide"></span><span class="skel"></span></span></div>
                <p class="phone-title">${demo.summary}</p>
                <div class="phone-row"><span>${demo.plan}</span><span class="skel"></span></div>
                <div class="phone-row"><span class="skel skel-wide"></span><span class="skel"></span></div>
                <p class="phone-label">${demo.field}</p>
                <div class="phone-field">
                  <span class="phone-input"><span class="phone-typed" style="--chars:${code.length}" translate="no">${code}</span><span class="phone-caret"></span></span>
                  <span class="phone-apply">${demo.apply}</span>
                </div>
                <p class="phone-success">${ICONS.check}<span>${demo.success}</span></p>
                <div class="phone-row phone-total"><span class="skel skel-wide"></span><span class="skel"></span></div>
                <span class="phone-button"></span>
                <span class="phone-foot"><span class="skel skel-wide"></span></span>
              </div>
            </div>
          </div>
          <figcaption>${demo.caption}</figcaption>
        </figure>`;
}

function faqList(items, headingLevel) {
  const tag = `h${headingLevel}`;

  return `<div class="faq-list">
${items
  .map(
    (item) => `          <details class="faq-item">
            <summary><${tag} class="faq-q">${item.q}</${tag}><span class="faq-icon">${ICONS.plus}</span></summary>
            <div class="faq-answer"><p>${item.a}</p></div>
          </details>`
  )
  .join("\n")}
        </div>`;
}

function disclosure(content) {
  return `<aside class="disclosure">
          ${ICONS.info}
          <p><strong>${content.title}.</strong> ${content.text}</p>
        </aside>`;
}

function sourcesBlock(p, sources) {
  const items = sources
    .map((source) => `<li><a href="${source.href}" ${EXTERNAL}>${source.label}${ICONS.external}</a></li>`)
    .join("\n            ");

  return `<div class="sources">
          <h2 class="sources-title">${p.t.ui.sourcesTitle}</h2>
          <p class="sources-checked">${ICONS.check}<span>${p.t.ui.factsChecked(p.factsCheckedLabel)}</span></p>
          <ul class="sources-list" role="list">
            ${items}
          </ul>
        </div>`;
}

function dataTable(cols, rows, { highlightLast = false } = {}) {
  const head = cols.map((col) => `<th scope="col">${col}</th>`).join("");
  const body = rows
    .map((row, index) => {
      const highlight = highlightLast && index === rows.length - 1 ? ' class="is-highlight"' : "";
      const cells = row.slice(1).map((cell) => `<td>${cell}</td>`).join("");
      return `<tr${highlight}><th scope="row">${row[0]}</th>${cells}</tr>`;
    })
    .join("\n            ");

  return `<div class="table-wrap reveal">
          <table class="data-table">
            <thead><tr>${head}</tr></thead>
            <tbody>
            ${body}
            </tbody>
          </table>
        </div>`;
}

function breadcrumbs(p, crumb) {
  const { ui } = p.t;

  return `<nav class="breadcrumbs" aria-label="${attr(ui.breadcrumbLabel)}">
        <ol>
          <li><a href="${ROUTES.home[p.lang]}">${ui.breadcrumbHome}</a></li>
          <li><span aria-current="page">${crumb}</span></li>
        </ol>
      </nav>`;
}

function updatedPill(p) {
  return `<p class="pill"><span class="pill-dot" aria-hidden="true"></span>${p.t.ui.updated}</p>`;
}

function tickList(items, className = "tick-list") {
  return `<ul class="${className}" role="list">
${items.map((item) => `            <li><span class="tick">${ICONS.tick}</span><span>${item}</span></li>`).join("\n")}
          </ul>`;
}

function sectionHead(head, id, className = "section-head") {
  return `<div class="${className}">
        <p class="eyebrow">${head.eyebrow}</p>
        <h2 id="${id}">${head.title}</h2>
      </div>`;
}

function pageHero(p, page) {
  return `
  <section class="hero hero-page">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="container narrow">
      ${breadcrumbs(p, page.crumb)}
      ${updatedPill(p)}
      <h1>${page.h1}</h1>
      <p class="lead">${page.lead}</p>
    </div>
  </section>`;
}

/* Deep-green closing panel with the code, used at the end of every page. */
function offerBand(p, track, copy = p.t.ui.band) {
  const { ui } = p.t;
  const code = escapeHtml(p.config.referralCode);

  return `
  <section class="section band-section">
    <div class="container">
      <div class="band reveal" data-cta-zone>
        <div class="band-copy">
          <p class="eyebrow">${ui.couponLabel}</p>
          <h2>${copy.title}</h2>
          <p>${copy.text}</p>
        </div>
        <div class="band-actions">
          <div class="band-code">
            <code translate="no">${code}</code>
            ${copyButton(p, { label: ui.copy, track: `${track}-copy`, className: "btn btn-glass btn-sm btn-copy" })}
          </div>
          ${referralLink(p, { label: ui.cta, track: `${track}-signup`, className: "btn btn-light btn-lg btn-block" })}
          <p class="band-note">${ui.couponNote}</p>
        </div>
      </div>
    </div>
  </section>`;
}

/*
|--------------------------------------------------------------------------
| Layout
|--------------------------------------------------------------------------
*/

function langHref(p, lang) {
  return p.pageKey ? ROUTES[p.pageKey][lang] : ROUTES.home[lang];
}

function header(p) {
  const { ui } = p.t;

  const navLinks = PAGES.map((key) => {
    const current = key === p.pageKey ? ' aria-current="page"' : "";
    return `<a href="${ROUTES[key][p.lang]}"${current}>${ui.nav[key]}</a>`;
  }).join("\n        ");

  const langLinks = LANGS.map((lang) => {
    const content = p.all[lang];
    const current = lang === p.lang ? ' aria-current="true"' : "";
    return `<a href="${langHref(p, lang)}" hreflang="${content.hreflang}" lang="${content.locale}" aria-label="${content.name}" title="${content.name}"${current}>${content.short}</a>`;
  }).join("");

  return `<a class="skip-link" href="#main">${ui.skip}</a>

<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand" href="${ROUTES.home[p.lang]}">
      ${BRAND_MARK}
      <span>${escapeHtml(p.config.siteName)}</span>
    </a>

    <nav class="main-nav" aria-label="${attr(ui.navLabel)}">
        ${navLinks}
    </nav>

    <div class="header-actions">
      <div class="lang-switch" role="group" aria-label="${attr(ui.langLabel)}">${langLinks}</div>
      <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-pressed="false" aria-label="${attr(ui.themeLabel)}" title="${attr(ui.themeLabel)}">${ICONS.moon}${ICONS.sun}</button>
      ${referralLink(p, { label: ui.cta, track: "header-signup", className: "btn btn-primary btn-sm header-cta" })}
    </div>
  </div>
</header>`;
}

function footer(p) {
  const { ui } = p.t;

  const pageLinks = PAGES.map(
    (key) => `<li><a href="${ROUTES[key][p.lang]}">${ui.footerNav[key]}</a></li>`
  ).join("\n            ");

  const langLinks = LANGS.map((lang) => {
    const content = p.all[lang];
    return `<li><a href="${langHref(p, lang)}" hreflang="${content.hreflang}" lang="${content.locale}">${content.name}</a></li>`;
  }).join("\n            ");

  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="${ROUTES.home[p.lang]}">
          ${BRAND_MARK}
          <span>${escapeHtml(p.config.siteName)}</span>
        </a>
        <p>${ui.footer.disclaimer}</p>
        <p>${ui.footer.disclosure}</p>
      </div>

      <nav aria-label="${attr(ui.footer.pages)}">
        <h2 class="footer-heading">${ui.footer.pages}</h2>
        <ul class="footer-links" role="list">
            ${pageLinks}
        </ul>
      </nav>

      <div>
        <h2 class="footer-heading">${ui.footer.language}</h2>
        <ul class="footer-links" role="list">
            ${langLinks}
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© ${TOKENS.year} ${escapeHtml(p.config.siteName)}</p>
      <p class="footer-code">${ui.couponLabel} · <code translate="no">${escapeHtml(p.config.referralCode)}</code></p>
    </div>
  </div>
</footer>`;
}

function stickyCta(p) {
  const { sticky } = p.t.ui;
  const code = escapeHtml(p.config.referralCode);

  return `<aside class="sticky-cta" data-sticky-cta aria-label="${attr(sticky.aria)}" inert>
  <div class="sticky-cta-code">
    <span class="sticky-cta-label">${sticky.label}</span>
    <code translate="no">${code}</code>
  </div>
  ${copyButton(p, { label: sticky.copy, track: "sticky-copy", className: "btn btn-secondary btn-sm btn-copy" })}
  ${referralLink(p, { label: sticky.cta, track: "sticky-signup", className: "btn btn-primary btn-sm" })}
</aside>`;
}

function document_(p, { title, description, schema, main, robots = ROBOTS, sticky = true }) {
  const { t, config, assets } = p;
  const other = p.all[otherLang(p.lang)];

  const seo = p.pageKey
    ? `<link rel="canonical" href="${p.url}">
  ${LANGS.map(
    (lang) =>
      `<link rel="alternate" hreflang="${p.all[lang].hreflang}" href="${config.origin}${ROUTES[p.pageKey][lang]}">`
  ).join("\n  ")}
  <link rel="alternate" hreflang="x-default" href="${config.origin}${ROUTES[p.pageKey][DEFAULT_LANG]}">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escapeHtml(config.siteName)}">
  <meta property="og:locale" content="${t.ogLocale}">
  <meta property="og:locale:alternate" content="${other.ogLocale}">
  <meta property="og:title" content="${attr(title)}">
  <meta property="og:description" content="${attr(description)}">
  <meta property="og:url" content="${p.url}">
  <meta property="og:image" content="${config.origin}/og-${p.lang}.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${attr(t.ui.ogAlt)}">
  <meta name="twitter:card" content="summary_large_image">`
    : "";

  const preloads = PRELOAD_FONTS.map(
    (href) => `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`
  ).join("\n  ");

  return `<!doctype html>
<!-- Generated by scripts/build.mjs. Edit src/site/ and rebuild instead of editing this file. -->
<html lang="${t.locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">

  <title>${attr(title)}</title>
  ${description ? `<meta name="description" content="${attr(description)}">` : ""}
  <meta name="robots" content="${robots}">
  ${seo}

  <meta name="theme-color" content="#f7f6f2">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon-96.png" sizes="96x96" type="image/png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">

  ${preloads}
  <script>try{if(localStorage.getItem("site-theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}</script>
  <link rel="stylesheet" href="/styles.css?v=${assets.css}">
  <script src="/script.js?v=${assets.js}" defer></script>
${schema ? `\n  <script type="application/ld+json">\n${jsonLd(schema)}\n  </script>\n` : ""}</head>

<body>

${header(p)}

<main id="main" tabindex="-1">
${main}
</main>

${footer(p)}
${sticky ? `\n${stickyCta(p)}\n` : ""}
</body>
</html>
`;
}

/*
|--------------------------------------------------------------------------
| Structured data
|--------------------------------------------------------------------------
*/

function baseSchema(p, page, extra = []) {
  const { config } = p;
  const websiteId = `${config.origin}/#website`;
  const isHome = p.pageKey === "home";

  const graph = [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${config.origin}/`,
      name: config.siteName,
      alternateName: new URL(config.origin).hostname,
      inLanguage: LANGS.map((lang) => p.all[lang].locale)
    },
    {
      "@type": "WebPage",
      "@id": `${p.url}#webpage`,
      url: p.url,
      name: stripTags(page.title),
      description: stripTags(page.description),
      inLanguage: p.t.locale,
      isPartOf: { "@id": websiteId },
      dateModified: p.isoDate,
      primaryImageOfPage: `${config.origin}/og-${p.lang}.png`,
      ...(isHome ? {} : { breadcrumb: { "@id": `${p.url}#breadcrumb` } })
    }
  ];

  if (!isHome) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${p.url}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: p.t.ui.breadcrumbHome,
          item: `${config.origin}${ROUTES.home[p.lang]}`
        },
        {
          "@type": "ListItem",
          position: 2,
          name: stripTags(page.crumb),
          item: p.url
        }
      ]
    });
  }

  return { "@context": "https://schema.org", "@graph": [...graph, ...extra] };
}

/*
|--------------------------------------------------------------------------
| Pages
|--------------------------------------------------------------------------
*/

function homePage(p) {
  const { ui } = p.t;
  const page = p.t.pages.home;

  const stats = page.facts
    .map((fact) => `<li><strong>${fact.value}</strong><span>${fact.label}</span></li>`)
    .join("\n          ");

  const steps = page.steps.items
    .map(
      (step, index) => `<li class="reveal">
              <span class="step-num" aria-hidden="true">${pad(index + 1)}</span>
              <div>
                <h3>${step.title}</h3>
                <p>${step.text}</p>
              </div>
            </li>`
    )
    .join("\n            ");

  const info = page.info
    .map((block) => {
      const link = block.link
        ? `\n            <a class="text-link" href="${ROUTES[block.link.page][p.lang]}">${block.link.label}${ICONS.arrow}</a>`
        : "";
      return `<article class="info-item reveal">
            <h3>${block.title}</h3>
            <p>${block.text}</p>${link}
          </article>`;
    })
    .join("\n          ");

  const thanks = page.thanks.paragraphs.map((text) => `<p>${text}</p>`).join("\n          ");

  const main = `
  <section class="hero hero-home">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div class="hero-copy">
        ${updatedPill(p)}
        <h1>${page.h1}</h1>
        <p class="lead">${page.lead}</p>
      </div>

      <div class="hero-visual" data-cta-zone>
        <div class="hero-glow" aria-hidden="true"></div>
        ${referralCard(p, "home-hero")}
        <p class="float-chip" aria-hidden="true"><span class="float-chip-icon">${ICONS.check}</span>${ui.demo.success}</p>
      </div>

      <div class="hero-actions" data-cta-zone>
        ${referralLink(p, { label: ui.cta, track: "home-hero-signup", className: "btn btn-primary btn-lg" })}
        <a class="btn btn-ghost btn-lg" href="#how">${ui.howLink}${ICONS.arrowDown}</a>
      </div>

      ${tickList(page.trust, "tick-list trust-list")}
    </div>
  </section>

  <section class="stats-section" aria-label="${attr(page.steps.eyebrow)}">
    <div class="container">
      <ul class="stats" role="list">
          ${stats}
      </ul>
    </div>
  </section>

  <section class="section" id="how" aria-labelledby="how-title">
    <div class="container how-grid">
      <div class="how-copy">
      ${sectionHead(page.steps, "how-title")}

        <ol class="steps" role="list">
            ${steps}
        </ol>

        <a class="text-link" href="${ROUTES.howto[p.lang]}">${page.steps.cta}${ICONS.arrow}</a>
      </div>

        ${phoneDemo(p)}
    </div>
  </section>

  <section class="section section-quote">
    <div class="container narrow">
      <figure class="quote reveal">
        <span class="quote-mark" aria-hidden="true">“</span>
        <p class="eyebrow">${page.thanks.eyebrow}</p>
        <h2 class="quote-title">${page.thanks.title}</h2>
        <div class="quote-body">
          ${thanks}
        </div>
        <figcaption><span class="quote-avatar">${BRAND_MARK}</span>${page.thanks.signature}</figcaption>
      </figure>
    </div>
  </section>

  <section class="section" aria-labelledby="info-title">
    <div class="container">
      ${sectionHead(page.infoHead, "info-title")}

      <div class="info-grid">
          ${info}
      </div>

        ${sourcesBlock(p, page.sources)}
    </div>
  </section>

  <section class="section" aria-labelledby="faq-title">
    <div class="container faq-split">
      <div class="faq-side">
      ${sectionHead(page.faq, "faq-title", "section-head section-head-left")}
        <a class="btn btn-secondary" href="${ROUTES.faq[p.lang]}">${page.faq.cta}${ICONS.arrow}</a>
      </div>

        ${faqList(p.t.homeFaq.map((index) => p.t.faq[index]), 3)}
    </div>
  </section>
${offerBand(p, "home-band")}

  <div class="container narrow disclosure-wrap">
        ${disclosure(page.disclosure)}
  </div>
`;

  return document_(p, {
    title: page.title,
    description: page.description,
    schema: baseSchema(p, page),
    main
  });
}

function howtoPage(p) {
  const page = p.t.pages.howto;

  const options = page.options
    .map((option, index) => {
      const steps = option.steps.map((step) => `<li><span>${step}</span></li>`).join("\n              ");
      const featured = index === 0;

      const action = featured
        ? referralLink(p, { label: option.action, track: "howto-option1-referral", className: "btn btn-light btn-lg btn-block" })
        : copyButton(p, { label: option.action, track: "howto-option2-copy", className: "btn btn-primary btn-lg btn-block btn-copy", aria: option.action });

      return `<article class="option-card${featured ? " is-featured" : ""} reveal" data-cta-zone>
            <div class="option-head">
              <span class="option-num" aria-hidden="true">${pad(index + 1)}</span>
              ${option.badge ? `<span class="badge">${option.badge}</span>` : ""}
            </div>
            <h2>${option.title}</h2>
            <p>${option.text}</p>
            <ol class="check-steps" role="list">
              ${steps}
            </ol>
            ${action}
          </article>`;
    })
    .join("\n\n          ");

  const troubleshoot = page.troubleshoot.items
    .map((item) => `<li>${item}</li>`)
    .join("\n            ");

  const main = `${pageHero(p, page)}

  <section class="section section-tight">
    <div class="container">
      <div class="options-grid">
          ${options}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container how-grid">
      <div class="how-copy">
        <h2>${page.where.title}</h2>
        <p class="lead">${page.where.text}</p>

        <div class="prose">
          <h3>${page.troubleshoot.title}</h3>
          <ul class="bullets">
            ${troubleshoot}
          </ul>
        </div>
      </div>

        ${phoneDemo(p)}
    </div>
  </section>

  <section class="section section-tight">
    <div class="container narrow prose">
      <h2>${page.receive.title}</h2>
      <p>${page.receive.text}</p>

      <h2>${page.more.title}</h2>
      <p>${page.more.text(ROUTES.faq[p.lang], ROUTES.program[p.lang])}</p>

        ${sourcesBlock(p, page.sources)}
    </div>
  </section>
${offerBand(p, "howto-band")}
`;

  return document_(p, {
    title: page.title,
    description: page.description,
    schema: baseSchema(p, page),
    main
  });
}

function programPage(p) {
  const page = p.t.pages.program;

  const sides = page.sides
    .map(
      (side, index) => `<article class="side-card${index === 0 ? " is-featured" : ""} reveal">
            <span class="badge">${side.badge}</span>
            <h2>${side.title}</h2>
            ${tickList(side.points)}
          </article>`
    )
    .join("\n\n          ");

  const rules = page.rules.items
    .map(
      (item, index) => `<li class="reveal"><span class="step-num" aria-hidden="true">${pad(index + 1)}</span><p>${item}</p></li>`
    )
    .join("\n            ");

  const main = `${pageHero(p, page)}

  <section class="section section-tight">
    <div class="container">
      <div class="sides">
          ${sides}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container narrow">
      <h2 class="section-title">${page.rules.title}</h2>
      <ol class="rules" role="list">
            ${rules}
      </ol>

      <div class="prose find-code">
        <h2>${page.findCode.title}</h2>
        <p>${page.findCode.text}</p>
      </div>
    </div>
  </section>
${offerBand(p, "program-band", page.cta)}

  <section class="section section-tight">
    <div class="container narrow">
        ${sourcesBlock(p, page.sources)}
    </div>
  </section>
`;

  return document_(p, {
    title: page.title,
    description: page.description,
    schema: baseSchema(p, page),
    main
  });
}

function feesPage(p) {
  const page = p.t.pages.fees;
  const bullets = (items) => items.map((item) => `<li>${item}</li>`).join("\n            ");

  const main = `${pageHero(p, page)}

  <section class="section section-tight" aria-labelledby="glance-title">
    <div class="container narrow">
      ${sectionHead(page.glance, "glance-title", "section-head section-head-left")}
        ${dataTable(page.glance.cols, page.glance.rows, { highlightLast: true })}
      <p class="table-note">${ICONS.info}<span>${page.glance.note}</span></p>
      <p class="table-note table-note-plain">${page.glance.extra}</p>
    </div>
  </section>

  <section class="section" aria-labelledby="speed-title">
    <div class="container narrow">
      <div class="section-head section-head-left">
        <p class="eyebrow">${page.speed.eyebrow}</p>
        <h2 id="speed-title">${page.speed.title}</h2>
        <p class="lead section-lead">${page.speed.text}</p>
      </div>
        ${dataTable(page.speed.cols, page.speed.rows)}
    </div>
  </section>

  <section class="section">
    <div class="container narrow prose">
      <h2>${page.equipment.title}</h2>
      <ul class="bullets">
            ${bullets(page.equipment.items)}
      </ul>

      <h2>${page.leaving.title}</h2>
      <ul class="bullets">
            ${bullets(page.leaving.items)}
      </ul>

      <h2>${page.hikes.title}</h2>
      <p>${page.hikes.text}</p>
    </div>
  </section>
${offerBand(p, "fees-band")}

  <section class="section section-tight">
    <div class="container narrow">
        ${sourcesBlock(p, page.sources)}
    </div>
  </section>
`;

  return document_(p, {
    title: page.title,
    description: page.description,
    schema: baseSchema(p, page),
    main
  });
}

function faqPage(p) {
  const page = p.t.pages.faq;

  const faqSchema = {
    "@type": "FAQPage",
    "@id": `${p.url}#faq`,
    inLanguage: p.t.locale,
    mainEntity: p.t.faq.map((item) => ({
      "@type": "Question",
      name: stripTags(item.q),
      acceptedAnswer: { "@type": "Answer", text: stripTags(item.a) }
    }))
  };

  const main = `${pageHero(p, page)}

  <section class="section section-tight">
    <div class="container narrow">
        ${faqList(p.t.faq, 2)}

      <p class="center-cta">
        <a class="btn btn-secondary" href="${ROUTES.howto[p.lang]}">${page.cta}${ICONS.arrow}</a>
      </p>
    </div>
  </section>
${offerBand(p, "faq-band")}

  <div class="container narrow disclosure-wrap">
        ${disclosure(p.t.pages.home.disclosure)}
  </div>
`;

  return document_(p, {
    title: page.title,
    description: page.description,
    schema: baseSchema(p, page, [faqSchema]),
    main
  });
}

function notFoundPage(p) {
  const blocks = LANGS.map((lang) => {
    const { notFound } = p.all[lang].ui;
    const level = lang === p.lang ? 1 : 2;

    return `<div class="not-found-block" lang="${p.all[lang].locale}">
        <h${level}>${notFound.title}</h${level}>
        <p class="lead">${notFound.text}</p>
        <a class="btn btn-primary" href="${ROUTES.home[lang]}">${notFound.cta}${ICONS.arrow}</a>
      </div>`;
  }).join("\n      ");

  const main = `
  <section class="hero hero-page not-found">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="container narrow">
      <p class="not-found-code" aria-hidden="true">404</p>
      ${blocks}
    </div>
  </section>
`;

  return document_(p, {
    title: `${p.all.en.ui.notFound.title} · ${p.all.fr.ui.notFound.title}`,
    description: "",
    schema: null,
    main,
    robots: "noindex",
    sticky: false
  });
}

function sitemap({ config, isoDate }) {
  const urls = PAGES.flatMap((key) =>
    LANGS.map((lang) => {
      const links = [
        ...LANGS.map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${alt}" href="${config.origin}${ROUTES[key][alt]}"/>`
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${config.origin}${ROUTES[key][DEFAULT_LANG]}"/>`
      ].join("\n");

      return `  <url>
    <loc>${config.origin}${ROUTES[key][lang]}</loc>
    <lastmod>${isoDate}</lastmod>
${links}
  </url>`;
    })
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

/*
|--------------------------------------------------------------------------
| Entry point
|--------------------------------------------------------------------------
*/

const RENDERERS = { home: homePage, howto: howtoPage, program: programPage, fees: feesPage, faq: faqPage };

const fileFor = (route) => `${route.replace(/^\//, "")}index.html`;

function monthYearLabel(iso, locale) {
  const [year, month] = iso.split("-").map(Number);

  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(year, month - 1, 15)));
}

export function renderSite({ config, buildDate, assets }) {
  const ctx = {
    code: config.referralCode,
    year: TOKENS.year,
    monthYear: TOKENS.monthYear
  };

  const all = { en: enContent(ctx), fr: frContent(ctx) };
  const isoDate = buildDate.toLocaleDateString("en-CA", { timeZone: "America/Toronto" });

  const base = (lang, pageKey) => ({
    lang,
    pageKey,
    t: all[lang],
    all,
    config,
    assets,
    isoDate,
    factsCheckedLabel: monthYearLabel(config.factsCheckedIso, all[lang].locale),
    url: pageKey ? `${config.origin}${ROUTES[pageKey][lang]}` : null
  });

  const files = [];

  for (const lang of LANGS) {
    for (const pageKey of PAGES) {
      files.push({
        file: fileFor(ROUTES[pageKey][lang]),
        content: RENDERERS[pageKey](base(lang, pageKey))
      });
    }
  }

  files.push({ file: "404.html", content: notFoundPage(base(DEFAULT_LANG, null)) });
  files.push({ file: "sitemap.xml", content: sitemap({ config, isoDate }) });

  return files;
}
