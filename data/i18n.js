/* =====================================================================
   Turing Agent Portal — Site-wide Bilingual Dictionary & Language Core
   Supports seamless runtime switching between English ("en") and
   Simplified Chinese ("zh") across all pages, tables, explorers & demos.
   ===================================================================== */
(function () {
  "use strict";
  var TA = window.TA = window.TA || {};
  var STORAGE_KEY = "turing_agent_lang";
  var LEGACY_REQ_KEY = "turing_agent_request_lang_v1";

  function detectInitialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "zh" || q === "en") {
        localStorage.setItem(STORAGE_KEY, q);
        localStorage.setItem(LEGACY_REQ_KEY, q);
        return q;
      }
    } catch (e) {}
    try {
      var saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_REQ_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (e) {}
    return "en";
  }

  var currentLang = detectInitialLang();
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.documentElement.setAttribute("data-lang", currentLang);

  TA.getLang = function () { return currentLang; };
  TA.isZh = function () { return currentLang === "zh"; };
  TA.L = function (obj, field) {
    if (!obj) return "";
    if (currentLang === "zh" && obj[field + "_zh"] != null && obj[field + "_zh"] !== "") {
      return obj[field + "_zh"];
    }
    return obj[field] != null ? obj[field] : "";
  };

  TA.setLang = function (next) {
    var norm = next === "zh" ? "zh" : "en";
    currentLang = norm;
    try {
      localStorage.setItem(STORAGE_KEY, norm);
      localStorage.setItem(LEGACY_REQ_KEY, norm);
    } catch (e) {}
    document.documentElement.lang = norm === "zh" ? "zh-CN" : "en";
    document.documentElement.setAttribute("data-lang", norm);
    window.dispatchEvent(new CustomEvent("ta:langchange", { detail: { lang: norm } }));
  };

  TA.i18n = {
    titles: {
      "index.html": {
        en: "Turing Agent — Agentic Formal Verification for Mathematical Research",
        zh: "Turing Agent — 面向数学研究的形式化验证智能体"
      },
      "harness.html": {
        en: "Harness — Turing Agent",
        zh: "系统架构 — Turing Agent"
      },
      "results.html": {
        en: "Results — Turing Agent",
        zh: "基准评测 — Turing Agent"
      },
      "formalizations.html": {
        en: "Formalizations — Turing Agent",
        zh: "形式化工作 — Turing Agent"
      },
      "demos.html": {
        en: "Demos — Turing Agent",
        zh: "证明演示 — Turing Agent"
      },
      "news.html": {
        en: "News — Turing Agent",
        zh: "动态 — Turing Agent"
      },
      "people.html": {
        en: "People — Turing Agent",
        zh: "团队 — Turing Agent"
      },
      "request.html": {
        en: "Request Verification — Turing Agent",
        zh: "申请形式化验证 — Turing Agent"
      }
    },

    ui: {
      en: {
        lastUpdated: " · Last updated ",
        layoutInspiredHtml: 'Layout inspired by <a href="https://shikun.io/projects/clarity" target="_blank" rel="noopener noreferrer">Clarity</a>',
        copiedToast: "Copied to clipboard",
        copyFailToast: "Copy failed — select the text manually",
        methodColPrefix: "Method · ",
        proofTraceCat: "Proof trace",
        dagNodesMetric: "DAG nodes",
        leanProbesMetric: "Lean probes",
        droppedPlansMetric: "Dropped plans",
        replayTraceLink: "Replay the trace →",
        readWriteupLink: "Read the write-up →",
        noTraces: "No traces yet.",

        statusVerified: "Verified",
        statusInProgress: "In progress",
        statusOpen: "Open",
        searchPlaceholder: "Search title, ID, area…",
        allSources: "All sources",
        allAreas: "All areas",
        anyStatus: "Any status",
        ofFormalizations: function (shown, total) { return shown + " of " + total + " formalizations"; },
        noFormalizationMatch: "No formalization matches this filter.",
        demoBadge: "▶ Demo",
        replayInDemosCta: "▶ Replay this proof in Demos",
        dagNodesCount: " DAG nodes · ",
        leanProbesCount: " Lean probes",
        droppedPlansCount: " dropped plans",
        problemDefKind: "Problem definition.",
        targetThmKind: "Target theorem.",
        existingDefaultTitle: "Existing formalization by OpenAI",
        howVerifiedTitle: "How Turing Agent verified it",
        verifiedDagBadge: "Verified Proof DAG",
        stepReplayBtn: "▶ Step-by-step Replay",
        qcsdDagCaptionHtml: "<b>Verified 40-node proof dependency graph</b> from root theorem <code>QCSD_main</code> down to ring-algebra, Boolean tensor-network, register-machine, and TM-compiler leaves.",

        allFilterPrefix: "All",
        nothingHere: "Nothing here yet.",
        noNewsYet: "No news yet.",
        progSummaryLabel: "Program, abstracts & photos",
        absSpeakerSingle: "Abstract & speaker",
        absSpeakerPlural: "Abstract & speakers",
        posterCaption: "Poster · click to enlarge",
        enlargedFigureAria: "Enlarged figure",

        pauseBtnPause: "❚❚ Pause",
        pauseBtnResume: "▶ Resume",
        pauseAriaPause: "Pause auto-slide",
        pauseAriaResume: "Resume auto-slide",
        spotTipPaused: "Auto-slide paused",
        spotTipHover: "Paused (hovering)",
        spotTipAuto: "Auto-advances · Hover to pause",

        /* Trace viewer (demos.html) */
        chooseRunAria: "Choose a run",
        nodesShort: " nodes · ",
        probesShort: " probes",
        loadingTrace: "Loading trace…",
        loadTraceError: "Could not load this trace.",
        readProblemWriteup: "Read the problem write-up →",
        kvDagNodes: "DAG nodes",
        kvProvedSuffix: " proved",
        kvPlansDropped: "Plans dropped",
        kvLeanProbes: "Lean probes",
        kvFailedAttempts: "Failed attempts",
        kvCompactions: "Context compactions",
        kvLessonsSaved: "Lessons saved",
        playReplayAria: "Play replay",
        pauseReplayAria: "Pause replay",
        replayPosAria: "Replay position",
        actProbes: "Lean probes",
        actFailed: "failed attempts",
        actProved: "node proved",
        actJump: "· click or drag to jump",
        legOpen: "open",
        legWorking: "being worked on",
        legProved: "proved",
        legUnused: "proved, not used by the final proof",
        legDropped: "planned, then dropped",
        legReview: "flagged for semantic review",
        legEdgeUse: "the upper node’s proof uses the lower node",
        legEdgeSel: "links of the selected node",
        legEdgeDrop: "link to a dropped plan step",
        legNoteHtml: "A node is <em>dropped</em> when the agent put it into a proof plan and a later plan no longer contained it. It was replaced by a different claim or a different route, and the final proof does not depend on it.",
        statusEvent: "event ",
        statusIntoRun: " into the run",
        statusIntoRunFmt: function (durHtml) { return durHtml + " into the run"; },
        statusNodesProved: " nodes proved",
        statusProbes: " probes",
        statusCompactions: " compactions",
        statusLessons: " lessons",
        inspMainThm: "Main theorem",
        inspDropped: "Planned, then dropped",
        inspUnused: "Proved · not in final proof",
        inspProved: "Proved",
        inspReview: "Semantic review",
        inspFullRoute: "Full route",
        inspWhenDropped: function (tin, tout) { return "Planned " + tin + " into the run · dropped at " + tout; },
        inspWhenRoot: "Fixed from the start",
        inspWhenAdded: function (tin) { return "Added " + tin + " into the run"; },
        inspWhenProved: function (tok) { return " · proved at " + tok; },
        inspClaim: "Claim",
        inspStatement: "Lean statement",
        inspProof: "Proof",
        inspLeanProof: "Lean proof",
        inspShowProof: function (lines) { return "Show Lean proof (" + lines + " lines)"; },
        inspRoute: "Route",
        inspLessons: "Lessons saved to the experience pool",
        inspDependsOn: "Depends on",
        inspUsedBy: "Used by"
      },

      zh: {
        lastUpdated: " · 更新于 ",
        layoutInspiredHtml: '页面版式参考 <a href="https://shikun.io/projects/clarity" target="_blank" rel="noopener noreferrer">Clarity</a>',
        copiedToast: "已复制",
        copyFailToast: "复制失败，请手动选中文本复制",
        methodColPrefix: "方法 · ",
        proofTraceCat: "证明轨迹",
        dagNodesMetric: "DAG 节点",
        leanProbesMetric: "Lean 调用",
        droppedPlansMetric: "弃用子目标",
        replayTraceLink: "查看轨迹回放 →",
        readWriteupLink: "查看详情 →",
        noTraces: "暂无轨迹记录。",

        statusVerified: "已验证",
        statusInProgress: "进行中",
        statusOpen: "待解决",
        searchPlaceholder: "搜索题目、编号、领域…",
        allSources: "全部来源",
        allAreas: "全部领域",
        anyStatus: "全部状态",
        ofFormalizations: function (shown, total) { return "显示 " + shown + " / " + total + " 项"; },
        noFormalizationMatch: "没有符合筛选条件的题目。",
        demoBadge: "▶ 回放",
        replayInDemosCta: "▶ 查看证明回放",
        dagNodesCount: " 个 DAG 节点 · ",
        leanProbesCount: " 次 Lean 调用",
        droppedPlansCount: " 个弃用子目标",
        problemDefKind: "问题定义。",
        targetThmKind: "目标定理。",
        existingDefaultTitle: "OpenAI 原有形式化基础",
        howVerifiedTitle: "Turing Agent 的证明过程",
        verifiedDagBadge: "证明依赖 DAG",
        stepReplayBtn: "▶ 分步回放",
        qcsdDagCaptionHtml: "<b>40 节点证明依赖图</b>：从主定理 <code>QCSD_main</code> 向下拆解到环代数、布尔张量网络、寄存器机与单带图灵机编译引理。",

        allFilterPrefix: "全部",
        nothingHere: "暂无内容。",
        noNewsYet: "暂无动态。",
        progSummaryLabel: "日程、报告摘要与现场照片",
        absSpeakerSingle: "报告摘要与讲者简介",
        absSpeakerPlural: "报告摘要与讲者简介",
        posterCaption: "海报 · 点击放大",
        enlargedFigureAria: "放大查看图片",

        pauseBtnPause: "❚❚ 暂停",
        pauseBtnResume: "▶ 继续",
        pauseAriaPause: "暂停自动切换",
        pauseAriaResume: "继续自动切换",
        spotTipPaused: "已暂停自动切换",
        spotTipHover: "悬停暂停中",
        spotTipAuto: "自动切换 · 悬停暂停",

        /* Trace viewer (demos.html) */
        chooseRunAria: "选择一条运行记录",
        nodesShort: " 节点 · ",
        probesShort: " 次调用",
        loadingTrace: "正在加载轨迹…",
        loadTraceError: "轨迹加载失败。",
        readProblemWriteup: "查看该题证明详情 →",
        kvDagNodes: "DAG 节点",
        kvProvedSuffix: " 已证",
        kvPlansDropped: "弃用子目标",
        kvLeanProbes: "Lean 调用",
        kvFailedAttempts: "失败尝试",
        kvCompactions: "上下文压缩",
        kvLessonsSaved: "保存的经验",
        playReplayAria: "播放回放",
        pauseReplayAria: "暂停回放",
        replayPosAria: "回放进度",
        actProbes: "Lean 调用",
        actFailed: "失败尝试",
        actProved: "节点证完",
        actJump: "· 点击或拖动进度条跳转",
        legOpen: "待证",
        legWorking: "证明中",
        legProved: "已证完",
        legUnused: "已证（最终证明未引用）",
        legDropped: "曾列入计划、后弃用",
        legReview: "经语义核查",
        legEdgeUse: "上方节点的证明用到了下方节点",
        legEdgeSel: "当前选中节点的依赖连线",
        legEdgeDrop: "连向已弃用步骤",
        legNoteHtml: "如果智能体在早期证明计划里列出了某个子目标，但后续改用其他引理或路线而不再保留它，该节点就记作<em>已弃用（dropped）</em>，最终证明不依赖它。",
        statusEvent: "事件 ",
        statusIntoRun: "",
        statusIntoRunFmt: function (durHtml) { return "已运行 " + durHtml; },
        statusNodesProved: " 节点已证",
        statusProbes: " 次调用",
        statusCompactions: " 次压缩",
        statusLessons: " 条经验",
        inspMainThm: "主定理",
        inspDropped: "后弃用",
        inspUnused: "已证 · 最终未引用",
        inspProved: "已证",
        inspReview: "语义核查",
        inspFullRoute: "完整路线",
        inspWhenDropped: function (tin, tout) { return "运行至 " + tin + " 时列入计划 · " + tout + " 时弃用"; },
        inspWhenRoot: "初始锁定的主定理",
        inspWhenAdded: function (tin) { return "运行至 " + tin + " 时加入"; },
        inspWhenProved: function (tok) { return " · " + tok + " 时证完"; },
        inspClaim: "子命题说明",
        inspStatement: "Lean 陈述",
        inspProof: "证明代码",
        inspLeanProof: "Lean 证明",
        inspShowProof: function (lines) { return "展开 Lean 证明（" + lines + " 行）"; },
        inspRoute: "路线备注",
        inspLessons: "记入经验池的记录",
        inspDependsOn: "依赖节点",
        inspUsedBy: "被以下节点引用"
      }
    },

    /* Value maps for filter pills on formalizations.html */
    filterLabelsZh: {
      "Research paper": "研究论文",
      "OpenAI Math": "OpenAI Math",
      "Coding & complexity": "编码与复杂性",
      "Algebraic complexity": "代数复杂性",
      "Probabilistic combinatorics": "概率组合",
      "Random constraint satisfaction": "随机约束满足"
    },

    /* Trace metadata translations (keeps auto-generated data/traces/index.js pristine) */
    traces: {
      "qcsd-subexponential": {
        title_zh: "一般二元准循环伴随式译码（QCSD）的条件亚指数算法",
        short_zh: "QCSD · 条件亚指数算法",
        kind_zh: "完整流程 · 定理形式化 + 证明形式化",
        summary_zh: "在精确布尔张量网络缩并假设 QCSD_TC10 下，将二元双块准循环伴随式译码（F₂[X]/(Xⁿ − 1) 上精确总重、分块权重与权重上界三种情形）的确定性 2^O(n / √log n) 时间、多项式空间算法完整形式化。主定理 QCSD_main 经形式化、语义核查并锁定后，自顶向下拆解并证完 39 条辅助定理（共约 5.99 万行 Lean 4，0 sorry），包含特征 2 商环上的双层基-3 DFT、无进位卷积与行波进位权重张量网络、寄存器机到单带图灵机的编译器以及 2n 比特前缀固定见证恢复。"
      },
      "openai-math-186-ds": {
        title_zh: "超图性质的一致影响力上界",
        short_zh: "OpenAI 186-01 · 超图一致影响力界",
        kind_zh: "证明形式化 · 基于 OpenAI Lean 代码续证",
        summary_zh: "在原有超图定义和图情形傅里叶工具的基础上，Turing Agent 分多条并行分支拆解并证完 41 条辅助引理，包括有偏傅里叶方差分解、高阶尾界、随机子块支撑集采样、超压缩限制质量平均，以及块支撑顶点置换轨道下界。"
      },
      "openai-math-235": {
        title_zh: "随机 3-SAT 命中时间的线性方差",
        short_zh: "OpenAI 235-02 · 随机 3-SAT 线性方差",
        kind_zh: "证明形式化 · 给定形式化命题",
        summary_zh: "在给定的随机 3-SAT 模型上，Turing Agent 构造并验证了 108 条辅助引理来处理势函数漂移、变量碰撞分情况估计和坐标删除延迟的二阶矩，先证出截断命中时间的线性方差界，再还原到原始命中时间。"
      },
      "openai-math-116": {
        title_zh: "统一有理矩阵命中点与复杂度上界",
        short_zh: "OpenAI 116-01 · 统一矩阵命中点",
        kind_zh: "证明形式化 · 基于 OpenAI Lean 代码续证",
        summary_zh: "智能体起初拆出了 8 个子目标；检查上游代码库时发现已有的 universal_hitting 定理已经包含所需的幂级数和消失阶论证，随即弃用这 8 个子目标，直接在根节点完成公式表示转换与依值矩阵下标类型对齐。"
      },
      pipelineLabelsZh: {
        "Statement formalized & locked": "命题形式化并锁定",
        "Given statement": "给定形式化命题",
        "DAG proof": "DAG 证明",
        "Root kernel check": "根节点内核检验",
        "Fidelity review": "语义核查",
        "Exact export": "导出编译",
        "Independent replay": "独立内核重验"
      }
    },

    /* Static page DOM translations keyed by data-site-i18n / data-site-i18n-html */
    zh: {
      /* ===== index.html ===== */
      "home.subtitle": "面向数学研究的形式化验证智能体",
      "home.vision.title": "我们的愿景",
      "home.vision.fast.h": "快速",
      "home.vision.fast.p": "用 AI 的速度完成形式化验证。",
      "home.vision.faithful.h": "忠实",
      "home.vision.faithful.p": "严格按原命题陈述完成证明。",
      "home.vision.tcs.h": "面向 TCS",
      "home.vision.tcs.p": "面向理论计算机科学的形式化基础。",
      "home.hero.paper": "论文",

      "home.spot.pillLabel": "研究进展",
      "home.spot.pillTag": "2026 年 10 月",
      "home.spot.titleHtml": "OpenAI 未完成的 Lean 证明，<span class=\"title-gradient\">由 Turing Agent 补全</span>",
      "home.spot.exploreAll": "查看全部 3 道题",
      "home.spot.ledeHtml": "2026 年 10 月，OpenAI 公开了前沿模型生成的 <span class=\"text-hl\">722 篇数学研究手稿</span>；其中 121 道理论计算机科学题目里，有 <span class=\"text-hl-warn\">22 道尚未完成形式化证明</span>。下面展示 Turing Agent 已经补全并通过 <span class=\"text-hl-success\">Lean 内核检验的 <strong class=\"proof-count\">3</strong> 道题目</span>。",

      "home.tag.alg": "代数复杂性",
      "home.tag.prob": "概率组合",
      "home.tag.csp": "随机约束满足",
      "home.tag.cspShort": "随机 CSP",
      "home.tag.verified": "已验证",
      "home.tag.verifiedLean": "Lean 已验证",

      "home.spot.tab0": "统一矩阵命中点",
      "home.spot.tab1": "超图性质一致影响力界",
      "home.spot.tab2": "随机 3-SAT 命中时间线性方差",
      "home.spot.thmKind": "已形式化并验证的目标定理",

      "home.spot.s0.title": "任意正特征域上的统一矩阵命中点",
      "home.spot.s0.summary": "为任意正特征域上的非交换多项式恒等式测试构造统一的确定性矩阵命中集。",
      "home.spot.s0.thmHtml": String.raw`对任意正整数 $n,s$，存在显式构造的有理矩阵组 $(T_1,\ldots,T_n)\in\operatorname{Mat}_d(\mathbb Q)^n$（当 $n=s=1$ 时 $d=1$，否则 $d=2ns^2$），使得对任意特征为零的域 $F$ 及 $F$ 上任意由规模不超过 $s$ 的无除法非交换算术公式计算的非零多项式 $f$，均有 \[ f(T_1,\ldots,T_n)\neq 0. \]`,
      "home.spot.s0.statNodes": "9 个节点",
      "home.spot.s0.dagInfo": "OpenAI #116-01 · 9 个节点",

      "home.spot.s1.title": "超图性质的一致影响力上界",
      "home.spot.s1.summary": "解决 Friedgut–Kalai 超图阈值宽度猜想，将图性质阈值理论推广到一般一致超图，建立顶点置换对称性与布尔总影响力的定量关系。",
      "home.spot.s1.thmHtml": String.raw`对任意整数 $r\geq 3$，存在仅依赖于 $r$ 的常数 $C_r>0$，使得对所有 $n\geq r$、$p\in(0,1)$ 及满足顶点置换不变性的布尔 $r$-一致超图性质 $f$，均有 \[ \operatorname{Var}_p(f) \leq \frac{C_r}{(\log n)^{r/(r-1)}}\, I_p(f). \] 无需单调性假设，且 $I_p(f)$ 前不带因子 $p(1-p)$。`,
      "home.spot.s1.statNodes": "42 已证",
      "home.spot.s1.dagInfo": "OpenAI #186-01 · 42 个已证节点",

      "home.spot.s2.title": "随机 3-SAT 命中时间的线性方差",
      "home.spot.s2.summary": "证明随机 3-SAT 首个不可满足命中时间的方差具有线性上界，刻画可满足性相变阈值附近的波动。",
      "home.spot.s2.thmHtml": String.raw`存在与 $n$ 无关的常数 $C>0$，使得对所有 $n\geq 3$ 均有 $\operatorname{Var}(H_n)\leq Cn$。结合 Wilson 分离定理即得 $\operatorname{Var}(H_n)=\Theta(n)$。`,
      "home.spot.s2.statNodes": "108 已验证",
      "home.spot.s2.dagInfo": "OpenAI #235-02 · 108 个已验证节点",

      "home.spot.stat.dag": "证明 DAG",
      "home.spot.stat.probes": "Lean 调用",
      "home.spot.stat.events": "工具调用",
      "home.spot.stat.kernel": "内核检验",
      "home.spot.stat.passed": "通过",
      "home.spot.readWriteup": "查看证明解析与 Lean 代码 →",
      "home.spot.dagBadge": "证明 DAG",
      "home.spot.replayBtn": "▶ 查看回放",
      "home.spot.leg.proved": "已证",
      "home.spot.leg.dropped": "已弃用",
      "home.spot.leg.review": "语义核查",
      "home.spot.leg.dep": "依赖边",
      "home.spot.dragHint": "拖动或滚轮缩放浏览",
      "home.spot.prev": "‹ 上一题",
      "home.spot.next": "下一题 ›",
      "home.spot.openExplorer": "查看全部 OpenAI 题目 →",

      "home.arch.eyebrow": "架构",
      "home.arch.title": "系统如何工作",
      "home.arch.more": "查看完整架构说明 →",
      "home.arch.s1.h": "先锁定准确的定理陈述",
      "home.arch.s1.p": "定理形式化智能体基于 Mathlib 和 CSLib 写出 Lean 陈述，再对照原文逐项核对定义域、量词和假设条件；检查通过后即将命题锁定。",
      "home.arch.s2.h": "并行展开证明 DAG",
      "home.arch.s2.p": "只有当 Lean 确认子命题能推出父目标时，拆解才会被采纳。多个证明智能体并行处理互不依赖的分支，并在经验池中记录有效的引理和失败原因。",
      "home.arch.s3.h": "独立内核检验与复核",
      "home.arch.s3.p": "独立的 Lean 内核在公理审计下从头复查完整证明，审查智能体再核对证明过程是否符合原论文的论证路线。",

      "home.news.eyebrow": "进展",
      "home.news.title": "最新动态",
      "home.news.more": "全部动态 →",
      "home.cite.eyebrow": "引用",
      "home.cite.title": "引用格式",
      "home.cite.intro": "如果在研究中使用了 Turing Agent 或本页结果，请引用：",
      "home.cite.copy": "复制",

      /* ===== harness.html ===== */
      "harness.eyebrow": "系统设计",
      "harness.h1": "Turing Agent 的工作方式",
      "harness.lede": "验证论文里的数学结果，并不只是对着现成的形式化命题搜证明。实际论文往往包含专门的定义、记号约定和大量中间结论，必须先把它们准确写成 Lean 陈述，证明搜索才谈得上开始。Turing Agent 覆盖的就是从命题形式化到完整证明检验的全过程。",
      "harness.req.h2": "三项基本要求",
      "harness.req.sub": "任何形式化数学工作都要同时满足三件事。现有的大多数自动定理证明器只处理最后一件，前提还是有人先把形式化命题写好了。",
      "harness.req.c1.tag": "忠实性",
      "harness.req.c1.h3": "忠实于原命题",
      "harness.req.c1.p": "Lean 陈述必须保留原命题的定义域、量词、假设与结论。一段能编译通过的代码，表达的完全可能是另一回事。",
      "harness.req.c2.tag": "有效性",
      "harness.req.c2.h3": "通过 Lean 检查",
      "harness.req.c2.p": "通过多轮交互调试解决语法、类型和繁饰（elaboration）报错，让 Lean 生成合法的证明项。",
      "harness.req.c3.tag": "完备性",
      "harness.req.c3.h3": "不留证明缺口",
      "harness.req.c3.pHtml": "长篇证明往往包含大量层层依赖的辅助引理，每一处证明义务都必须真正证完，不能留下任何 <code>sorry</code>。",
      "harness.arch.eyebrow": "设计",
      "harness.arch.h2": "双尺度架构",
      "harness.arch.subHtml": "Turing Agent 将<strong>定理形式化</strong>与<strong>证明形式化</strong>分开处理。主定理在开始构建证明之前先完成形式化与语义核查，此后固定不变；证明过程中拆出的中间引理，则按需接受同样的核查。所有智能体均基于 Mathlib 与领域库 CSLib 工作。",
      "harness.arch.figcapHtml": "<b>工作流程。</b>TF 智能体负责给出经核查的 Lean 陈述与定义；PF 智能体负责构造证明，并在需要时请求语义核查。运行时统一调度递归 DAG 拆解、并行证明与按需核查；无论尝试成功还是失败，有价值的经验都会被提取出来供后续复用，各分支证完后再汇总做最终独立检验。",
      "harness.comp.01.h3": "定理形式化（TF）智能体",
      "harness.comp.01.p": "在 Mathlib 和 CSLib 中检索合适定义，现有库未覆盖时补充新定义并写出 Lean 陈述。代码通过 Lean 编译后，智能体会把原文与形式化陈述、繁饰后的类型以及新定义的完整展开式逐一对照，检查定义域、假设、量词依赖和结论是否一致，反复修改直到编译和语义核查都通过。",
      "harness.comp.02.h3": "证明的有向无环图（DAG）拆解",
      "harness.comp.02.p": "参照非形式化证明，证明形式化（PF）智能体把当前目标拆成若干中间子命题，并用有向无环图记录依赖关系。只有当 Lean 验证“把这些子命题当作假设确实能推出父目标”之后，这次拆解才会被采纳。这一步递归向下进行；能直接证出的目标不再继续拆分。",
      "harness.comp.03.h3": "并行证明构建",
      "harness.comp.03.p": "互不依赖的子目标会同时交给多个 PF 智能体并行处理。每个智能体根据 Lean 的报错反馈修改证明或继续向下拆解；子分支全部通过验证后闭合父节点证明，逐层向上直到证完主定理。",
      "harness.comp.04.h3": "按需语义核查",
      "harness.comp.04.p": "拆解时的蕴含检查只能保证“子命题能推出父目标”，不能保证子命题本身符合原论文的意思。如果每个中间节点都做一遍核查，开销太大；因此只有在新概念含义拿不准、假设或量词边界不清楚，或者改写命题可能改变适用范围时，PF 智能体才会请求 TF 核查。",
      "harness.comp.05.h3": "经验提取与复用",
      "harness.comp.05.p": "长对话在压缩上下文时很容易丢掉前面踩过的坑。PF 智能体会把有据可查的经验记录下来（例如好用的库引理、容易漏掉的边条件、报错原因与修法），按子目标归并整理，并在每次上下文压缩后重新取回相关记录。",
      "harness.comp.06.h3": "最终独立检验",
      "harness.comp.06.p": "独立的 Lean 内核对着锁定的目标陈述从头检验拼好的完整证明，并检查所依赖的公理。随后审查智能体再把形式化证明与原始非形式化论证对照一遍：正常的步骤合并或顺序调整可以通过，但如果漏掉了关键步骤、多加了无依据的假设，或者换掉了原证明的核心论证，就会被标出来。",
      "harness.obs.eyebrow": "观察",
      "harness.obs.h2": "形式化过程也会反过来改变数学构造",
      "harness.obs.sub": "在实际形式化论文证明时，除了检验对错，我们还看到了两类有意思的现象。",
      "harness.obs.c1.tag": "便于形式化的构造",
      "harness.obs.c1.h3": "利用数学上的自由度",
      "harness.obs.c1.p": "存在性命题往往允许许多不同的合法构造，但不同写法的形式化难度可能相差很大。智能体会倾向于挑那种能把繁琐分情况比较化归为统一算术关系的构造，用更适合机器推理的等价证法走通证明。",
      "harness.obs.c2.tag": "可复用的副产物",
      "harness.obs.c2.h3": "主定理之外的已验证引理",
      "harness.obs.c2.p": "探索过程中，Turing Agent 常会证出一些最终没用进主依赖树的辅助引理。这些结果不会白费，都作为经过机器检验的现成结论保留下来，可供后续直接调用。",

      /* ===== results.html ===== */
      "results.eyebrow": "结果",
      "results.h1": "基准评测",
      "results.ledeHtml": "在定理形式化基准（<strong>Formal TCS Bench</strong>）与证明形式化基准（<strong>RLMEval</strong>）上评测 Turing Agent 的 pass@1 表现，并与大模型直接生成及通用编程智能体做对比。",
      "results.exploreBtn": "查看已完成的形式化工作 →",
      "results.bench.eyebrow": "评测",
      "results.bench.h2": "基准测试结果",
      "results.bench.subHtml": "<strong>定理形式化</strong>在 <strong>Formal TCS Bench</strong> 的 143 道近期理论计算机论文命题上测试，提交结果必须同时通过 Lean 编译<em>和</em>独立语义核查才算成功。<strong>证明形式化</strong>使用 <strong>RLMEval</strong> 中来自 PFR 和 TestingLowerBounds（TLB）项目的 248 条定理，要求给出不含 <code>sorry</code> 的完整 Lean 证明。每个基座模型分别在直接生成、Codex CLI、Claude Code 和 Turing Agent 四种设置下运行，所有数字均为单次提交的 pass@1。",
      "results.noteHtml": "<b>Pass@1（%）。</b>下划线标出该列最高值。PFR 为加性组合与熵方法（多项式 Freiman–Ruzsa 猜想）；TLB 为假设检验的信息论下界。",
      "results.figcapHtml": "<b>Pass@1 结果对比</b>：两个基座模型在 Formal TCS Bench（编译率与忠实成功率）及 RLMEval（PFR、TLB 与总计）上的表现。",
      "results.p1Html": "以 GLM-5.3 和 DeepSeek-V4-Pro 为基座模型时，Turing Agent 在 Formal TCS Bench 上分别取得了 <strong>57.34%</strong> 和 <strong>61.54%</strong> 的成功率，比最强基线 Claude Code 分别高出 16.78 和 32.17 个百分点，编译率分别为 97.20% 和 99.30%。能编译通过和真正写对命题之间差距很大，这也是为什么要把语义核查单独拿出来评测。",
      "results.p2Html": "在 RLMEval 上，Turing Agent 配合两个模型的总成功率均超过 82%：使用 GLM-5.3 时为 82.66%（所有方法中最高，比 Claude Code 高 2.42 个百分点）；使用 DeepSeek-V4-Pro 时同样为 82.66%，比 Codex CLI 高 8.06 个百分点，与 Claude Code 相差不到 4.03 个百分点。",

      /* ===== formalizations.html ===== */
      "form.eyebrow": "长期维护仓库",
      "form.h1": "已完成的形式化工作",
      "form.ledeHtml": "持续收录由 Turing Agent 在 Lean 4 中完整验证的研究定理、算法归约与开放形式化问题。所有条目均不含 <code>sorry</code>，且仅依赖标准公理通过独立 Lean 内核检验。",
      "form.archiveBtn": "GitHub 仓库 ↗",
      "form.replayBtn": "▶ 查看证明回放",
      "form.exp.eyebrow": "目录与解析",
      "form.exp.h2": "定理目录",
      "form.exp.subHtml": "点击下方任意题目，可查看数学陈述、形式化建模方案、分步证明过程、证明依赖 DAG，以及 <a href=\"https://github.com/wangqy031216-cloud/turing-agent-formalizations\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub 仓库</a> 中的独立 Lean 4 工程。",

      /* ===== demos.html ===== */
      "demos.eyebrow": "演示",
      "demos.h1": "观看证明的构建过程",
      "demos.lede": "Turing Agent 的每次运行都会记录完整轨迹。选定一条运行记录后点击播放：节点会随智能体的规划陆续出现，通过 Lean 检验后变为绿色，路线弃用时则退场。点击任意节点即可查看它的子命题描述、Lean 陈述与证明代码，以及运行中记入经验池的记录。",
      "demos.moreH2": "更多演示",
      "demos.noscript": "查看证明轨迹回放需要启用 JavaScript。",

      /* ===== news.html ===== */
      "news.eyebrow": "动态",
      "news.h1": "动态与活动",
      "news.upcomingH2": "即将举行",
      "news.latestH2": "近期动态",

      /* ===== people.html ===== */
      "people.h1": "研究团队",
      "people.affilH2": "署名单位"
    }
  };
})();
