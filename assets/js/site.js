/* =====================================================================
   Turing Agent portal — shared behaviour (bilingual EN / 中文).
   Every renderer below runs only if its mount element exists on the page,
   so each page includes this one file plus the data files it needs.
   ===================================================================== */
(function () {
  "use strict";
  var TA = window.TA = window.TA || {};
  var site = TA.site || { nav: [], links: {} };

  /* ---------- helpers & i18n ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function lang() { return TA.getLang ? TA.getLang() : "en"; }
  function isZh() { return lang() === "zh"; }
  function L(obj, field) {
    if (!obj) return "";
    if (isZh() && obj[field + "_zh"] != null && obj[field + "_zh"] !== "") return obj[field + "_zh"];
    return obj[field] != null ? obj[field] : "";
  }
  function ui(key) {
    var table = (TA.i18n && TA.i18n.ui) || {};
    var cur = table[lang()] || table.en || {};
    if (cur[key] != null) return cur[key];
    return (table.en && table.en[key] != null) ? table.en[key] : "";
  }
  function filterLabel(val) {
    if (!val) return "";
    if (isZh() && TA.i18n && TA.i18n.filterLabelsZh && TA.i18n.filterLabelsZh[val]) {
      return TA.i18n.filterLabelsZh[val];
    }
    return val;
  }
  function traceMetaText(r, field) {
    if (!r) return "";
    if (isZh() && TA.i18n && TA.i18n.traces && TA.i18n.traces[r.id] && TA.i18n.traces[r.id][field + "_zh"]) {
      return TA.i18n.traces[r.id][field + "_zh"];
    }
    return r[field] || "";
  }

  function ver(src) {
    if (!src || /^(https?:)?\/\//.test(src) || !site.version) return src;
    return src + (src.indexOf("?") < 0 ? "?" : "&") + "v=" + encodeURIComponent(site.version);
  }
  function isExternal(href) { return /^https?:\/\//.test(href || ""); }
  function linkAttrs(href) {
    return 'href="' + esc(href) + '"' + (isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : "");
  }
  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(el, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }
  function currentPage() {
    var p = location.pathname.split("/").pop();
    return p === "" ? "index.html" : p;
  }
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2200);
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  /* ---------- static DOM bilingual translator (snapshots pristine EN before KaTeX) ---------- */
  function applyStaticI18n() {
    var here = currentPage();
    var titles = (TA.i18n && TA.i18n.titles && TA.i18n.titles[here]) || null;
    if (titles && titles[lang()]) document.title = titles[lang()];

    var zhDict = (TA.i18n && TA.i18n.zh) || {};
    var useZh = isZh();

    $all("[data-site-i18n]").forEach(function (el) {
      if (el._enText === undefined) el._enText = el.textContent;
      var k = el.getAttribute("data-site-i18n");
      el.textContent = (useZh && zhDict[k] != null) ? zhDict[k] : el._enText;
    });

    $all("[data-site-i18n-html]").forEach(function (el) {
      if (el._enHtml === undefined) el._enHtml = el.innerHTML;
      var k = el.getAttribute("data-site-i18n-html");
      var raw = (useZh && zhDict[k] != null) ? zhDict[k] : el._enHtml;
      el.innerHTML = raw;
      if (raw.indexOf("$") >= 0 || raw.indexOf("\\[") >= 0) {
        renderMath(el);
      }
    });
  }

  /* ---------- top banner (with global EN / 中文 toggle) ---------- */
  function renderBanner() {
    var el = $("#banner");
    if (!el) return;
    var here = currentPage();
    var curLang = lang();
    var tagText = L(site, "tagline");
    var links = (site.nav || []).map(function (n) {
      var cur = n.href === here ? ' aria-current="page"' : "";
      return '<a ' + linkAttrs(n.href) + cur + ">" + esc(L(n, "label")) + "</a>";
    }).join("");
    var langToggle =
      '<div class="lang-switch" role="group" aria-label="Language">' +
        '<button type="button" class="lang-btn" data-set-lang="en" aria-pressed="' + (curLang === "en" ? "true" : "false") + '">EN</button>' +
        '<button type="button" class="lang-btn" data-set-lang="zh" aria-pressed="' + (curLang === "zh" ? "true" : "false") + '">中文</button>' +
      "</div>";
    el.innerHTML =
      '<div class="banner-inner">' +
        '<div class="banner-top">' +
          '<a class="brand" href="index.html"><img src="' + ver("assets/img/logo.png") + '" alt="" width="45" height="20">' +
            esc(site.name || "Turing Agent") +
            (tagText ? "<small>· " + esc(tagText) + "</small>" : "") +
          "</a>" +
        "</div>" +
        '<div class="banner-end">' +
          '<nav class="nav" aria-label="Main">' + links + "</nav>" +
          langToggle +
        "</div>" +
      "</div>";
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-set-lang]");
    if (!b) return;
    var next = b.getAttribute("data-set-lang");
    if (TA.setLang && next && next !== lang()) {
      TA.setLang(next);
    }
  });

  /* ---------- footer ---------- */
  function renderFooter() {
    var el = $("#footer");
    if (!el) return;
    el.innerHTML =
      '<div class="wrap-xl footer-inner">' +
        "<div>" + esc(site.name) + " · " + esc(L(site, "affiliation")) +
          (site.lastUpdated ? esc(ui("lastUpdated") || " · Last updated ") + esc(site.lastUpdated) : "") + "</div>" +
        "<div>" + (ui("layoutInspiredHtml") || 'Layout inspired by <a href="https://shikun.io/projects/clarity" target="_blank" rel="noopener noreferrer">Clarity</a>') + "</div>" +
      "</div>";
  }

  /* ---------- optional link buttons (hidden when URL empty) ---------- */
  function wireLinkButtons() {
    $all("[data-site-link]").forEach(function (a) {
      var url = (site.links || {})[a.getAttribute("data-site-link")];
      if (url) { a.href = url; if (isExternal(url)) { a.target = "_blank"; a.rel = "noopener noreferrer"; } a.hidden = false; }
      else a.hidden = true;
    });
  }

  /* ---------- counts ---------- */
  function fillCounts() {
    var F = TA.formalizations || TA.openai || {};
    var counts = {
      formalizations: (F.problems || []).length,
      openai: (F.problems || []).length,
      demos: ((TA.demos || {}).items || []).length + (TA.traces || []).length,
      news: ((TA.news || {}).items || []).length
    };
    $all("[data-count]").forEach(function (el) {
      var k = el.getAttribute("data-count");
      if (k in counts) el.textContent = counts[k];
    });
  }

  /* ---------- formalizations: archive summary stats ---------- */
  function renderFormalizationStats() {
    var el = $("#formalizations-stats");
    var F = TA.formalizations || TA.openai;
    if (!el || !F || !F.overviewStats) return;
    el.innerHTML = F.overviewStats.map(function (s) {
      var sub = L(s, "sub");
      return '<div class="card stat' + (s.highlight ? " hl" : "") + '">' +
        '<div class="num">' + esc(s.num) + "</div>" +
        '<div class="label">' + esc(L(s, "label")) + "</div>" +
        (sub ? '<div class="sub">' + esc(sub) + "</div>" : "") +
      "</div>";
    }).join("");
  }

  /* ---------- results: benchmark table ---------- */
  var resultsActiveModel = null;
  var resultsBound = false;
  function renderResults() {
    var mount = $("#results-table");
    var pillsEl = $("#results-models");
    var R = TA.results;
    if (!mount || !R) return;
    if (resultsActiveModel == null) resultsActiveModel = R.models.length - 1;

    function draw() {
      var m = R.models[resultsActiveModel];
      var best = {};
      R.columns.forEach(function (c) {
        best[c.key] = Math.max.apply(null, R.methods.map(function (me) { return (m.rows[me.key] || {})[c.key] || 0; }));
      });
      var groups = [];
      R.columns.forEach(function (c, i) {
        var gName = L(c, "group");
        var last = groups[groups.length - 1];
        if (last && last.name === gName) last.span++; else groups.push({ name: gName, span: 1, start: i });
      });
      var starts = {};
      groups.forEach(function (g) { starts[g.start] = 1; });
      function gcls(i, base) { return base + (starts[i] && i > 0 ? " gstart" : ""); }
      function glabel(name) {
        var parts = String(name).split(" · ");
        return esc(parts[0]) + (parts[1] ? '<span class="gsub">' + esc(parts.slice(1).join(" · ")) + "</span>" : "");
      }
      var numW = (68 / R.columns.length).toFixed(3) + "%";
      var html = '<table class="ac-table results"><colgroup><col style="width:32%">' +
        R.columns.map(function () { return '<col style="width:' + numW + '">'; }).join("") + "</colgroup><thead>" +
        '<tr><th rowspan="2" class="mcol">' + esc(ui("methodColPrefix") || "Method · ") + esc(m.name) + "</th>" +
        groups.map(function (g) { return '<th colspan="' + g.span + '" class="' + gcls(g.start, "grp") + '">' + glabel(g.name) + "</th>"; }).join("") +
        "</tr><tr>" +
        R.columns.map(function (c, i) { return '<th class="' + gcls(i, "num") + '">' + esc(L(c, "label")) + "</th>"; }).join("") +
        "</tr></thead><tbody>" +
        R.methods.map(function (me) {
          var row = m.rows[me.key] || {};
          return "<tr" + (me.ours ? ' class="ours"' : "") + "><td>" + esc(L(me, "label")) + "</td>" +
            R.columns.map(function (c, i) {
              var v = row[c.key];
              var cls = gcls(i, "num") + (v === best[c.key] ? " best" : "");
              return '<td class="' + cls + '">' + (v == null ? "—" : v.toFixed(2)) + "</td>";
            }).join("") + "</tr>";
        }).join("") +
        "</tbody></table>";
      mount.innerHTML = html;
      if (pillsEl) $all(".pill", pillsEl).forEach(function (b, i) { b.setAttribute("aria-pressed", i === resultsActiveModel ? "true" : "false"); });
    }

    if (pillsEl) {
      pillsEl.innerHTML = R.models.map(function (m, i) {
        return '<button type="button" class="pill" data-i="' + i + '">' + esc(m.name) + "</button>";
      }).join("");
      if (!resultsBound) {
        resultsBound = true;
        pillsEl.addEventListener("click", function (e) {
          var b = e.target.closest(".pill"); if (!b) return;
          resultsActiveModel = +b.getAttribute("data-i");
          renderResults();
        });
      }
    }
    draw();
  }

  /* ---------- traces → demo-card shape ---------- */
  function traceDemos() {
    return (TA.traces || []).map(function (r) {
      var s = r.stats;
      var kText = traceMetaText(r, "kind") || r.kind || "";
      return {
        title: traceMetaText(r, "short") || traceMetaText(r, "title") || r.short || r.title,
        category: ui("proofTraceCat") || "Proof trace",
        tags: [kText.split(" · ")[0]].concat(r.model ? [r.model] : []),
        summary: esc(traceMetaText(r, "summary") || r.summary || ""),
        metrics: [[ui("dagNodesMetric") || "DAG nodes", s.nodes], [ui("leanProbesMetric") || "Lean probes", s.probes.toLocaleString("en-US")]]
          .concat(s.dropped ? [[ui("droppedPlansMetric") || "Dropped plans", s.dropped]] : []),
        links: [{ label: ui("replayTraceLink") || "Replay the trace →", href: "demos.html#" + r.id }]
      };
    });
  }
  function demoCard(d) {
    var title = L(d, "title") || d.title;
    var cat = L(d, "category") || d.category;
    var summary = L(d, "summary") || d.summary;
    return '<article class="card demo">' +
      '<div class="tags">' + (cat ? '<span class="tag warm">' + esc(cat) + "</span>" : "") +
        (d.tags || []).map(function (t) { return '<span class="tag plain">' + esc(t) + "</span>"; }).join("") + "</div>" +
      "<h3>" + esc(title) + "</h3>" +
      (summary ? "<p>" + summary + "</p>" : "") +
      (d.metrics && d.metrics.length ? '<div class="metrics">' + d.metrics.map(function (m) { return "<span>" + esc(m[0]) + " <b>" + esc(m[1]) + "</b></span>"; }).join("") + "</div>" : "") +
      (d.links && d.links.length ? '<div class="links">' + d.links.map(function (l) { return "<a " + linkAttrs(l.href) + ">" + esc(L(l, "label") || l.label) + "</a>"; }).join(" ") + "</div>" : "") +
      "</article>";
  }

  /* ---------- home: panel contents ---------- */
  function renderHomePanels() {
    var pe = $("#home-problems");
    var F = TA.formalizations || TA.openai;
    if (pe && F) {
      pe.innerHTML = (F.problems || []).map(function (p) {
        var b = p.badge || (p.num ? "#" + p.num : "");
        var areaText = L(p, "area") || filterLabel(p.area);
        var sumText = L(p, "summary");
        return '<a class="card tile" href="formalizations.html#' + esc(p.slug) + '">' +
          '<span class="tags" style="display:flex;gap:6px;flex-wrap:wrap">' +
            (b ? '<span class="tag warm">' + esc(b) + "</span>" : "") +
            (areaText ? '<span class="tag">' + esc(areaText) + "</span>" : "") + "</span>" +
          "<h3>" + esc(L(p, "title")) + "</h3>" +
          (sumText ? "<p>" + sumText + "</p>" : "") +
          '<span class="go">' + esc(ui("readWriteupLink") || "Read the write-up →") + "</span></a>";
      }).join("");
    }
    var te = $("#home-traces");
    if (te) te.innerHTML = traceDemos().map(demoCard).join("") || '<div class="empty">' + esc(ui("noTraces") || "No traces yet.") + "</div>";
  }

  /* ---------- tabs with sliding panels ([data-slider]) ---------- */
  function wireSliders() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $all("[data-slider]").forEach(function (root) {
      var tabs = $all('[role="tab"]', root), panels = $all('[role="tabpanel"]', root);
      var track = $(".slider-track", root), vp = $(".slider-viewport", root);
      if (!tabs.length || !track || !vp) return;
      var cur = 0;
      function fit() { vp.style.height = panels[cur].offsetHeight + "px"; }
      function go(i, opts) {
        cur = (i + tabs.length) % tabs.length;
        track.style.transform = "translateX(" + (-100 * cur) + "%)";
        tabs.forEach(function (t, j) { t.setAttribute("aria-selected", j === cur ? "true" : "false"); t.tabIndex = j === cur ? 0 : -1; });
        panels.forEach(function (p, j) {
          if (j === cur) { p.removeAttribute("inert"); p.removeAttribute("aria-hidden"); }
          else { p.setAttribute("inert", ""); p.setAttribute("aria-hidden", "true"); }
          $all("video", p).forEach(function (v) {
            if (j !== cur) v.pause();
            else if (v.hasAttribute("autoplay") && !reduce) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
          });
        });
        fit();
        if (opts && opts.focus) tabs[cur].focus();
        if (opts && opts.hash && history.replaceState) history.replaceState(null, "", cur ? "#" + panels[cur].id : location.pathname);
      }
      tabs.forEach(function (t, j) { t.addEventListener("click", function () { go(j, { hash: true }); }); });
      root.querySelector('[role="tablist"]').addEventListener("keydown", function (e) {
        var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); go(cur + k, { focus: true, hash: true }); }
        else if (e.key === "Home") { e.preventDefault(); go(0, { focus: true, hash: true }); }
        else if (e.key === "End") { e.preventDefault(); go(tabs.length - 1, { focus: true, hash: true }); }
      });
      var sx = null, sy = null;
      vp.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      vp.addEventListener("touchend", function (e) {
        if (sx == null) return;
        var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1), { hash: true });
        sx = sy = null;
      });
      if (window.ResizeObserver) {
        var ro = new ResizeObserver(function () { fit(); });
        panels.forEach(function (p) { ro.observe(p); });
      } else {
        window.addEventListener("resize", fit);
        window.addEventListener("load", fit);
      }
      var start = 0, h = location.hash.replace(/^#/, "");
      panels.forEach(function (p, j) { if (p.id === h) start = j; });
      root.classList.add("no-anim");
      go(start);
      requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove("no-anim"); }); });
    });
  }

  /* ---------- Formalizations: problem explorer ---------- */
  function statusInfo(s) {
    var map = {
      "verified":    { label: ui("statusVerified") || "Verified", cls: "green" },
      "in-progress": { label: ui("statusInProgress") || "In progress", cls: "amber" },
      "open":        { label: ui("statusOpen") || "Open", cls: "plain" }
    };
    return map[s] || { label: s || "", cls: "plain" };
  }
  function statusTag(s) {
    var st = statusInfo(s);
    return st.label ? '<span class="tag ' + st.cls + '">' + esc(st.label) + "</span>" : "";
  }

  function traceFor(p) {
    if (!p || !p.trace) return null;
    return (TA.traces || []).filter(function (r) { return r.id === p.trace; })[0] || null;
  }

  var explorerController = null;
  function renderExplorer() {
    var root = $("#explorer");
    var D = TA.formalizations || TA.openai;
    if (!root || !D) return;
    if (explorerController) {
      explorerController.rebuild();
      return;
    }

    var problems = D.problems || [];
    var state = { q: "", collection: "all", area: "all", status: "all", slug: null };

    var collections = [];
    problems.forEach(function (p) { if (p.collection && collections.indexOf(p.collection) < 0) collections.push(p.collection); });
    var areas = [];
    problems.forEach(function (p) { if (p.area && areas.indexOf(p.area) < 0) areas.push(p.area); });
    var statuses = [];
    problems.forEach(function (p) { if (p.status && statuses.indexOf(p.status) < 0) statuses.push(p.status); });

    function itemBadge(p) {
      return p.badge || (p.num ? "#" + p.num : "");
    }

    function matches(p) {
      if (state.collection !== "all" && p.collection !== state.collection) return false;
      if (state.area !== "all" && p.area !== state.area) return false;
      if (state.status !== "all" && p.status !== state.status) return false;
      if (!state.q) return true;
      var hay = [
        p.title, p.title_zh, p.badge, p.num,
        p.collection, filterLabel(p.collection),
        p.area, p.area_zh, filterLabel(p.area),
        p.summary, p.summary_zh, p.slug
      ].join(" ").toLowerCase();
      return state.q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
    }

    function block(cls, kind, html) {
      return html ? '<div class="' + cls + '"><span class="kind">' + esc(kind) + "</span>" + html + "</div>" : "";
    }

    var listEl, detailEl, countEl, colEl;

    function drawList() {
      var shown = problems.filter(matches);
      var fmtCount = ui("ofFormalizations");
      countEl.textContent = typeof fmtCount === "function"
        ? fmtCount(shown.length, problems.length)
        : (shown.length + " of " + problems.length + " formalizations");
      if (!shown.length) {
        listEl.innerHTML = '<div class="empty">' + esc(ui("noFormalizationMatch") || "No formalization matches this filter.") + "</div>";
        return;
      }
      listEl.innerHTML = shown.map(function (p) {
        var b = itemBadge(p);
        var areaText = L(p, "area") || filterLabel(p.area);
        return '<button type="button" class="pitem" role="option" data-slug="' + esc(p.slug) + '" aria-selected="' + (p.slug === state.slug) + '">' +
          '<span class="meta">' + (b ? '<span class="id">' + esc(b) + "</span>" : "") + "<span>" + esc(areaText) + "</span>" +
            (traceFor(p) ? '<span class="demo-badge">' + esc(ui("demoBadge") || "▶ Demo") + "</span>" : "") + "</span>" +
          '<span class="t">' + esc(L(p, "title")) + "</span>" +
          "</button>";
      }).join("");
    }

    function drawDetail() {
      var p = problems.filter(function (x) { return x.slug === state.slug; })[0];
      if (!p) { detailEl.innerHTML = ""; return; }
      var b = itemBadge(p);
      var colText = filterLabel(p.collection);
      var areaText = L(p, "area") || filterLabel(p.area);
      var titleText = L(p, "title");
      var sumText = L(p, "summary");
      var html = '<article class="card detail" aria-live="polite">' +
        '<header class="detail-head">' +
          '<div class="tags">' +
            (b ? '<span class="tag warm">' + esc(b) + "</span>" : "") +
            (colText ? '<span class="tag plain">' + esc(colText) + "</span>" : "") +
            (areaText ? '<span class="tag">' + esc(areaText) + "</span>" : "") +
            statusTag(p.status) +
            (p.toolchain ? '<span class="tag plain">' + esc(p.toolchain) + "</span>" : "") +
            (p.model ? '<span class="tag plain">' + esc(p.model) + "</span>" : "") +
          "</div>" +
          "<h2>" + esc(titleText) + "</h2>" +
          (sumText ? '<p class="ui muted" style="font-size:.92rem;margin:0">' + sumText + "</p>" : "") +
          (function () {
            var t = traceFor(p);
            var btns = [];
            if (t) btns.push('<a class="btn primary" href="demos.html#' + esc(t.id) + '">' + esc(ui("replayInDemosCta") || "▶ Replay this proof in Demos") + "</a>");
            (p.links || []).forEach(function (l) {
              btns.push('<a class="btn" ' + linkAttrs(l.href) + ">" + esc(L(l, "label") || l.label) + "</a>");
            });
            if (!btns.length) return "";
            return '<div class="replay-cta">' + btns.join("") +
              (t ? '<span class="mono">' + t.stats.nodes + esc(ui("dagNodesCount") || " DAG nodes · ") + t.stats.probes.toLocaleString("en-US") + esc(ui("leanProbesCount") || " Lean probes") +
                (t.stats.dropped ? " · " + t.stats.dropped + esc(ui("droppedPlansCount") || " dropped plans") : "") + "</span>" : "") +
              "</div>";
          })() +
        "</header>";
      if (p.stats && p.stats.length) {
        html += '<dl class="kv">' + p.stats.map(function (s) {
          return "<div><dt>" + esc(L(s, "k")) + "</dt><dd>" + esc(L(s, "v")) + "</dd></div>";
        }).join("") + "</dl>";
      }
      html += '<div class="prose">';
      var introHtml = L(p, "intro");
      var defHtml = L(p, "definition");
      var noteHtml = L(p, "note");
      var thmHtml = L(p, "theorem");
      var existHtml = L(p, "existing");
      var existTitle = L(p, "existingTitle") || ui("existingDefaultTitle") || "Existing formalization by OpenAI";
      var procList = (isZh() && p.process_zh && p.process_zh.length) ? p.process_zh : p.process;

      if (introHtml) html += "<p>" + introHtml + "</p>";
      html += block("def-box", ui("problemDefKind") || "Problem definition.", defHtml);
      if (noteHtml) html += "<p>" + noteHtml + "</p>";
      html += block("thm-box", ui("targetThmKind") || "Target theorem.", thmHtml);
      if (existHtml) html += "<h3>" + esc(existTitle) + "</h3><p>" + existHtml + "</p>";
      if (procList && procList.length) {
        html += "<h3>" + esc(ui("howVerifiedTitle") || "How Turing Agent verified it") + "</h3>" + procList.map(function (t) { return "<p>" + t + "</p>"; }).join("");
      }
      (p.code || []).forEach(function (c) {
        var cTitle = L(c, "title");
        html += (cTitle ? "<h3>" + esc(cTitle) + "</h3>" : "") + '<pre class="code"><code>' + esc(c.lean || c.text || "") + "</code></pre>";
      });
      if (p.video && p.video.src) {
        var vCap = L(p.video, "caption");
        html += '<figure class="figure" style="margin-top:1.4rem"><div class="mat video-mat"><video class="showcase" src="' + esc(ver(p.video.src)) + '"' +
          (p.video.poster ? ' poster="' + esc(ver(p.video.poster)) + '"' : "") +
          ' muted loop playsinline controls preload="metadata"></video></div>' +
          (vCap ? "<figcaption>" + vCap + "</figcaption>" : "") + "</figure>";
      }
      if (p.figure && p.figure.src) {
        var fCap = L(p.figure, "caption");
        html += '<figure class="figure" style="margin-top:1.4rem"><div class="mat"><img class="zoomable" loading="lazy" src="' + esc(ver(p.figure.src)) + '" alt="' + esc(titleText) + ' proof DAG"></div>' +
          (fCap ? "<figcaption>" + fCap + "</figcaption>" : "") + "</figure>";
      } else if (p.liveDagTrace) {
        html += '<figure class="figure" style="margin-top:1.4rem">' +
          '<div class="spotlight-dag-card" style="max-height:none">' +
            '<div class="spotlight-dag-head">' +
              '<div class="dag-head-meta"><span class="dag-badge">' + esc(ui("verifiedDagBadge") || "Verified Proof DAG") + '</span><span class="dag-info">' + esc(titleText) + "</span></div>" +
              '<a class="btn primary dag-replay-btn" href="demos.html#' + esc(p.liveDagTrace) + '">' + esc(ui("stepReplayBtn") || "▶ Step-by-step Replay") + "</a>" +
            "</div>" +
            '<div class="dag-wrap spotlight-dag-wrap" id="detail-dag-wrap" style="max-height:520px"><div class="dag" id="detail-dag"></div></div>' +
          "</div>" +
          "<figcaption>" + (ui("qcsdDagCaptionHtml") || "") + "</figcaption>" +
        "</figure>";
      }
      if (p.links && p.links.length) {
        html += '<div class="links" style="margin-top:1.2rem">' + p.links.map(function (l) {
          return '<a class="btn" ' + linkAttrs(l.href) + ">" + esc(L(l, "label") || l.label) + "</a>";
        }).join("") + "</div>";
      }
      html += "</div></article>";
      detailEl.innerHTML = html;
      renderMath(detailEl);
      if (p.liveDagTrace && typeof mountInlineTraceDag === "function") {
        mountInlineTraceDag(p.liveDagTrace, "#detail-dag", "#detail-dag-wrap");
      }
    }

    function select(slug, opts) {
      state.slug = slug;
      if (listEl) {
        $all(".pitem", listEl).forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-slug") === slug ? "true" : "false"); });
      }
      drawDetail();
      if (opts && opts.push && history.replaceState) history.replaceState(null, "", "#" + slug);
      if (opts && opts.scroll && window.matchMedia("(max-width: 960px)").matches) detailEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function mountShell() {
      root.innerHTML =
        '<aside class="explorer-side">' +
          '<input id="p-search" class="search" type="search" value="' + esc(state.q) + '" placeholder="' + esc(ui("searchPlaceholder") || "Search title, ID, area…") + '" aria-label="' + esc(ui("searchPlaceholder") || "Search formalizations") + '">' +
          (collections.length > 1 ?
            '<div class="pills" id="p-collections" aria-label="Filter by source">' +
              '<button type="button" class="pill" data-collection="all" aria-pressed="' + (state.collection === "all" ? "true" : "false") + '">' + esc(ui("allSources") || "All sources") + "</button>" +
              collections.map(function (c) { return '<button type="button" class="pill" data-collection="' + esc(c) + '" aria-pressed="' + (state.collection === c ? "true" : "false") + '">' + esc(filterLabel(c)) + "</button>"; }).join("") +
            "</div>" : "") +
          '<div class="pills" id="p-areas" aria-label="Filter by area">' +
            '<button type="button" class="pill" data-area="all" aria-pressed="' + (state.area === "all" ? "true" : "false") + '">' + esc(ui("allAreas") || "All areas") + "</button>" +
            areas.map(function (a) { return '<button type="button" class="pill" data-area="' + esc(a) + '" aria-pressed="' + (state.area === a ? "true" : "false") + '">' + esc(filterLabel(a)) + "</button>"; }).join("") +
          "</div>" +
          (statuses.length > 1 ?
            '<div class="pills" id="p-status" aria-label="Filter by status">' +
              '<button type="button" class="pill" data-status="all" aria-pressed="' + (state.status === "all" ? "true" : "false") + '">' + esc(ui("anyStatus") || "Any status") + "</button>" +
              statuses.map(function (s) { return '<button type="button" class="pill" data-status="' + esc(s) + '" aria-pressed="' + (state.status === s ? "true" : "false") + '">' + esc(statusInfo(s).label) + "</button>"; }).join("") +
            "</div>" : "") +
          '<div class="count" id="p-count"></div>' +
          '<div class="plist" id="p-list" role="listbox" aria-label="Formalizations"></div>' +
        "</aside>" +
        '<div id="p-detail"></div>';

      listEl = $("#p-list", root);
      detailEl = $("#p-detail", root);
      countEl = $("#p-count", root);
      colEl = $("#p-collections", root);

      listEl.addEventListener("click", function (e) {
        var b = e.target.closest(".pitem"); if (!b) return;
        select(b.getAttribute("data-slug"), { push: true, scroll: true });
      });
      $("#p-search", root).addEventListener("input", function (e) { state.q = e.target.value.trim().toLowerCase(); drawList(); });
      if (colEl) colEl.addEventListener("click", function (e) {
        var b = e.target.closest(".pill"); if (!b) return;
        state.collection = b.getAttribute("data-collection");
        $all(".pill", e.currentTarget).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        drawList();
      });
      $("#p-areas", root).addEventListener("click", function (e) {
        var b = e.target.closest(".pill"); if (!b) return;
        state.area = b.getAttribute("data-area");
        $all(".pill", e.currentTarget).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        drawList();
      });
      var stEl = $("#p-status", root);
      if (stEl) stEl.addEventListener("click", function (e) {
        var b = e.target.closest(".pill"); if (!b) return;
        state.status = b.getAttribute("data-status");
        $all(".pill", e.currentTarget).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        drawList();
      });
    }

    var aliases = {
      "qcsd": "qcsd-subexponential",
      "116": "matrix-hitting",
      "186": "hypergraph-influence",
      "235": "random-3sat"
    };
    function fromHash() {
      var h = decodeURIComponent(location.hash.replace(/^#/, ""));
      if (!h) return null;
      var mapped = aliases[h.toLowerCase()] || h;
      var hit = problems.filter(function (p) {
        return p.slug === mapped || (p.num && p.num.toLowerCase() === mapped.toLowerCase());
      })[0];
      return hit ? hit.slug : null;
    }
    function applyHashRoute(shouldScroll) {
      var raw = decodeURIComponent(location.hash.replace(/^#/, ""));
      if (raw === "openai-problems") {
        if (collections.indexOf("OpenAI Math") >= 0) {
          state.collection = "OpenAI Math";
          if (colEl) {
            $all(".pill", colEl).forEach(function (x) {
              x.setAttribute("aria-pressed", x.getAttribute("data-collection") === "OpenAI Math" ? "true" : "false");
            });
          }
        }
        var firstOai = problems.filter(function (p) { return p.collection === "OpenAI Math"; })[0];
        if (firstOai) state.slug = firstOai.slug;
        drawList();
        drawDetail();
        if (shouldScroll) root.scrollIntoView({ block: "start" });
        return true;
      }
      var s = fromHash();
      if (s) {
        select(s);
        drawList();
        if (shouldScroll) root.scrollIntoView({ block: "start" });
        return true;
      }
      return false;
    }

    mountShell();
    window.addEventListener("hashchange", function () { applyHashRoute(true); });

    if (!applyHashRoute(false)) {
      state.slug = problems[0] && problems[0].slug;
      drawList();
      drawDetail();
    } else {
      setTimeout(function () { root.scrollIntoView({ block: "start" }); }, 0);
    }

    explorerController = {
      rebuild: function () {
        mountShell();
        drawList();
        drawDetail();
      }
    };
  }

  /* ---------- demos gallery ---------- */
  function renderDemos() {
    var grid = $("#demo-grid");
    var D = TA.demos;
    if (!grid || !D) return;
    var items = D.items || [];
    var sec = $("#more-demos");
    if (sec) sec.hidden = !items.length;
    if (!items.length) return;
    var cats = [];
    items.forEach(function (d) { if (d.category && cats.indexOf(d.category) < 0) cats.push(d.category); });
    var filterEl = $("#demo-filters");
    var active = "all";

    function draw() {
      var shown = items.filter(function (d) { return active === "all" || d.category === active; });
      if (!shown.length) { grid.innerHTML = '<div class="empty" style="grid-column:1/-1">' + esc(ui("nothingHere") || "Nothing here yet.") + "</div>"; return; }
      grid.innerHTML = shown.map(demoCard).join("");
    }

    if (filterEl) {
      filterEl.innerHTML = '<button type="button" class="pill" data-cat="all" aria-pressed="true">' + esc(ui("allFilterPrefix") || "All") + " (" + items.length + ")</button>" +
        cats.map(function (c) {
          var n = items.filter(function (d) { return d.category === c; }).length;
          return '<button type="button" class="pill" data-cat="' + esc(c) + '" aria-pressed="false">' + esc(c) + " (" + n + ")</button>";
        }).join("");
      filterEl.onclick = function (e) {
        var b = e.target.closest(".pill"); if (!b) return;
        active = b.getAttribute("data-cat");
        $all(".pill", filterEl).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        draw();
      };
    }
    draw();
  }

  /* ---------- news (home + news.html) ---------- */
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function newsItems() { return ((TA.news || {}).items || []).slice(); }

  function renderHomeNews() {
    var mount = $("#home-news");
    if (!mount) return;
    var today = todayStr();
    var latest = newsItems().filter(function (item) {
      return item.date <= today;
    }).sort(function (a, b) {
      return b.date.localeCompare(a.date);
    }).slice(0, 2);

    mount.innerHTML = latest.map(function (item) {
      var titleText = L(item, "homeTitle") || L(item, "title");
      var sumText = L(item, "homeSummary");
      return '<li><time datetime="' + esc(item.date) + '">' + esc(item.date) + "</time>" +
        '<div><h3><a href="news.html#' + esc(item.id) + '">' + esc(titleText) + "</a></h3>" +
        (sumText ? "<p>" + esc(sumText) + "</p>" : "") + "</div></li>";
    }).join("");
  }

  function renderNewsPage() {
    var up = $("#news-upcoming"), list = $("#news-list");
    if (!TA.news || (!up && !list)) return;
    var introEl = $("#news-intro");
    var introText = L(TA.news, "intro");
    if (introEl && introText) introEl.textContent = introText;
    var today = todayStr();
    var all = newsItems();
    var upcoming = all.filter(function (s) { return (s.date || "") > today; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var done = all.filter(function (s) { return (s.date || "") <= today; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });

    var hash = decodeURIComponent(location.hash.replace(/^#/, ""));
    var withProgram = all.filter(function (s) { return s.program || s.intro || s.photo; })
      .sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var openId = all.filter(function (s) { return s.id && s.id === hash; })[0] || withProgram[0] || null;

    function speakerLine(spkList) {
      return (spkList || []).map(function (p) {
        var nameText = L(p, "name") || p.name;
        var affilText = L(p, "affil") || p.affil;
        return '<span class="spk"><b>' + esc(nameText) + "</b>" + (affilText ? " · " + esc(affilText) : "") + "</span>";
      }).join("");
    }
    function item(it) {
      var biosList = (isZh() && it.bios_zh && it.bios_zh.length) ? it.bios_zh : it.bios;
      var absText = L(it, "abstract");
      var hasMore = absText || (biosList && biosList.length);
      var primaryTitle = isZh() && it.title_zh ? it.title_zh : it.title;
      var secondaryTitle = isZh()
        ? (it.title_zh && it.title !== it.title_zh ? it.title : "")
        : (it.title_zh || "");
      var moreSummary = (biosList || []).length > 1
        ? (ui("absSpeakerPlural") || "Abstract & speakers")
        : (ui("absSpeakerSingle") || "Abstract & speaker");
      return '<div class="prog-item' + (it.kind === "break" ? " brk" : "") + '">' +
        '<div class="prog-time">' + esc(it.time || "") + "</div>" +
        "<div>" +
          '<div class="prog-title">' + esc(primaryTitle) + "</div>" +
          (secondaryTitle ? '<div class="prog-zh">' + esc(secondaryTitle) + "</div>" : "") +
          (it.speakers ? '<div class="prog-spk">' + speakerLine(it.speakers) + "</div>" : "") +
          (hasMore ? '<details class="prog-more"><summary>' + esc(moreSummary) + "</summary>" +
            (absText ? '<p class="prog-abs">' + esc(absText) + "</p>" : "") +
            (biosList || []).map(function (b) { return '<p class="prog-bio">' + b + "</p>"; }).join("") +
          "</details>" : "") +
        "</div></div>";
    }
    function detail(s) {
      if (!(s.program || s.intro || s.photo)) return "";
      var subText = L(s, "subtitle");
      var introHtml = L(s, "intro");
      var photoCap = s.photo ? L(s.photo, "caption") : "";
      var html = '<details class="ws-detail"' + (s === openId ? " open" : "") + "><summary>" + esc(ui("progSummaryLabel") || "Program, abstracts & photos") + "</summary>" +
        '<div class="ws-body">' +
          '<div class="ws-top">' +
            "<div>" +
              (subText ? '<p class="ws-sub">' + esc(subText) + "</p>" : "") +
              (introHtml ? '<p class="ws-intro">' + introHtml + "</p>" : "") +
            "</div>" +
            (s.poster ? '<figure class="ws-poster"><img class="zoomable" loading="lazy" src="' + esc(ver(s.poster)) + '" alt="' + esc(L(s, "title")) + '"><figcaption>' + esc(ui("posterCaption") || "Poster · click to enlarge") + "</figcaption></figure>" : "") +
          "</div>" +
          (s.program || []).map(function (sec) {
            return '<section class="prog-sec"><div class="prog-head"><span>' + esc(L(sec, "name")) + "</span>" + (sec.time ? "<span>" + esc(sec.time) + "</span>" : "") + "</div>" +
              (sec.items || []).map(item).join("") + "</section>";
          }).join("") +
          (s.photo && s.photo.src ? '<figure class="ws-photo"><img class="zoomable" loading="lazy" src="' + esc(ver(s.photo.src)) + '" alt="' + esc(photoCap || "Workshop photo") + '">' +
            (photoCap ? "<figcaption>" + esc(photoCap) + "</figcaption>" : "") + "</figure>" : "") +
        "</div></details>";
      return html;
    }
    function row(s) {
      var typeText = L(s, "type");
      var timeText = L(s, "time");
      var placeText = L(s, "place");
      var seriesText = L(s, "series");
      var sumHtml = L(s, "summary");
      var spkText = L(s, "speakers");
      var primaryTitle = isZh() && s.title_zh ? s.title_zh : s.title;
      var secondaryTitle = isZh()
        ? (s.title_zh && s.title !== s.title_zh ? s.title : "")
        : (s.title_zh || "");
      return '<div class="row"' + (s.id ? ' id="' + esc(s.id) + '"' : "") + ">" +
        '<div class="when">' + (typeText ? '<span class="tag warm news-type">' + esc(typeText) + "</span>" : "") + esc(s.date || "") +
          (timeText ? "<br>" + esc(timeText) : "") + (placeText ? "<br>" + esc(placeText) : "") + "</div>" +
        "<div>" +
          (seriesText ? '<div class="ws-series">' + esc(seriesText) + "</div>" : "") +
          "<h3>" + esc(primaryTitle) + "</h3>" +
          (secondaryTitle ? '<div class="prog-zh" style="margin-top:2px">' + esc(secondaryTitle) + "</div>" : "") +
          (sumHtml ? "<p>" + sumHtml + "</p>" : "") +
          (spkText ? '<div class="who">' + esc(spkText) + "</div>" : "") +
          (s.links && s.links.length ? '<div class="links">' + s.links.map(function (l) { return "<a " + linkAttrs(l.href) + ">" + esc(L(l, "label") || l.label) + "</a>"; }).join("") + "</div>" : "") +
        "</div>" +
        detail(s) +
        "</div>";
    }
    var upSec = $("#news-upcoming-sec");
    if (upSec) upSec.hidden = !upcoming.length;
    if (up) up.innerHTML = upcoming.map(row).join("");
    if (list) list.innerHTML = done.length ? done.map(row).join("") : '<div class="empty" style="border:0">' + esc(ui("noNewsYet") || "No news yet.") + "</div>";
  }

  /* ---------- lightbox for figures ---------- */
  function wireLightbox() {
    document.addEventListener("click", function (e) {
      var img = e.target.closest("img.zoomable");
      if (img) {
        var lb = document.createElement("div");
        lb.className = "lightbox";
        lb.setAttribute("role", "dialog");
        lb.setAttribute("aria-label", ui("enlargedFigureAria") || "Enlarged figure");
        lb.innerHTML = '<img src="' + esc(img.currentSrc || img.src) + '" alt="' + esc(img.alt) + '">';
        document.body.appendChild(lb);
        var close = function () { lb.remove(); document.removeEventListener("keydown", onKey); };
        var onKey = function (ev) { if (ev.key === "Escape") close(); };
        lb.addEventListener("click", close);
        document.addEventListener("keydown", onKey);
      }
    });
  }

  /* ---------- copy buttons ---------- */
  function wireCopy() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-copy]"); if (!b) return;
      var src = document.getElementById(b.getAttribute("data-copy"));
      if (!src) return;
      copyText(src.textContent.trim()).then(function (ok) {
        toast(ok ? (ui("copiedToast") || "Copied to clipboard") : (ui("copyFailToast") || "Copy failed — select the text manually"));
      });
    });
  }

  /* ---------- people page (people.html) ---------- */
  function renderPeople() {
    var mount = $("#people"), P = TA.people;
    if (!mount || !P) return;
    var introEl = $("#people-intro");
    var introText = L(P, "intro");
    if (introEl && introText) introEl.textContent = introText;
    var roleLabels = {};
    (P.roles || []).forEach(function (role) { roleLabels[role.mark] = L(role, "label"); });
    var useZh = isZh();

    function person(m) {
      var refs = (m.affiliations || []).concat(m.marks || []);
      var links = refs.map(function (ref) {
        var target = typeof ref === "number" ? "#affiliation-" + ref : "#author-notes";
        var label = roleLabels[ref] || ("Author reference " + ref);
        var roleClass = typeof ref === "number" ? "" : ' class="author-role-mark"';
        return "<a" + roleClass + ' href="' + esc(target) + '" aria-label="' + esc(label) + '" title="' + esc(label) + '">' + esc(ref) + "</a>";
      }).join(", ");

      var primaryName = (useZh && m.name_zh) ? m.name_zh : m.name;
      var secondaryName = useZh
        ? (m.name_zh ? m.name : "")
        : (m.name_zh || "");

      return '<article class="person">' +
        '<div class="person-portrait">' +
          (m.photo ? '<img class="person-photo" loading="lazy" src="' + esc(ver(m.photo)) + '" alt="' + esc(primaryName) + '" width="112" height="112">'
                   : '<div class="person-photo" aria-hidden="true"></div>') +
        "</div>" +
        '<h3 class="person-name">' + esc(primaryName) +
          (refs.length ? '<sup class="person-refs">' + links + "</sup>" : "") + "</h3>" +
        (secondaryName ? '<div class="person-zh"' + (useZh ? "" : ' lang="zh"') + ">" + esc(secondaryName) + "</div>" : "") +
      "</article>";
    }

    mount.innerHTML = (P.groups || []).map(function (g) {
      var gTitle = L(g, "title");
      return '<div class="people-group">' +
        (gTitle ? '<h2 class="people-title">' + esc(gTitle) + "</h2>" : "") +
        '<div class="people-grid">' + (g.members || []).map(person).join("") + "</div></div>";
    }).join("");

    var notes = $("#author-notes");
    if (notes) notes.innerHTML = (P.roles || []).map(function (role) {
      return '<span><sup class="author-role-mark">' + esc(role.mark) + "</sup> " + esc(L(role, "label")) + "</span>";
    }).join(useZh ? "，" : ", ");

    var affiliations = $("#people-affiliations");
    if (affiliations) affiliations.innerHTML = (P.affiliations || []).map(function (affiliation) {
      return '<li id="affiliation-' + esc(affiliation.id) + '">' +
        '<span class="affiliation-number">' + esc(affiliation.id) + "</span>" +
        '<div><h3 class="affiliation-institution">' + esc(L(affiliation, "institution")) + "</h3>" +
          "<p>" + esc(L(affiliation, "unit")) + "</p></div>" +
      "</li>";
    }).join("");
  }

  /* ---------- videos: no autoplay for visitors who ask for reduced motion ---------- */
  function wireVideos() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) return;
    $all("video[autoplay]").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); });
  }

  /* ---------- OpenAI spotlight carousel on home ---------- */
  var refreshSpotlightI18n = null;
  function wireSpotlightCarousel() {
    var root = $("#spotlight-carousel");
    if (!root) return;
    var tabs = $all(".spotlight-tab", root);
    var track = $(".spotlight-track", root);
    var slides = $all(".spotlight-slide", root);
    var vp = $(".spotlight-viewport", root);
    var prevBtn = $(".spotlight-prev", root);
    var nextBtn = $(".spotlight-next", root);
    var pauseBtn = $(".spotlight-pause", root);
    var tip = $(".spotlight-status-text", root);
    if (!tabs.length || !track || !slides.length) return;

    var cur = 0;
    var duration = 7000;
    var isManualPaused = false;
    var isHovered = false;
    var progressStart = 0;
    var animFrame = null;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function syncCardHeights() {
      slides.forEach(function (slide) {
        var content = slide.querySelector(".spotlight-content");
        var dagCard = slide.querySelector(".spotlight-dag-card");
        var dagWrap = slide.querySelector(".spotlight-dag-wrap");
        var head = slide.querySelector(".spotlight-dag-head");
        var foot = slide.querySelector(".spotlight-dag-foot");
        if (!content || !dagCard || !dagWrap) return;
        if (window.matchMedia("(min-width: 861px)").matches) {
          var targetH = content.offsetHeight;
          if (targetH > 0) {
            var chromeH = (head ? head.offsetHeight : 42) + (foot ? foot.offsetHeight : 38);
            var wrapH = Math.max(340, targetH - chromeH);
            dagWrap.style.height = wrapH + "px";
            dagWrap.style.maxHeight = wrapH + "px";
            dagCard.style.height = targetH + "px";
            dagCard.style.maxHeight = targetH + "px";
          }
        } else {
          dagWrap.style.height = "380px";
          dagWrap.style.maxHeight = "420px";
          dagCard.style.height = "auto";
          dagCard.style.maxHeight = "none";
        }
      });
    }

    function fitHeight() {
      syncCardHeights();
      if (vp && slides[cur]) {
        vp.style.height = slides[cur].offsetHeight + "px";
      }
    }

    function updateProgress(now) {
      if (isManualPaused || isHovered || reduce) return;
      var elapsed = now - progressStart;
      var pct = Math.min(100, (elapsed / duration) * 100);
      var activeTab = tabs[cur];
      if (activeTab) {
        var fill = activeTab.querySelector(".tab-progress-fill");
        if (fill) fill.style.width = pct + "%";
      }
      if (elapsed >= duration) {
        go(cur + 1);
      } else {
        animFrame = requestAnimationFrame(updateProgress);
      }
    }

    function resetTimer() {
      if (animFrame) cancelAnimationFrame(animFrame);
      tabs.forEach(function (t) {
        var fill = t.querySelector(".tab-progress-fill");
        if (fill) fill.style.width = "0%";
      });
      if (isManualPaused || isHovered || reduce) return;
      progressStart = performance.now();
      animFrame = requestAnimationFrame(updateProgress);
    }

    function updatePauseTexts() {
      if (pauseBtn) {
        pauseBtn.innerHTML = isManualPaused ? (ui("pauseBtnResume") || "▶ Resume") : (ui("pauseBtnPause") || "❚❚ Pause");
        pauseBtn.setAttribute("aria-label", isManualPaused ? (ui("pauseAriaResume") || "Resume auto-slide") : (ui("pauseAriaPause") || "Pause auto-slide"));
      }
      if (tip) {
        tip.textContent = isManualPaused
          ? (ui("spotTipPaused") || "Auto-slide paused")
          : (isHovered ? (ui("spotTipHover") || "Paused (hovering)") : (ui("spotTipAuto") || "Auto-advances · Hover to pause"));
      }
    }

    function go(i, opts) {
      cur = (i + tabs.length) % tabs.length;
      track.style.transform = "translateX(" + (-100 * cur) + "%)";
      tabs.forEach(function (t, j) {
        var sel = j === cur;
        t.setAttribute("aria-selected", sel ? "true" : "false");
        t.tabIndex = sel ? 0 : -1;
        var fill = t.querySelector(".tab-progress-fill");
        if (fill && !sel) fill.style.width = "0%";
      });
      slides.forEach(function (s, j) {
        if (j === cur) {
          s.removeAttribute("inert");
          s.removeAttribute("aria-hidden");
        } else {
          s.setAttribute("inert", "");
          s.setAttribute("aria-hidden", "true");
        }
        $all("video", s).forEach(function (v) {
          if (j !== cur) {
            v.pause();
          } else if (v.hasAttribute("autoplay") && !reduce) {
            var p = v.play();
            if (p && p.catch) p.catch(function () {});
          }
        });
      });
      fitHeight();
      if (opts && opts.focus && tabs[cur]) tabs[cur].focus();
      resetTimer();
    }

    tabs.forEach(function (t, j) {
      t.addEventListener("click", function () { go(j); });
    });

    if (prevBtn) prevBtn.addEventListener("click", function () { go(cur - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { go(cur + 1); });

    function setPauseState(paused, manual) {
      if (manual) isManualPaused = paused;
      updatePauseTexts();
      if (isManualPaused || isHovered) {
        if (animFrame) cancelAnimationFrame(animFrame);
      } else {
        resetTimer();
      }
    }

    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        setPauseState(!isManualPaused, true);
      });
    }

    root.addEventListener("mouseenter", function () {
      isHovered = true;
      setPauseState(isManualPaused, false);
    });
    root.addEventListener("mouseleave", function () {
      isHovered = false;
      setPauseState(isManualPaused, false);
    });

    var tablist = root.querySelector('[role="tablist"]');
    if (tablist) {
      tablist.addEventListener("keydown", function (e) {
        var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); go(cur + k, { focus: true }); }
        else if (e.key === "Home") { e.preventDefault(); go(0, { focus: true }); }
        else if (e.key === "End") { e.preventDefault(); go(tabs.length - 1, { focus: true }); }
      });
    }

    if (vp) {
      var sx = null, sy = null;
      vp.addEventListener("touchstart", function (e) {
        sx = e.touches[0].clientX; sy = e.touches[0].clientY;
      }, { passive: true });
      vp.addEventListener("touchend", function (e) {
        if (sx == null) return;
        var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 50 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
          go(cur + (dx < 0 ? 1 : -1));
        }
        sx = sy = null;
      });
    }

    if (window.ResizeObserver && vp) {
      var ro = new ResizeObserver(function () { fitHeight(); });
      slides.forEach(function (s) { ro.observe(s); });
    } else {
      window.addEventListener("resize", fitHeight);
      window.addEventListener("load", fitHeight);
    }

    slides.forEach(function (s) { renderMath(s); });
    updatePauseTexts();
    go(0);

    refreshSpotlightI18n = function () {
      updatePauseTexts();
      slides.forEach(function (s) { renderMath(s); });
      fitHeight();
    };
  }

  /* ---------- Render Demo DAGs in Spotlight Cards ---------- */
  var mountInlineTraceDag = null;
  function renderSpotlightDags() {
    var NS = "http://www.w3.org/2000/svg";
    var W = 168, H = 34, GX = 14, ROWGAP = 12, LAYERGAP = 42;

    function clipLabel(s, max) { return s.length > max ? s.slice(0, max - 1) + "…" : s; }
    function pretty(n) {
      if (n.label) return n.label;
      return n.id.replace(/^ProofSteps\./, "").replace(/_/g, " ");
    }
    function svg(tag, attrs) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      return e;
    }

    function layout(nodes, width) {
      var ids = nodes.map(function (n) { return n.id; }), has = {};
      ids.forEach(function (i) { has[i] = 1; });
      var kids = {}, parents = {};
      ids.forEach(function (i) { kids[i] = []; parents[i] = []; });
      nodes.forEach(function (n) {
        (n._deps || n.deps || []).forEach(function (c) {
          if (has[c] && c !== n.id) { kids[n.id].push(c); parents[c].push(n.id); }
        });
      });
      var layer = {}, indeg = {}, q = [];
      ids.forEach(function (i) { layer[i] = 0; indeg[i] = parents[i].length; if (!indeg[i]) q.push(i); });
      while (q.length) {
        var x = q.shift();
        kids[x].forEach(function (c) { layer[c] = Math.max(layer[c], layer[x] + 1); if (--indeg[c] === 0) q.push(c); });
      }
      var L = [];
      ids.forEach(function (i) { (L[layer[i]] = L[layer[i]] || []).push(i); });
      L = L.filter(Boolean);
      var pos = {};
      function index() { L.forEach(function (row) { row.forEach(function (i, k) { pos[i] = k / Math.max(1, row.length - 1); }); }); }
      function bary(i, nb) { var a = nb[i]; if (!a.length) return pos[i]; return a.reduce(function (t, j) { return t + pos[j]; }, 0) / a.length; }
      index();
      for (var it = 0; it < 6; it++) {
        for (var a = 1; a < L.length; a++) { L[a].sort(function (u, v) { return bary(u, parents) - bary(v, parents); }); index(); }
        for (var b = L.length - 2; b >= 0; b--) { L[b].sort(function (u, v) { return bary(u, kids) - bary(v, kids); }); index(); }
      }
      var perRow = Math.max(2, Math.floor((width + GX) / (W + GX)));
      var maxCols = Math.min(perRow, Math.max.apply(null, L.map(function (r) { return r.length; })));
      var fullW = maxCols * (W + GX) - GX;
      var xy = {}, y = 0;
      L.forEach(function (row, li) {
        for (var start = 0; start < row.length; start += perRow) {
          var chunk = row.slice(start, start + perRow);
          var rowW = chunk.length * (W + GX) - GX, x0 = (fullW - rowW) / 2;
          chunk.forEach(function (i, k) { xy[i] = { x: x0 + k * (W + GX), y: y }; });
          y += H + (start + perRow < row.length ? ROWGAP : LAYERGAP);
        }
        if (li === L.length - 1) y -= LAYERGAP;
      });
      return { xy: xy, w: fullW, h: y + H };
    }

    var targets = [
      { id: "qcsd-subexponential", hostId: "#spotlight-dag-qcsd", wrapId: "#spotlight-dag-wrap-qcsd" },
      { id: "openai-math-116", hostId: "#spotlight-dag-0", wrapId: "#spotlight-dag-wrap-0" },
      { id: "openai-math-186-ds", hostId: "#spotlight-dag-1", wrapId: "#spotlight-dag-wrap-1" },
      { id: "openai-math-235", hostId: "#spotlight-dag-2", wrapId: "#spotlight-dag-wrap-2" }
    ];

    function renderOneDag(item) {
      var host = $(item.hostId);
      if (!host) return;
      var wrap = $(item.wrapId);
      var data = TA.traceData && TA.traceData[item.id];
      if (!data || !data.nodes || !data.nodes.length) return;

      var nodes = data.nodes;
      var byId = {};
      nodes.forEach(function (n) { byId[n.id] = n; });
      var usedBy = {};
      nodes.forEach(function (n) { (n.deps || []).forEach(function (c) { (usedBy[c] = usedBy[c] || []).push(n.id); }); });
      nodes.forEach(function (n) { n._deps = (n.deps || []).slice(); });
      if (byId.root) {
        nodes.forEach(function (n) { if (n.dropped && !usedBy[n.id]) byId.root._deps.push(n.id); });
      }

      var avail = Math.max(340, (wrap ? wrap.clientWidth : 460) - 28);
      var lay = layout(nodes, avail);
      var root = svg("svg", {
        width: lay.w + 16,
        height: lay.h + 16,
        viewBox: "-8 -8 " + (lay.w + 16) + " " + (lay.h + 16),
        role: "img",
        "aria-label": "Proof dependency graph for " + esc(data.meta ? data.meta.title : "")
      });

      var gE = svg("g", { class: "edges" }), gN = svg("g", { class: "nodes" });
      root.appendChild(gE);
      root.appendChild(gN);

      var edges = [];
      nodes.forEach(function (n) {
        (n._deps || n.deps || []).forEach(function (c) {
          var a = lay.xy[n.id], b = lay.xy[c];
          if (!a || !b) return;
          var x1 = a.x + W / 2, y1 = a.y + H, x2 = b.x + W / 2, y2 = b.y, my = (y1 + y2) / 2;
          var cls = "edge" + (n.dropped || (byId[c] && byId[c].dropped) ? " dropped" : "");
          var p = svg("path", { d: "M" + x1 + "," + y1 + " C" + x1 + "," + my + " " + x2 + "," + my + " " + x2 + "," + y2, class: cls });
          gE.appendChild(p);
          edges.push({ el: p, from: n.id, to: c });
        });
      });

      var maxChars = Math.floor((W - 32) / 6.2);
      nodes.forEach(function (n) {
        var at = lay.xy[n.id];
        if (!at) return;
        var isRoot = n.id === "root" || (!byId.root && n.id === nodes[0].id);
        var cls = "node" + (n.status === "proved" ? " proved" : "") +
                  (isRoot ? " root" : "") +
                  (n.dropped ? " dropped" : "") +
                  (!n.dropped && n.used === false ? " unused" : "");
        var g = svg("g", { class: cls, transform: "translate(" + at.x + "," + at.y + ")", tabindex: "0", role: "button" });
        g.appendChild(svg("rect", { width: W, height: H, rx: 8 }));
        var t = svg("text", { x: 10, y: H / 2 + 4 });
        t.textContent = clipLabel(pretty(n), maxChars);
        g.appendChild(t);

        if (n.status === "proved") {
          var tick = svg("text", { x: W - 14, y: H / 2 + 4, class: "tick" });
          tick.textContent = "✓";
          g.appendChild(tick);
        }
        if (n.risk || n.reviewed) {
          var bd = svg("g", { class: "badge", transform: "translate(" + (W - 2) + ",2)" });
          bd.appendChild(svg("circle", { r: 6 }));
          var bt = svg("text", { x: -3, y: 3 }); bt.textContent = "S"; bd.appendChild(bt);
          g.appendChild(bd);
        }
        var titleEl = svg("title", {});
        titleEl.textContent = (n.label || n.id) + (n.claim ? "\n" + n.claim : "");
        g.appendChild(titleEl);

        g.addEventListener("mouseenter", function () {
          g.classList.add("sel");
          edges.forEach(function (e) {
            if (e.from === n.id || e.to === n.id) e.el.classList.add("hl");
          });
        });
        g.addEventListener("mouseleave", function () {
          g.classList.remove("sel");
          edges.forEach(function (e) { e.el.classList.remove("hl"); });
        });

        gN.appendChild(g);
      });

      host.innerHTML = "";
      host.appendChild(root);

      if (wrap && lay.xy.root) {
        wrap.scrollLeft = Math.max(0, lay.xy.root.x + W / 2 - wrap.clientWidth / 2);
      }
      if (wrap && !wrap.__dragWired) {
        wrap.__dragWired = true;
        var isDown = false, startX, startY, sLeft, sTop;
        wrap.addEventListener("mousedown", function (e) {
          if (e.target.closest(".node")) return;
          isDown = true;
          startX = e.pageX - wrap.offsetLeft;
          startY = e.pageY - wrap.offsetTop;
          sLeft = wrap.scrollLeft;
          sTop = wrap.scrollTop;
        });
        wrap.addEventListener("mouseleave", function () { isDown = false; });
        wrap.addEventListener("mouseup", function () { isDown = false; });
        wrap.addEventListener("mousemove", function (e) {
          if (!isDown) return;
          e.preventDefault();
          var x = e.pageX - wrap.offsetLeft;
          var y = e.pageY - wrap.offsetTop;
          wrap.scrollLeft = sLeft - (x - startX) * 1.4;
          wrap.scrollTop = sTop - (y - startY) * 1.4;
        });
      }
    }

    targets.forEach(renderOneDag);
    mountInlineTraceDag = function (traceId, hostSel, wrapSel) {
      renderOneDag({ id: traceId, hostId: hostSel, wrapId: wrapSel });
    };
  }

  /* ---------- initial render (snapshot static EN before KaTeX runs!) ---------- */
  applyStaticI18n();
  renderBanner();
  renderFooter();
  wireVideos();
  renderSpotlightDags();
  wireSpotlightCarousel();
  wireLinkButtons();
  fillCounts();
  renderFormalizationStats();
  renderResults();
  renderHomePanels();
  wireSliders();
  renderExplorer();
  renderDemos();
  renderHomeNews();
  renderNewsPage();
  renderPeople();
  wireLightbox();
  wireCopy();

  /* ---------- reactive bilingual re-render on ta:langchange ---------- */
  window.addEventListener("ta:langchange", function () {
    applyStaticI18n();
    renderBanner();
    renderFooter();
    if (refreshSpotlightI18n) refreshSpotlightI18n();
    renderFormalizationStats();
    renderResults();
    renderHomePanels();
    renderExplorer();
    renderDemos();
    renderHomeNews();
    renderNewsPage();
    renderPeople();
  });
})();
