/* =====================================================================
   Site-wide config: top banner, footer, news.
   - Add a new page: copy page-template.html, then add one line to `nav`.
   - News items (home page + news.html) live in data/news.js.
   ===================================================================== */
window.TA = window.TA || {};

TA.site = {
  version: "202612090657",   // set by tools/bump_version.py
  name: "Turing Agent",
  tagline: "Formal Verification Portal",
  tagline_zh: "形式化验证门户",
  affiliation: "Shanghai Artificial Intelligence Laboratory",
  affiliation_zh: "上海人工智能实验室",
  lastUpdated: "2026-12-09",

  // Leave a URL empty ("") to hide its button.
  links: {
    report: "https://arxiv.org/pdf/2611.21299",   // technical report PDF / arXiv link
    code: "https://github.com/wangqy031216-cloud/turing-agent-formalizations" // living formalizations archive
  },

  // Top banner. `href` is the page file; the current page is highlighted automatically.
  nav: [
    { label: "Home",            label_zh: "首页",     href: "index.html" },
    { label: "Harness",         label_zh: "架构",     href: "harness.html" },
    { label: "Results",         label_zh: "评测",     href: "results.html" },
    { label: "Formalizations",  label_zh: "形式化库", href: "formalizations.html" },
    { label: "Demos",           label_zh: "演示",     href: "demos.html" },
    { label: "News",            label_zh: "动态",     href: "news.html" },
    { label: "People",          label_zh: "团队",     href: "people.html" },
    { label: "Request",         label_zh: "申请验证", href: "request.html" }
  ]
};
