/* =====================================================================
   Site-wide config: top banner, footer, news.
   - Add a new page: copy page-template.html, then add one line to `nav`.
   - News items (home page + news.html) live in data/news.js.
   ===================================================================== */
window.TA = window.TA || {};

TA.site = {
  version: "202612080757",   // set by tools/bump_version.py
  name: "Turing Agent",
  tagline: "Formal Verification Portal",
  affiliation: "Shanghai Artificial Intelligence Laboratory",
  lastUpdated: "2026-12-08",

  // Leave a URL empty ("") to hide its button.
  links: {
    report: "https://arxiv.org/pdf/2611.21299",   // technical report PDF / arXiv link
    code: "https://github.com/wangqy031216-cloud/turing-agent-formalizations" // living formalizations archive
  },

  // Top banner. `href` is the page file; the current page is highlighted automatically.
  nav: [
    { label: "Home",            href: "index.html" },
    { label: "Harness",         href: "harness.html" },
    { label: "Results",         href: "results.html" },
    { label: "Formalizations",  href: "formalizations.html" },
    { label: "Demos",           href: "demos.html" },
    { label: "News",            href: "news.html" },
    { label: "People",          href: "people.html" },
    { label: "Request",         href: "request.html" }
  ]
};
