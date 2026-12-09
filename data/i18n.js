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
        zh: "Turing Agent — 面向数学研究的智能体形式化验证系统"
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
        zh: "形式化成果库 — Turing Agent"
      },
      "demos.html": {
        en: "Demos — Turing Agent",
        zh: "交互式证明演示 — Turing Agent"
      },
      "news.html": {
        en: "News — Turing Agent",
        zh: "新闻与动态 — Turing Agent"
      },
      "people.html": {
        en: "People — Turing Agent",
        zh: "研究团队 — Turing Agent"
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
        lastUpdated: " · 最后更新于 ",
        layoutInspiredHtml: '页面布局致敬 <a href="https://shikun.io/projects/clarity" target="_blank" rel="noopener noreferrer">Clarity</a>',
        copiedToast: "已复制到剪贴板",
        copyFailToast: "复制失败，请手动选中文本复制",
        methodColPrefix: "方法 · ",
        proofTraceCat: "证明轨迹",
        dagNodesMetric: "DAG 节点",
        leanProbesMetric: "Lean 探测",
        droppedPlansMetric: "放弃方案",
        replayTraceLink: "回放证明轨迹 →",
        readWriteupLink: "阅读技术解析 →",
        noTraces: "暂无轨迹记录。",

        statusVerified: "已验证",
        statusInProgress: "进行中",
        statusOpen: "待解决",
        searchPlaceholder: "搜索定理标题、编号、领域…",
        allSources: "全部来源",
        allAreas: "全部领域",
        anyStatus: "全部状态",
        ofFormalizations: function (shown, total) { return "当前显示 " + shown + " / " + total + " 项形式化成果"; },
        noFormalizationMatch: "没有匹配当前筛选条件的形式化条目。",
        demoBadge: "▶ 演示",
        replayInDemosCta: "▶ 在演示页回放构建过程",
        dagNodesCount: " 个 DAG 节点 · ",
        leanProbesCount: " 次 Lean 探测",
        droppedPlansCount: " 个已放弃规划",
        problemDefKind: "问题定义。",
        targetThmKind: "目标定理。",
        existingDefaultTitle: "OpenAI 既有形式化基础",
        howVerifiedTitle: "Turing Agent 的验证与攻关过程",
        verifiedDagBadge: "已验证证明依赖 DAG",
        stepReplayBtn: "▶ 分步交互回放",
        qcsdDagCaptionHtml: "<b>已通过验证的 40 节点证明依赖图</b>：从根定理 <code>QCSD_main</code> 向下贯通至环代数、布尔张量网络、寄存器机与单带图灵机编译器底层叶节点。",

        allFilterPrefix: "全部",
        nothingHere: "暂无内容。",
        noNewsYet: "暂无动态。",
        progSummaryLabel: "日程、报告摘要与现场照片",
        absSpeakerSingle: "报告摘要与讲者简介",
        absSpeakerPlural: "报告摘要与讲者简介",
        posterCaption: "研讨会海报 · 点击放大查看",
        enlargedFigureAria: "放大预览图",

        pauseBtnPause: "❚❚ 暂停",
        pauseBtnResume: "▶ 继续轮播",
        pauseAriaPause: "暂停自动轮播",
        pauseAriaResume: "继续自动轮播",
        spotTipPaused: "自动轮播已暂停",
        spotTipHover: "已暂停（鼠标悬停中）",
        spotTipAuto: "自动轮播 · 鼠标悬停可暂停",

        /* Trace viewer (demos.html) */
        chooseRunAria: "选择一条运行轨迹",
        nodesShort: " 个节点 · ",
        probesShort: " 次探测",
        loadingTrace: "正在加载证明轨迹…",
        loadTraceError: "无法加载该证明轨迹。",
        readProblemWriteup: "阅读该题完整数学与形式化解析 →",
        kvDagNodes: "DAG 节点",
        kvProvedSuffix: " 已证",
        kvPlansDropped: "放弃的子规划",
        kvLeanProbes: "Lean 编译探测",
        kvFailedAttempts: "失败尝试",
        kvCompactions: "上下文压缩",
        kvLessonsSaved: "沉淀经验条数",
        playReplayAria: "播放回放",
        pauseReplayAria: "暂停回放",
        replayPosAria: "回放进度条",
        actProbes: "Lean 探测",
        actFailed: "失败尝试",
        actProved: "节点证毕",
        actJump: "· 点击或拖动进度条跳转",
        legOpen: "待证",
        legWorking: "正在攻关",
        legProved: "已通过验证",
        legUnused: "已证（未进入最终证明树）",
        legDropped: "曾规划但后续放弃",
        legReview: "触发选择性语义审查",
        legEdgeUse: "上方节点的证明依赖下方节点",
        legEdgeSel: "当前选中节点的关联依赖边",
        legEdgeDrop: "指向已放弃规划步骤的虚线连接",
        legNoteHtml: "当智能体曾在某版证明规划中提出某节点、但在后续修订路线时不再保留它，该节点即标记为<em>已放弃（dropped）</em>——它已被其他等价引理或更优证明路线替代，最终完整证明不依赖该节点。",
        statusEvent: "事件 ",
        statusIntoRun: " 运行时刻",
        statusNodesProved: " 个节点已证",
        statusProbes: " 次探测",
        statusCompactions: " 次压缩",
        statusLessons: " 条经验",
        inspMainThm: "主定理",
        inspDropped: "曾规划后放弃",
        inspUnused: "已证 · 未进入最终证明",
        inspProved: "已证毕",
        inspReview: "经语义审查",
        inspFullRoute: "完整链路",
        inspWhenDropped: function (tin, tout) { return "运行 " + tin + " 时规划 · 于 " + tout + " 放弃"; },
        inspWhenRoot: "自始锁定的根目标",
        inspWhenAdded: function (tin) { return "运行 " + tin + " 时加入"; },
        inspWhenProved: function (tok) { return " · 于 " + tok + " 证毕"; },
        inspClaim: "非形式化子命题（Claim）",
        inspStatement: "Lean 形式化陈述",
        inspProof: "形式化证明代码",
        inspLeanProof: "Lean 证明代码",
        inspShowProof: function (lines) { return "展开 Lean 证明代码（共 " + lines + " 行）"; },
        inspRoute: "路线说明",
        inspLessons: "沉淀至经验池的记录",
        inspDependsOn: "直接依赖的子节点",
        inspUsedBy: "引用本节点的父节点"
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
        title_zh: "一般二元准循环伴随式译码（QCSD）的条件性亚指数算法",
        short_zh: "QCSD · 张量缩并条件亚指数算法",
        kind_zh: "全流程 · 定理形式化 + 证明形式化",
        summary_zh: "在精确布尔张量网络缩并假设 QCSD_TC10 下，端到端完成二元双块准循环伴随式译码（F₂[X]/(Xⁿ − 1) 上精确总重、分块权重与权重上界三种变体）确定性亚指数时间 2^O(n / √log n)、多项式空间算法的完整形式化：主命题 QCSD_main 经形式化、语义审查并锁定后，自顶向下递归拆解并自底向上证毕全部 39 条核心辅助定理（约 5.99 万行 Lean 4，0 sorry），涵盖特征 2 环上双层基-3 DFT、线性规模无进位卷积与行波进位权重张量网络、寄存器机到单带图灵机的一致编译器以及 2n 比特前缀固定见证恢复。"
      },
      "openai-math-186-ds": {
        title_zh: "超图性质的一致影响力上界",
        short_zh: "OpenAI 186-01 · 超图一致影响力界",
        kind_zh: "证明形式化 · 接续 OpenAI Lean 基础库",
        summary_zh: "基于给定的超图模型与图情形傅里叶分析工具，Turing Agent 沿多条并行分支递归拆解并完成全部 41 条辅助引理证明，涵盖有偏傅里叶方差分解、高阶 Markov 尾界、随机子块支撑集捕获、超压缩限制质量平均以及块支撑顶点置换轨道对称性下界。"
      },
      "openai-math-235": {
        title_zh: "随机 3-SAT 命中时间的线性方差上界",
        short_zh: "OpenAI 235-02 · 随机 3-SAT 线性方差",
        kind_zh: "证明形式化 · 给定形式化命题",
        summary_zh: "在给定的随机 3-SAT 形式化模型之上，Turing Agent 构建并验证了 108 条辅助引理以刻画势函数漂移、变量碰撞分情况估计与坐标删除延迟二阶矩，先证出截断过程的线性方差界，再将其无损还原至原始不可满足命中时间。"
      },
      "openai-math-116": {
        title_zh: "统一有理矩阵命中点与算法复杂度保证",
        short_zh: "OpenAI 116-01 · 统一矩阵命中点",
        kind_zh: "证明形式化 · 接续 OpenAI Lean 基础库",
        summary_zh: "智能体最初规划了 8 个子目标，随后在探查库结构时发现上游已有的 universal_hitting 定理已封装核心幂级数与消失阶论证，果断放弃冗余子规划，在根节点直接完成非交换公式表示桥接与依值矩阵索引类型对齐。"
      },
      pipelineLabelsZh: {
        "Statement formalized & locked": "定理已形式化并锁定",
        "Given statement": "给定形式化命题",
        "DAG proof": "DAG 并行证明",
        "Root kernel check": "根节点内核检验",
        "Fidelity review": "语义忠实性审查",
        "Exact export": "精确导出编译",
        "Independent replay": "独立内核重放"
      }
    },

    /* Static page DOM translations keyed by data-i18n / data-i18n-html */
    zh: {
      /* ===== index.html ===== */
      "home.subtitle": "面向数学研究的智能体形式化验证系统",
      "home.vision.title": "核心愿景",
      "home.vision.fast.h": "快速",
      "home.vision.fast.p": "以 AI 速度推进形式化验证。",
      "home.vision.faithful.h": "忠实",
      "home.vision.faithful.p": "严格忠实于原始数学命题。",
      "home.vision.tcs.h": "面向 TCS",
      "home.vision.tcs.p": "构筑理论计算机科学形式化基石。",
      "home.hero.paper": "论文 PDF",

      "home.spot.pillLabel": "前沿研究突破",
      "home.spot.pillTag": "2026 年 10 月",
      "home.spot.titleHtml": "OpenAI 未完成的 Lean 形式化证明，<span class=\"title-gradient\">由 Turing Agent 补全验证</span>",
      "home.spot.exploreAll": "浏览全部 3 道题目",
      "home.spot.ledeHtml": "2026 年 10 月，OpenAI 发布了由前沿模型撰写的 <span class=\"text-hl\">722 篇数学研究手稿</span>。在 121 个理论计算机科学问题中，仍有 <span class=\"text-hl-warn\">22 项形式化证明尚未完成</span>。这里重点展示其中已由 Turing Agent 完成 <span class=\"text-hl-success\"><strong class=\"proof-count\">3</strong> 项独立 Lean 内核验证证明</span>的代表性问题。",

      "home.tag.alg": "代数复杂性",
      "home.tag.prob": "概率组合",
      "home.tag.csp": "随机约束满足",
      "home.tag.cspShort": "随机 CSP",
      "home.tag.verified": "已验证",
      "home.tag.verifiedLean": "Lean 内核已验证",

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
      "home.spot.s1.summary": "解决 Friedgut–Kalai 超图阈值宽度猜想，将图性质阈值理论推广至一般一致超图，建立顶点置换对称性与布尔影响力的定量关系。",
      "home.spot.s1.thmHtml": String.raw`对任意整数 $r\geq 3$，存在仅依赖于 $r$ 的常数 $C_r>0$，使得对所有 $n\geq r$、$p\in(0,1)$ 及满足顶点置换不变性的布尔 $r$-一致超图性质 $f$，均有 \[ \operatorname{Var}_p(f) \leq \frac{C_r}{(\log n)^{r/(r-1)}}\, I_p(f). \] 无需单调性假设，且 $I_p(f)$ 前不带因子 $p(1-p)$。`,
      "home.spot.s1.statNodes": "42 已证",
      "home.spot.s1.dagInfo": "OpenAI #186-01 · 42 个已证节点",

      "home.spot.s2.title": "随机 3-SAT 命中时间的线性方差界",
      "home.spot.s2.summary": "建立随机 3-SAT 首个不可满足命中时间的线性方差上界，精确刻画可满足性阈值附近的涨落幅度。",
      "home.spot.s2.thmHtml": String.raw`存在与 $n$ 无关的常数 $C>0$，使得对所有 $n\geq 3$ 均有 $\operatorname{Var}(H_n)\leq Cn$。结合 Wilson 分离定理即得精确阶 $\operatorname{Var}(H_n)=\Theta(n)$。`,
      "home.spot.s2.statNodes": "108 已验证",
      "home.spot.s2.dagInfo": "OpenAI #235-02 · 108 个已验证节点",

      "home.spot.stat.dag": "证明 DAG",
      "home.spot.stat.probes": "Lean 探测",
      "home.spot.stat.events": "工具事件",
      "home.spot.stat.kernel": "内核检验",
      "home.spot.stat.passed": "通过",
      "home.spot.readWriteup": "阅读完整解析与 Lean 代码 →",
      "home.spot.dagBadge": "证明 DAG 轨迹",
      "home.spot.replayBtn": "▶ 在演示页回放",
      "home.spot.leg.proved": "已证",
      "home.spot.leg.dropped": "已放弃",
      "home.spot.leg.review": "语义审查",
      "home.spot.leg.dep": "依赖边",
      "home.spot.dragHint": "拖动或滚轮浏览",
      "home.spot.prev": "‹ 上一题",
      "home.spot.next": "下一题 ›",
      "home.spot.openExplorer": "打开 OpenAI 题目浏览器 →",

      "home.arch.eyebrow": "系统架构",
      "home.arch.title": "智能体系统如何工作",
      "home.arch.more": "查看完整架构设计 →",
      "home.arch.s1.h": "锁定忠实的形式化命题",
      "home.arch.s1.p": "定理形式化智能体基于 Mathlib 与 CSLib 撰写 Lean 陈述，并对照原文逐项核查定义域、量词依赖与前置假设；检查通过后将目标命题锁定。",
      "home.arch.s2.h": "并行构建证明依赖 DAG",
      "home.arch.s2.p": "仅在 Lean 确认子命题能够推出父目标后才接受拆解；多个证明智能体并发攻关独立分支，并在经验池中持续沉淀可复用引理与失败修复记录。",
      "home.arch.s3.h": "独立内核与语义终审",
      "home.arch.s3.p": "独立 Lean 内核在公理审计下从头复核完整证明，审查智能体同时核验最终证明是否忠实遵循原始数学论证。",

      "home.news.eyebrow": "最新进展",
      "home.news.title": "最新动态",
      "home.news.more": "全部动态 →",
      "home.cite.eyebrow": "参考文献",
      "home.cite.title": "学术引用",
      "home.cite.intro": "如果您在研究中使用了 Turing Agent 或本页成果，欢迎引用：",
      "home.cite.copy": "复制",

      /* ===== harness.html ===== */
      "harness.eyebrow": "智能体架构",
      "harness.h1": "Turing Agent 工作原理",
      "harness.lede": "验证一项科研级数学成果，远不止于在拿到现成形式化命题后去搜索证明。真实论文自带专有定义、符号约定与层层递进的中间结论，必须在证明搜索启动前将其忠实转译。Turing Agent 正是围绕这一完整过程构建的。",
      "harness.req.h2": "三大核心要求",
      "harness.req.sub": "任何形式化数学工程都必须同时满足三项要求。现有的绝大多数自动定理证明器只针对最后一项——即默认形式化命题已经由人工写好。",
      "harness.req.c1.tag": "忠实性 · Faithfulness",
      "harness.req.c1.h3": "完整保留原始命题语义",
      "harness.req.c1.p": "Lean 陈述必须严格保留自然语言命题的定义域、量词、假设条件与结论。一段顺利通过编译的陈述，完全可能在语义上偏离原题。",
      "harness.req.c2.tag": "有效性 · Validity",
      "harness.req.c2.h3": "通过 Lean 类型与内核检查",
      "harness.req.c2.p": "语法、类型对齐与繁饰（elaboration）报错需通过迭代式交互调试逐一消解，使 Lean 最终生成合法的证明项。",
      "harness.req.c3.tag": "完备性 · Completeness",
      "harness.req.c3.h3": "零缺口闭环",
      "harness.req.c3.pHtml": "跨越多层依赖与大量辅助引理的长篇证明中，每一项证明义务都必须被完整消解——不残留任何 <code>sorry</code>。",
      "harness.arch.eyebrow": "核心设计",
      "harness.arch.h2": "双尺度智能体架构",
      "harness.arch.subHtml": "Turing Agent 将<strong>定理形式化（Theorem Formalization）</strong>与<strong>证明形式化（Proof Formalization）</strong>明确分离。主定理在证明构建开始前先行完成形式化与语义核查，并在后续全流程中锁定不变；中间子命题则在证明生长过程中按需接受同类核查。智能体全程扎根于 Mathlib 与领域库 CSLib。",
      "harness.arch.figcapHtml": "<b>工作流概览。</b>TF 智能体提供经核验的 Lean 命题与定义；PF 智能体负责构建证明并在必要时请求语义审查。运行时统筹递归 DAG 拆解、并行证明搜索与选择性审查；成功与失败探索中的经验被提取复用，各分支经检验的证明最终汇聚并接受独立终审。",
      "harness.comp.01.h3": "定理形式化（TF）智能体",
      "harness.comp.01.p": "在 Mathlib 与 CSLib 中检索合适定义，在既有库覆盖不足时引入新定义并撰写 Lean 陈述。代码通过 Lean 编译后，智能体将原文本与陈述本身、繁饰后类型及全部新定义展开体逐一比对，审查定义域、假设、量词依赖与结论是否严格吻合，循环修订直至编译与语义审查双双通过。",
      "harness.comp.02.h3": "面向有向无环图（DAG）的证明拆解",
      "harness.comp.02.p": "在非形式化证明的引导下，证明形式化（PF）智能体将目标拆解为若干中间子命题，并在有向无环图中记录其依赖关系。仅当 Lean 验证“将各子命题作为假设确能推出父目标”后，拆解才会被接受。该过程递归进行；可直接证明的目标不再拆分。",
      "harness.comp.03.h3": "多分支并行构建",
      "harness.comp.03.p": "彼此独立的子目标会同时分配给多个 PF 智能体并行攻关。每个智能体依据 Lean 反馈修订证明或继续向下拆解；已证毕的子分支经过复核后闭合父节点证明，逐层向上推进直至完成主定理。",
      "harness.comp.04.h3": "选择性语义审查",
      "harness.comp.04.p": "拆解蕴含检查只能证明“子命题能推出父目标”，但不能保证子命题本身忠实于原论文论证。对所有中间节点逐一审查成本过高，因此仅在新概念含义存疑、假设或量词边界不清、或改写命题可能改变适用范围时，PF 智能体才按需发起 TF 语义审查。",
      "harness.comp.05.h3": "经验提取与复用",
      "harness.comp.05.p": "长程交互历史的上下文压缩容易抹去前期发现。PF 智能体会提取有证据支撑的经验记录——包括关键库引理、隐式边条件以及失败根因与修复办法——按子目标归并维护，并在每次上下文压缩后自动注入相关经验。",
      "harness.comp.06.h3": "最终独立验证",
      "harness.comp.06.p": "独立的 Lean 内核针对锁定的目标陈述从头复核拼接完成的证明（含公理审计）。随后审查智能体将形式化证明与原始非形式化论证对照：步骤重排或归并予以放行，若遗漏核心步骤、引入无据假设或替换了原证明核心路线则予以标记。",
      "harness.obs.eyebrow": "实践观察",
      "harness.obs.h2": "形式化验证同样可以重塑数学构造",
      "harness.obs.sub": "在推进科研级证明形式化的过程中，系统展现出两项超出“单纯核验正确性”的典型现象。",
      "harness.obs.c1.tag": "证明友好的数学构造",
      "harness.obs.c1.h3": "主动利用数学自由度",
      "harness.obs.c1.p": "存在性命题往往允许许多等价的见证构造，但不同构造的形式化成本差异巨大。智能体会挑选能把繁杂分情况比较转化为统一算术关系的构造——用更契合机器推理的等价数学路线完成证明。",
      "harness.obs.c2.tag": "可复用的认证副产物",
      "harness.obs.c2.h3": "沉淀超出单题所需的认证引理",
      "harness.obs.c2.p": "Turing Agent 在探索过程中常会验证一批最终未进入主依赖树的辅助结论。这些结论不会被丢弃，而是作为经内核认证的可复用数学构件沉淀下来。",

      /* ===== results.html ===== */
      "results.eyebrow": "评测结果",
      "results.h1": "基准评测表现",
      "results.ledeHtml": "在科研级定理形式化基准（<strong>Formal TCS Bench</strong>）与证明形式化基准（<strong>RLMEval</strong>）上对 Turing Agent 进行定量 pass@1 评测，并与大模型直接生成及通用编程智能体对比。",
      "results.exploreBtn": "浏览已完成的前沿形式化成果 →",
      "results.bench.eyebrow": "定量评测",
      "results.bench.h2": "基准评测结果",
      "results.bench.subHtml": "<strong>定理形式化</strong>在包含 143 道近期理论计算机论文命题的 <strong>Formal TCS Bench</strong> 上衡量：仅当输出代码顺利通过编译<em>且</em>通过独立语义审查时方判定为成功。<strong>证明形式化</strong>采用 <strong>RLMEval</strong> 中来自 PFR 与 TestingLowerBounds（TLB）项目的 248 条定理，要求给出无 <code>sorry</code> 的完整 Lean 证明。每款基座模型均在直接生成、Codex CLI、Claude Code 与 Turing Agent 四种方式下评测；全部数据均为单次提交的 pass@1。",
      "results.noteHtml": "<b>Pass@1（%）。</b>下划线代表该列最高分。PFR 涵盖加性组合与熵方法（多项式 Freiman–Ruzsa 猜想）；TLB 涵盖假设检验的信息论下界。",
      "results.figcapHtml": "<b>Pass@1 评测对比</b>：两款基座模型在 Formal TCS Bench（编译率与忠实成功率）及 RLMEval（PFR、TLB 与总计）上的对比柱状图。",
      "results.p1Html": "在搭载 GLM-5.3 与 DeepSeek-V4-Pro 时，Turing Agent 在 Formal TCS Bench 上分别达到 <strong>57.34%</strong> 与 <strong>61.54%</strong> 的成功率——分别领先最强基线 Claude Code 16.78 与 32.17 个百分点——编译率达 97.20% 与 99.30%。编译通过率与忠实成功率之间的显著差距，直观印证了单独评估语义忠实性的必要。",
      "results.p2Html": "在 RLMEval 上，Turing Agent 搭配两款模型均超过 82%：搭配 GLM-5.3 达 82.66%（所有方法最优，高于 Claude Code 2.42 个百分点）；搭配 DeepSeek-V4-Pro 同样达 82.66%，领先 Codex CLI 8.06 个百分点，与 Claude Code 差距在 4.03 个百分点以内。",

      /* ===== formalizations.html ===== */
      "form.eyebrow": "长期维护的形式化定理库",
      "form.h1": "已完成的形式化成果",
      "form.ledeHtml": "持续收录并维护由 Turing Agent 在 Lean 4 中端到端完成验证的前沿研究定理、算法归约与开放形式化难题。所有条目均满足零 <code>sorry</code> 编译，并在仅依赖标准公理的条件下通过独立 Lean 内核检验。",
      "form.archiveBtn": "GitHub 形式化定理总库 ↗",
      "form.replayBtn": "▶ 回放证明构建轨迹",
      "form.exp.eyebrow": "定理目录与解析",
      "form.exp.h2": "形式化成果浏览器",
      "form.exp.subHtml": "选择下方任意定理即可阅读其数学问题陈述、形式化建模方案、分步验证过程、交互式证明依赖 DAG，以及位于 <a href=\"https://github.com/wangqy031216-cloud/turing-agent-formalizations\" target=\"_blank\" rel=\"noopener noreferrer\">长期维护仓库</a> 中的独立 Lean 4 源码包。",

      /* ===== demos.html ===== */
      "demos.eyebrow": "交互演示",
      "demos.h1": "实时观看证明构建过程",
      "demos.lede": "Turing Agent 的每次运行均留有完整轨迹记录。任选一次运行并点击播放：各引理节点随智能体规划依次浮现，在通过 Lean 检验时点亮为绿色，在规划路线被放弃时退场。点击任意节点即可阅读其子命题说明、Lean 陈述与证明代码，以及智能体沿途保存至经验池的记录。",
      "demos.moreH2": "更多演示",
      "demos.noscript": "证明轨迹播放器需要启用 JavaScript。",

      /* ===== news.html ===== */
      "news.eyebrow": "团队动态",
      "news.h1": "新闻与动态",
      "news.upcomingH2": "即将举行",
      "news.latestH2": "最新动态",

      /* ===== people.html ===== */
      "people.h1": "研究团队",
      "people.affilH2": "作者单位"
    }
  };
})();
