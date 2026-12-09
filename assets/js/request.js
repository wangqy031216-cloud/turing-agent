/* =====================================================================
   Request Formal Verification — Bilingual Form, File Upload & Email Builder
   - Scoped strictly to request.html (does not alter other portal pages).
   - Supports EN / 中文 switching, 2-level Mathematics & CS taxonomy,
     LaTeX (.tex / .zip / .tar.gz / .tgz / .tar) & Markdown (.md / .markdown) proof uploads,
     live KaTeX math preview, and manual email packet generation.
   ===================================================================== */
(function () {
  "use strict";

  var RECIPIENT = "chenyang4@pjlab.org.cn";
  var MAILER_ENDPOINT = "https://turing-agent-mailer.pages.dev/submit";
  var STORAGE_KEY = "turing_agent_verification_request_v2";
  var LANG_KEY = "turing_agent_request_lang_v1";
  var MAX_TOTAL_BYTES = 20 * 1024 * 1024; // 20 MB total attachment ceiling
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var KNOWN_EXTS = {
    ".tex":      { kind: "LATEX",    tone: "info",    textReadable: true },
    ".sty":      { kind: "LATEX",    tone: "info",    textReadable: true },
    ".cls":      { kind: "LATEX",    tone: "info",    textReadable: true },
    ".bib":      { kind: "BIBTEX",   tone: "info",    textReadable: true },
    ".zip":      { kind: "ARCHIVE",  tone: "warning", textReadable: false },
    ".tar.gz":   { kind: "ARCHIVE",  tone: "warning", textReadable: false },
    ".tgz":      { kind: "ARCHIVE",  tone: "warning", textReadable: false },
    ".tar":      { kind: "ARCHIVE",  tone: "warning", textReadable: false },
    ".gz":       { kind: "ARCHIVE",  tone: "warning", textReadable: false },
    ".bz2":      { kind: "ARCHIVE",  tone: "warning", textReadable: false },
    ".xz":       { kind: "ARCHIVE",  tone: "warning", textReadable: false },
    ".7z":       { kind: "ARCHIVE",  tone: "warning", textReadable: false },
    ".rar":      { kind: "ARCHIVE",  tone: "warning", textReadable: false },
    ".md":       { kind: "MARKDOWN", tone: "success", textReadable: true },
    ".markdown": { kind: "MARKDOWN", tone: "success", textReadable: true },
    ".txt":      { kind: "TEXT",     tone: "info",    textReadable: true }
  };

  var I18N = {
    en: {
      pageTitle: "Request Verification — Turing Agent",
      eyebrow: "Shanghai AI Laboratory · Turing Agent",
      h1: "Request Formal Verification",
      ledeHtml:
        "Submit a self-contained theorem or technical lemma in <strong>mathematics</strong> or <strong>theoretical computer science</strong>. Our team selectively reviews requests for formalization readiness and deploys Turing Agent to produce an independently checked, <code>sorry</code>-free <strong>Lean 4</strong> proof.",
      noLoginTag: "No Login Required",
      noLoginTextHtml:
        "Complete the form below to send your verification request and proof attachments directly to <code>chenyang4@pjlab.org.cn</code>.",
      step1Title: "Submit Problem & Proof",
      step1Desc: "Upload proof files & submit online in one click.",
      step2Title: "Selective Review & Lock",
      step2Desc: "Triage readiness & lock the Lean 4 claim.",
      step3Title: "Kernel-Verified Delivery",
      step3Desc: "Parallel DAG search & --trust=0 package.",

      formTitle: "Verification Request Form",
      formSubtitle: "LaTeX math ($...$ and \\[...\\]) is supported in text fields.",
      btnPreview: "Preview LaTeX Math",
      btnSample: "Load Sample",
      btnClear: "Clear",
      requiredLabel: "Required *",
      optionalLabel: "Optional",

      f1Label: "Problem Name",
      f1Hint: "A concise title for the theorem, reduction, or lemma to be formalized.",
      f1Placeholder: "e.g., Uniform Influence Bound for r-Uniform Hypergraph Properties (Theorem 1.2)",
      f1Error: "Please enter the problem or theorem name.",

      f2Label: "Subject Area",
      f2Hint: "Choose a primary discipline, then select the closest subfield.",
      mathName: "Mathematics",
      mathDesc: "Aligned with Annals, Inventiones, Forum of Mathematics & AMS MSC2020.",
      csName: "Computer Science",
      csDesc: "Aligned with STOC, FOCS, SODA, CCC, LICS & CRYPTO tracks.",
      selectedPill: "Selected",
      selectPill: "Select",
      subfieldLabel: "Subfield / Secondary Category",
      scopePrefix: "Reference scope & venues:",
      customSubLabel: "Specify custom or interdisciplinary subfield *",
      customSubPlaceholder: "e.g., Arithmetic Circuit Complexity / Tropical Geometry",
      f2Error: "Please specify your custom subfield when 'Other' is selected.",

      f3Label: "Problem Description",
      f3Hint: "State all definitions, domains, quantifiers, assumptions, and the exact target theorem.",
      f3Placeholder:
        "State the mathematical objects, assumptions, and exact target theorem. Example:\nLet r >= 3 be an integer and f : {0,1}^{binom([n], r)} -> {0,1} be a vertex-permutation-invariant Boolean r-uniform hypergraph property under mu_p (0 < p < 1). Prove that there exists C_r > 0 depending only on r such that for all n >= r,\n\\[ \\operatorname{Var}_p(f) \\le \\frac{C_r}{(\\log n)^{r/(r-1)}} \\, I_p(f). \\]",
      f3Error: "Please provide the problem description and exact theorem statement.",

      f4Label: "Natural-Language Proof",
      f4Hint:
        "Please upload your proof in LaTeX (.tex or a LaTeX archive) or Markdown (.md), paste the proof text below, or provide a GitHub / arXiv link with exact section and theorem pointers.",
      uploadPromptHtml: "Drag & drop proof files here, or <span>browse files</span>",
      uploadFormats: "Please upload LaTeX (.tex or archive) or Markdown (.md) · Max 20 MB total",
      btnInsertMd: "Insert text into box",
      btnRemoveFile: "Remove",
      oversizeErrorPrefix: "Skipped file(s) exceeding the 20 MB total limit: ",
      sizeSummaryLabel: "Selected proof files",
      f4Placeholder:
        "Paste your LaTeX or Markdown proof here, add notes for your uploaded files, or provide a direct GitHub / arXiv link if the proof is lengthy (e.g., https://arxiv.org/abs/... — Section 4, Proof of Theorem 1.2).",
      f4Error: "Please upload a proof attachment or enter the proof text / link.",

      emailLabel: "Contact Email",
      emailHint: "Used as the Reply-To address so our team can respond to your request.",
      emailPlaceholder: "e.g., researcher@university.edu",
      emailError: "Please enter a valid contact email address.",

      optHeader: "Researcher & Manuscript Metadata",
      authorLabel: "Your Name & Affiliation",
      authorPlaceholder: "e.g., Jane Doe, Dept. of Computer Science, ...",
      refLabel: "Preprint or Repository URL",
      refPlaceholder: "e.g., https://arxiv.org/abs/... or https://github.com/...",

      btnSubmit: "Submit Verification Request",
      btnSending: "Sending Request…",
      btnGenerate: "Preview / Copy Email Manually",
      btnViewCopy: "View Submitted Email Copy",
      recipientHint: "Recipient:",
      draftSaved: "Draft saved locally",
      draftRestored: "Restored saved draft",
      draftCleared: "Form cleared",
      previewHeadSuffix: " · Rendered Math Preview",
      previewEmpty: "(Type LaTeX math $...$ or \\[...\\] above to preview)",

      sentTagOk: "Sent Successfully",
      sentTitleOk: "Your verification request has been sent to chenyang4@pjlab.org.cn",
      sentDetailOk: function (replyTo, fileCount) {
        var base = "Our team will reply to " + replyTo + " after reviewing formalization readiness.";
        return fileCount > 0 ? (base + " (" + fileCount + " proof file(s) attached.)") : base;
      },
      sentTagErr: "Automatic Send Failed",
      sentTitleErr: "Could not reach the mail relay — manual email copy opened below",
      sentDetailErrPrefix: "Error detail: ",
      toastSentOk: "Verification request sent to " + RECIPIENT,
      toastSendFail: "Automatic send failed — you can copy and send the generated email below",

      outReadyTag: "Email Packet Ready",
      outTitleHtml: "Send your request manually to <code>chenyang4@pjlab.org.cn</code>",
      guideTitle: "How to complete submission:",
      guideStep1Html: "Copy the <strong>Recipient</strong>, <strong>Subject</strong>, and <strong>Email Body</strong> below into your email client.",
      guideStep2Html: "Send the email manually to <strong><code>chenyang4@pjlab.org.cn</code></strong> (attach your uploaded proof files if any).",
      attachRemindTitle: "Attachment Reminder:",
      attachRemindBody: "Because browser security prevents automatic local attachments, please attach the following selected file(s) in your email client before sending: ",
      keyTo: "To",
      keySubject: "Subject",
      keyBody: "Email Body",
      btnCopyAddr: "Copy Address",
      btnCopySubj: "Copy Subject",
      btnCopyBodySm: "Copy Body",
      btnDownloadTxt: "Download .txt",
      btnCopyBodyLg: "Copy Email Body",
      btnCopyAll: "Copy Full Packet (To + Subject + Body)",

      toastIncomplete: "Please complete all required fields",
      toastGenerated: "Email content generated — ready to send to " + RECIPIENT,
      toastCopiedAddr: "Copied recipient: " + RECIPIENT,
      toastCopiedSubj: "Email subject copied to clipboard",
      toastCopiedBody: "Email body copied — paste and send to " + RECIPIENT,
      toastCopiedAll: "Full email packet copied to clipboard",
      toastCopyFail: "Copy failed — please select and copy manually",
      toastSample: "Sample verification request loaded",
      toastCleared: "Form cleared",
      toastMdInserted: "Source text inserted into proof box",
      toastDownloaded: "Downloaded email text file",

      mailSubjectPrefix: "[Turing Agent Verification Request]",
      mailGreeting: "Dear Turing Agent Team,",
      mailIntro: "I would like to submit the following research problem for selective Lean 4 formal verification.",
      mailSec1: "1. PROBLEM NAME",
      mailSec2: "2. SUBJECT AREA",
      mailPrimary: "Primary Discipline",
      mailSubfield: "Subfield",
      mailContext: "RESEARCHER & MANUSCRIPT CONTEXT",
      mailEmail: "Contact Email",
      mailAuthor: "Researcher / Affiliation",
      mailRef: "Preprint / Repository URL",
      mailSec3: "3. PROBLEM DESCRIPTION & TARGET STATEMENT",
      mailSec4: "4. NATURAL-LANGUAGE PROOF",
      mailAttachedFiles: "Attached Proof File(s) (to be attached to this email):",
      mailProofNotes: "Proof Text / Notes:",
      mailSeeAttachments: "(Full proof provided in the attached file(s) listed above.)",
      mailFooter: "Generated via Turing Agent"
    },

    zh: {
      pageTitle: "申请形式化验证 — Turing Agent",
      eyebrow: "上海人工智能实验室 · Turing Agent",
      h1: "申请形式化验证",
      ledeHtml:
        "如果您有<strong>数学</strong>或<strong>理论计算机科学</strong>方面表述完整的定理或技术引理，欢迎提交给我们。团队评估后会选取合适的问题，使用 Turing Agent 完成不含 <code>sorry</code>、通过独立内核检验的 <strong>Lean 4</strong> 证明。",
      noLoginTag: "无需登录",
      noLoginTextHtml:
        "填写下方表单即可将验证申请与证明附件直接发送至 <code>chenyang4@pjlab.org.cn</code>。",
      step1Title: "提交题目与证明",
      step1Desc: "上传证明文件并在网页一键提交。",
      step2Title: "题目评估与命题确认",
      step2Desc: "评估可行性，先把目标定理写成准确的 Lean 陈述。",
      step3Title: "形式化证明与交付",
      step3Desc: "完成 Lean 4 证明并通过 --trust=0 独立内核检验。",

      formTitle: "验证申请表",
      formSubtitle: "输入框支持直接写 LaTeX 数学公式（$...$ 与 \\[...\\]）。",
      btnPreview: "预览 LaTeX 公式",
      btnSample: "填入示例",
      btnClear: "清空",
      requiredLabel: "必填 *",
      optionalLabel: "选填",

      f1Label: "问题名称",
      f1Hint: "拟验证的定理、引理或算法归约结论的名称。",
      f1Placeholder: "例如：r-一致超图性质的一致影响力上界（定理 1.2）",
      f1Error: "请填写问题或定理名称。",

      f2Label: "所属领域",
      f2Hint: "先选学科大类，再选最接近的细分方向。",
      mathName: "数学",
      mathDesc: "细分方向参考 Annals、Inventiones、Forum of Mathematics 与 AMS MSC2020。",
      csName: "计算机科学",
      csDesc: "细分方向参考 STOC、FOCS、SODA、CCC、LICS 与 CRYPTO 等会议。",
      selectedPill: "已选",
      selectPill: "选择",
      subfieldLabel: "细分方向",
      scopePrefix: "涵盖方向与常见刊物/会议：",
      customSubLabel: "请填写具体方向 *",
      customSubPlaceholder: "例如：算术电路复杂性 / 热带几何",
      f2Error: "选择“其他”时请填写具体方向。",

      f3Label: "问题描述",
      f3Hint: "请写清楚相关定义、记号、假设条件和完整的目标定理陈述。",
      f3Placeholder:
        "请写明数学对象、假设条件与完整的目标定理陈述。例如：\n设整数 r >= 3，f : {0,1}^{binom([n], r)} -> {0,1} 为乘积测度 mu_p (0 < p < 1) 下满足顶点置换不变性的布尔 r-一致超图性质。证明存在仅依赖于 r 的常数 C_r > 0，使得对所有 n >= r 有\n\\[ \\operatorname{Var}_p(f) \\le \\frac{C_r}{(\\log n)^{r/(r-1)}} \\, I_p(f). \\]",
      f3Error: "请填写问题描述与目标定理陈述。",

      f4Label: "自然语言证明",
      f4Hint:
        "请上传 LaTeX（单文件或压缩包）或 Markdown 格式的证明附件，也可直接在下方粘贴证明内容，或填写 GitHub / arXiv 链接并注明具体章节与定理编号。",
      uploadPromptHtml: "将证明文件拖拽至此，或<span>点击选择文件</span>",
      uploadFormats: "请上传 LaTeX（含压缩包）或 Markdown 格式文件 · 总大小不超过 20 MB",
      btnInsertMd: "将文本填入下方输入框",
      btnRemoveFile: "移除",
      oversizeErrorPrefix: "已跳过超出 20 MB 总上限的文件：",
      sizeSummaryLabel: "已选证明文件",
      f4Placeholder:
        "在此粘贴 LaTeX 或 Markdown 格式的证明内容、补充说明附件信息，或在证明较长时填写 GitHub / arXiv 链接及具体章节与定理编号（例如 https://arxiv.org/abs/... 第 4 节定理 1.2 的证明）。",
      f4Error: "请上传证明附件，或填写证明内容 / 链接。",

      emailLabel: "联系邮箱",
      emailHint: "用作邮件回复地址，方便团队向您反馈评估结果。",
      emailPlaceholder: "例如：researcher@university.edu.cn",
      emailError: "请填写有效的联系邮箱地址。",

      optHeader: "作者与论文信息",
      authorLabel: "姓名与单位",
      authorPlaceholder: "例如：张三，某某大学计算机系",
      refLabel: "预印本或代码库链接",
      refPlaceholder: "例如：https://arxiv.org/abs/... 或 https://github.com/...",

      btnSubmit: "直接提交申请",
      btnSending: "正在发送…",
      btnGenerate: "预览 / 手动复制邮件",
      btnViewCopy: "查看已发送的邮件内容",
      recipientHint: "收件邮箱：",
      draftSaved: "草稿已保存在本地",
      draftRestored: "已恢复上次草稿",
      draftCleared: "已清空",
      previewHeadSuffix: " · LaTeX 公式预览",
      previewEmpty: "（在上方输入包含 $...$ 或 \\[...\\] 的内容即可预览公式）",

      sentTagOk: "已发送",
      sentTitleOk: "您的形式化验证申请已发送至 chenyang4@pjlab.org.cn",
      sentDetailOk: function (replyTo, fileCount) {
        var base = "团队完成评估后将通过 " + replyTo + " 与您联系。";
        return fileCount > 0 ? (base + "（已随信发送 " + fileCount + " 个证明附件。）") : base;
      },
      sentTagErr: "自动发送未成功",
      sentTitleErr: "未能连接自动发信服务，已在下方展开邮件正文供手动复制发送",
      sentDetailErrPrefix: "错误详情：",
      toastSentOk: "验证申请已发送至 " + RECIPIENT,
      toastSendFail: "自动发送失败，可使用下方生成的邮件内容手动发送",

      outReadyTag: "邮件内容已生成",
      outTitleHtml: "请将邮件发送至 <code>chenyang4@pjlab.org.cn</code>",
      guideTitle: "发送说明：",
      guideStep1Html: "将下方的<strong>收件人</strong>、<strong>主题</strong>与<strong>邮件正文</strong>复制到您的邮箱客户端。",
      guideStep2Html: "发送至 <strong><code>chenyang4@pjlab.org.cn</code></strong>（如果选择了证明文件，请记得作为附件一并添加）。",
      attachRemindTitle: "附件提醒：",
      attachRemindBody: "网页无法直接往外部邮箱客户端里添加本地附件，发信前请手动附上以下文件：",
      keyTo: "收件人",
      keySubject: "主题",
      keyBody: "邮件正文",
      btnCopyAddr: "复制邮箱",
      btnCopySubj: "复制主题",
      btnCopyBodySm: "复制正文",
      btnDownloadTxt: "下载 .txt",
      btnCopyBodyLg: "复制邮件正文",
      btnCopyAll: "复制全部内容（收件人 + 主题 + 正文）",

      toastIncomplete: "请先填完必填项",
      toastGenerated: "邮件内容已生成，请发送至 " + RECIPIENT,
      toastCopiedAddr: "已复制邮箱：" + RECIPIENT,
      toastCopiedSubj: "已复制邮件主题",
      toastCopiedBody: "已复制邮件正文，请粘贴发送至 " + RECIPIENT,
      toastCopiedAll: "已复制全部邮件内容",
      toastCopyFail: "复制失败，请手动选中复制",
      toastSample: "已填入示例",
      toastCleared: "已清空",
      toastMdInserted: "已将源码文本填入输入框",
      toastDownloaded: "已下载 .txt 文件",

      mailSubjectPrefix: "[Turing Agent 形式化验证申请]",
      mailGreeting: "Turing Agent 团队您好：",
      mailIntro: "我想提交以下问题申请 Lean 4 形式化验证：",
      mailSec1: "1. 问题名称",
      mailSec2: "2. 所属领域",
      mailPrimary: "学科大类",
      mailSubfield: "细分方向",
      mailContext: "作者与论文信息",
      mailEmail: "联系邮箱",
      mailAuthor: "申请人 / 单位",
      mailRef: "预印本 / 代码库链接",
      mailSec3: "3. 问题描述与目标定理",
      mailSec4: "4. 自然语言证明",
      mailAttachedFiles: "随信附上的证明文件（请查收邮件附件）：",
      mailProofNotes: "证明正文 / 说明：",
      mailSeeAttachments: "（完整证明见上方列出的邮件附件。）",
      mailFooter: "通过 Turing Agent 网站生成"
    }
  };

  /* Two-level taxonomy grounded in Mathematics journals & TCS conferences */
  var TAXONOMY = {
    "Mathematics": [
      {
        value: "Combinatorics & Discrete Mathematics",
        en: "Combinatorics & Discrete Mathematics",
        zh: "组合与离散数学",
        scopeEn: "Extremal, probabilistic, algebraic & enumerative combinatorics, graph theory · Combinatorica, JCTB, Forum Math. Sigma, MSC 05",
        scopeZh: "极值、概率、代数与计数组合，图论 · Combinatorica, JCTB, Forum Math. Sigma, MSC 05"
      },
      {
        value: "Logic & Foundations",
        en: "Logic & Foundations",
        zh: "数理逻辑与数学基础",
        scopeEn: "Model theory, proof theory, set theory, computability & constructive mathematics · JSL, APAL, Annals, MSC 03",
        scopeZh: "模型论、证明论、集合论、可计算性与构造性数学 · JSL, APAL, Annals, MSC 03"
      },
      {
        value: "Algebra, Group & Representation Theory",
        en: "Algebra, Group & Representation Theory",
        zh: "代数、群论与表示论",
        scopeEn: "Commutative & noncommutative algebra, rings, group theory, Lie & representation theory · Inventiones, J. Algebra, MSC 12–20",
        scopeZh: "交换与非交换代数、环论、群论、李理论与表示论 · Inventiones, J. Algebra, MSC 12–20"
      },
      {
        value: "Number Theory",
        en: "Number Theory",
        zh: "数论",
        scopeEn: "Algebraic, analytic, arithmetic & Diophantine number theory, automorphic forms · Annals, Algebra & Number Theory, MSC 11",
        scopeZh: "代数数论、解析数论、算术几何与丢番图逼近 · Annals, Algebra & Number Theory, MSC 11"
      },
      {
        value: "Probability Theory & Stochastic Processes",
        en: "Probability Theory & Stochastic Processes",
        zh: "概率论与随机过程",
        scopeEn: "High-dimensional probability, concentration, random matrices, Markov chains · Ann. Probab., PTRF, MSC 60",
        scopeZh: "高维概率、测度集中、随机矩阵、马尔可夫链与渗流 · Ann. Probab., PTRF, MSC 60"
      },
      {
        value: "Real, Complex & Harmonic Analysis",
        en: "Real, Complex & Harmonic Analysis",
        zh: "实分析、复分析与调和分析",
        scopeEn: "Fourier & harmonic analysis, functional analysis, operator algebras, measure theory · Acta Math., Duke Math. J., JFA, MSC 28–47",
        scopeZh: "傅里叶与调和分析、泛函分析、算子代数与测度论 · Acta Math., Duke Math. J., JFA, MSC 28–47"
      },
      {
        value: "Algebraic & Complex Geometry",
        en: "Algebraic & Complex Geometry",
        zh: "代数几何与复几何",
        scopeEn: "Schemes, varieties, moduli, Hodge theory, birational & complex geometry · Inventiones, J. Algebraic Geom., MSC 14 / 32",
        scopeZh: "概形、代数簇、模空间、Hodge 理论与双有理几何 · Inventiones, J. Algebraic Geom., MSC 14 / 32"
      },
      {
        value: "Differential Geometry & Geometric Analysis",
        en: "Differential Geometry & Geometric Analysis",
        zh: "微分几何与几何分析",
        scopeEn: "Riemannian & symplectic geometry, curvature flows, minimal surfaces · J. Differential Geom., Geom. Topol., MSC 53 / 58",
        scopeZh: "黎曼与辛几何、曲率流、极小曲面与几何测度论 · J. Differential Geom., Geom. Topol., MSC 53 / 58"
      },
      {
        value: "Topology",
        en: "Topology",
        zh: "拓扑学",
        scopeEn: "Algebraic, geometric & low-dimensional topology, homotopy & category theory · Geom. Topol., Algebr. Geom. Topol., MSC 55 / 57",
        scopeZh: "代数拓扑、几何与低维拓扑、同伦论与范畴论 · Geom. Topol., Algebr. Geom. Topol., MSC 55 / 57"
      },
      {
        value: "Partial Differential Equations & Dynamical Systems",
        en: "Partial Differential Equations & Dynamical Systems",
        zh: "偏微分方程与动力系统",
        scopeEn: "Elliptic, parabolic & dispersive PDEs, ergodic theory, dynamical systems · CPAM, Arch. Ration. Mech. Anal., MSC 35 / 37",
        scopeZh: "椭圆、抛物与色散偏微分方程，遍历论与动力系统 · CPAM, Arch. Ration. Mech. Anal., MSC 35 / 37"
      },
      {
        value: "Optimization, Numerical & Applied Mathematics",
        en: "Optimization, Numerical & Applied Mathematics",
        zh: "最优化、计算与应用数学",
        scopeEn: "Convex & continuous optimization, numerical linear algebra, mathematical physics · SIOPT, SINUM, CMP, MSC 49 / 65 / 90",
        scopeZh: "凸优化与连续优化、数值线性代数、数学物理 · SIOPT, SINUM, CMP, MSC 49 / 65 / 90"
      },
      {
        value: "Other Mathematics",
        en: "Other Mathematics (specify below)",
        zh: "其他数学分支（请在下方注明）",
        scopeEn: "Specialized or interdisciplinary mathematical topic outside the categories above.",
        scopeZh: "上述分类之外的专门数学方向或跨学科数学问题。",
        custom: true
      }
    ],
    "Computer Science": [
      {
        value: "Algorithms & Data Structures",
        en: "Algorithms & Data Structures",
        zh: "算法设计与数据结构",
        scopeEn: "Graph, approximation, online, parameterized, streaming & sublinear algorithms, data structures · STOC, FOCS, SODA, ICALP, ESA",
        scopeZh: "图算法、近似、在线、参数化、流式与亚线性算法及数据结构 · STOC, FOCS, SODA, ICALP, ESA"
      },
      {
        value: "Computational Complexity Theory",
        en: "Computational Complexity Theory",
        zh: "计算复杂性理论",
        scopeEn: "Circuit, algebraic, communication, proof & fine-grained complexity, hardness of approximation · CCC, STOC, FOCS, ITCS",
        scopeZh: "电路、代数、通信、证明与细粒度复杂性，近似困难性 · CCC, STOC, FOCS, ITCS"
      },
      {
        value: "Cryptography, Coding & Information Theory",
        en: "Cryptography, Coding & Information Theory",
        zh: "密码学、编码与信息论",
        scopeEn: "Lattice & code-based cryptography, zero-knowledge proofs, error-correcting codes, information theory · CRYPTO, EUROCRYPT, TCC, ISIT",
        scopeZh: "格密码与基于编码的密码学、零知识证明、纠错码与信息论 · CRYPTO, EUROCRYPT, TCC, ISIT"
      },
      {
        value: "Randomness, Pseudorandomness & Probabilistic Methods",
        en: "Randomness, Pseudorandomness & Probabilistic Methods",
        zh: "随机性、伪随机与概率方法",
        scopeEn: "Derandomization, expanders, Boolean Fourier analysis, random CSPs, Markov chain mixing · RANDOM, STOC, FOCS, SODA",
        scopeZh: "去随机化、扩展图、布尔傅里叶分析、随机约束满足与马尔可夫链混合 · RANDOM, STOC, FOCS, SODA"
      },
      {
        value: "Logic, Semantics & Formal Verification",
        en: "Logic, Semantics & Formal Verification",
        zh: "计算机逻辑、程序语义与形式化验证",
        scopeEn: "Type theory, program logics, automata, finite model theory, model checking & theorem proving · LICS, POPL, CAV, ITP, CPP",
        scopeZh: "类型论、程序逻辑、自动机、有限模型论、模型检测与定理证明 · LICS, POPL, CAV, ITP, CPP"
      },
      {
        value: "Combinatorial Optimization & Mathematical Programming",
        en: "Combinatorial Optimization & Mathematical Programming",
        zh: "组合优化与数学规划",
        scopeEn: "LP/SDP hierarchies, polyhedral combinatorics, matroids, submodular & network optimization · IPCO, SODA, STOC, FOCS",
        scopeZh: "LP/SDP 松弛层次、多面体组合、拟阵、次模优化与网络流 · IPCO, SODA, STOC, FOCS"
      },
      {
        value: "Quantum Computation & Quantum Information",
        en: "Quantum Computation & Quantum Information",
        zh: "量子计算与量子信息理论",
        scopeEn: "Quantum algorithms, quantum query/communication complexity, quantum error correction & cryptography · QIP, TQC, STOC, FOCS",
        scopeZh: "量子算法、量子查询与通信复杂性、量子纠错与量子密码 · QIP, TQC, STOC, FOCS"
      },
      {
        value: "Learning Theory & Algorithmic Foundations of AI",
        en: "Learning Theory & Algorithmic Foundations of AI",
        zh: "学习理论与人工智能算法基础",
        scopeEn: "Statistical & PAC learning, online learning, bandits, high-dimensional algorithmic statistics · COLT, ALT, STOC, FOCS",
        scopeZh: "统计与 PAC 学习、在线学习、多臂老虎机与高维算法统计 · COLT, ALT, STOC, FOCS"
      },
      {
        value: "Algorithmic Game Theory & Economics",
        en: "Algorithmic Game Theory & Economics",
        zh: "算法博弈论与计算经济学",
        scopeEn: "Mechanism design, equilibrium complexity, social choice, auctions & market algorithms · EC, WINE, STOC, FOCS",
        scopeZh: "机制设计、均衡计算复杂性、社会选择、拍卖与市场算法 · EC, WINE, STOC, FOCS"
      },
      {
        value: "Computational Geometry & Computer Algebra",
        en: "Computational Geometry & Computer Algebra",
        zh: "计算几何与计算机代数",
        scopeEn: "Discrete & computational geometry, computational topology, symbolic & algebraic algorithms · SoCG, ISSAC, SODA",
        scopeZh: "离散与计算几何、计算拓扑、符号计算与计算机代数算法 · SoCG, ISSAC, SODA"
      },
      {
        value: "Distributed, Parallel & Concurrent Computing",
        en: "Distributed, Parallel & Concurrent Computing",
        zh: "分布式、并行与并发计算理论",
        scopeEn: "Consensus, fault tolerance, local/distributed graph algorithms, concurrent data structures · PODC, DISC, SPAA",
        scopeZh: "共识协议、容错计算、局部与分布式图算法、并发数据结构 · PODC, DISC, SPAA"
      },
      {
        value: "Other Computer Science",
        en: "Other Computer Science (specify below)",
        zh: "其他计算机理论方向（请在下方注明）",
        scopeEn: "Specialized or interdisciplinary theoretical computer science topic.",
        scopeZh: "上述分类之外的专门理论计算机方向或交叉课题。",
        custom: true
      }
    ]
  };

  var SAMPLE_DATA = {
    en: {
      primary: "Computer Science",
      subfield: "Randomness, Pseudorandomness & Probabilistic Methods",
      customSubfield: "",
      title: "Sharp Variance Bound for Threshold Hitting Time on Symmetric Monotone Set Families",
      description:
        "Let $n \\ge 3$ and let $\\mathcal{F} \\subseteq 2^{[n]}$ be a nontrivial monotone up-set invariant under a transitive subgroup $G \\le S_n$. Draw elements $\\pi(1), \\pi(2), \\dots, \\pi(n)$ uniformly without replacement via a random permutation $\\pi \\in S_n$, and define the hitting time\n" +
        "\\[ \\tau(\\mathcal{F}) = \\min\\bigl\\{ t \\in \\{1,\\dots,n\\} : \\{\\pi(1),\\dots,\\pi(t)\\} \\in \\mathcal{F} \\bigr\\}. \\]\n" +
        "Prove that if every minimal generator $A \\in \\mathcal{F}_{\\min}$ has cardinality $|A| \\le k$, then\n" +
        "\\[ \\operatorname{Var}(\\tau(\\mathcal{F})) \\le \\frac{C k}{\\log n} \\, \\mathbb{E}[\\tau(\\mathcal{F})]\\,\\Bigl(1 - \\frac{\\mathbb{E}[\\tau(\\mathcal{F})]}{n}\\Bigr) + k^2 \\]\n" +
        "for an absolute constant $C > 0$ independent of $n, k, \\mathcal{F}$, and $G$.",
      proof:
        "1. Monotone coupling to product measure: For $p = t/n$, relate $\\mathbb{P}[\\tau(\\mathcal{F}) \\le t] = \\mu_{=t}(\\mathcal{F})$ to the $p$-biased product measure $\\mu_p(\\mathcal{F})$ by conditioning on $|X| = m$ for $X \\sim \\mu_p$. Using Chebyshev concentration of $\\mathrm{Bin}(n,p)$ and monotonicity of $m \\mapsto \\mu_{=m}(\\mathcal{F})$, bound $|\\mu_p(\\mathcal{F}) - \\mu_{=t}(\\mathcal{F})|$ outside a window of width $O(\\sqrt{t(1-t/n)\\log n})$.\n\n" +
        "2. Transitive symmetry & Talagrand influence bound: Under $\\mu_p$, $G$-invariance implies all $n$ coordinates have equal influence $I_i^{(p)}(\\mathcal{F}) = I^{(p)}(\\mathcal{F})/n$, yielding\n" +
        "\\[ \\mu_p(\\mathcal{F})(1-\\mu_p(\\mathcal{F})) \\le \\frac{C_0}{\\log(1 / (p(1-p) \\max_i I_i^{(p)}(\\mathcal{F})))} \\, p(1-p) I^{(p)}(\\mathcal{F}). \\]\n\n" +
        "3. Bounded-generator transition width & tail integration: Since minimal generators have size $\\le k$, Russo's formula controls $[p_{\\varepsilon}, p_{1-\\varepsilon}]$ within width $O(\\sqrt{k / (n \\log n)} + k / (n \\log n))$. Summing tail products over $0 \\le t < n$ gives the variance bound.",
      author: "Sample Researcher · Institute for Theoretical Computer Science",
      email: "researcher@example.edu",
      reference: "https://arxiv.org/abs/2611.21299"
    },
    zh: {
      primary: "Computer Science",
      subfield: "Randomness, Pseudorandomness & Probabilistic Methods",
      customSubfield: "",
      title: "对称单调集族阈值命中时间的精确方差上界",
      description:
        "设 $n \\ge 3$，$\\mathcal{F} \\subseteq 2^{[n]}$ 为在传递子群 $G \\le S_n$ 作用下不变的非平凡单调递增集族。由均匀随机置换 $\\pi \\in S_n$ 无放回依次抽取 $\\pi(1), \\pi(2), \\dots, \\pi(n)$，定义命中时间\n" +
        "\\[ \\tau(\\mathcal{F}) = \\min\\bigl\\{ t \\in \\{1,\\dots,n\\} : \\{\\pi(1),\\dots,\\pi(t)\\} \\in \\mathcal{F} \\bigr\\}. \\]\n" +
        "证明：若每个极小生成元 $A \\in \\mathcal{F}_{\\min}$ 满足 $|A| \\le k$，则存在与 $n, k, \\mathcal{F}, G$ 无关的绝对常数 $C > 0$，使得\n" +
        "\\[ \\operatorname{Var}(\\tau(\\mathcal{F})) \\le \\frac{C k}{\\log n} \\, \\mathbb{E}[\\tau(\\mathcal{F})]\\,\\Bigl(1 - \\frac{\\mathbb{E}[\\tau(\\mathcal{F})]}{n}\\Bigr) + k^2. \\]",
      proof:
        "1. 乘积测度单调耦合：对 $p = t/n$，通过对 $X \\sim \\mu_p$ 的元素个数 $|X| = m$ 取条件，将无放回分布 $\\mathbb{P}[\\tau(\\mathcal{F}) \\le t] = \\mu_{=t}(\\mathcal{F})$ 与 $p$-偏置乘积测度 $\\mu_p(\\mathcal{F})$ 建立耦合，利用二项分布集中性与 $m \\mapsto \\mu_{=m}(\\mathcal{F})$ 的单调性控制窗口 $O(\\sqrt{t(1-t/n)\\log n})$ 外的偏差。\n\n" +
        "2. 传递对称性与 Talagrand 影响力不等式：在 $\\mu_p$ 下由 $G$-不变性得各坐标影响力相等 $I_i^{(p)}(\\mathcal{F}) = I^{(p)}(\\mathcal{F})/n$，代入 Talagrand 不等式得\n" +
        "\\[ \\mu_p(\\mathcal{F})(1-\\mu_p(\\mathcal{F})) \\le \\frac{C_0}{\\log(1 / (p(1-p) \\max_i I_i^{(p)}(\\mathcal{F})))} \\, p(1-p) I^{(p)}(\\mathcal{F}). \\]\n\n" +
        "3. 有界生成元阈值宽度与尾概率求和：利用极小生成元基数 $\\le k$ 与 Russo 公式约束临界区间 $[p_{\\varepsilon}, p_{1-\\varepsilon}]$ 宽度，对 $0 \\le t < n$ 的尾概率乘积求和即得目标方差界。",
      author: "示例研究者 · 理论计算机科学研究所",
      email: "researcher@example.edu.cn",
      reference: "https://arxiv.org/abs/2611.21299"
    }
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var lang = (window.TA && TA.getLang) ? TA.getLang() : "en";
  if (!window.TA || !TA.getLang) {
    try {
      var savedLang = localStorage.getItem("turing_agent_lang") || localStorage.getItem(LANG_KEY);
      if (savedLang === "en" || savedLang === "zh") lang = savedLang;
    } catch (e) {}
  }

  var currentPrimary = "Mathematics";
  var previewEnabled = false;
  var uploadedFiles = []; // [{ id, name, size, ext, kind, tone, textContent }]
  var fileSeq = 0;
  var generatedState = { subject: "", body: "" };
  var draftState = { kind: "", time: "" };

  function renderDraftStatus() {
    var d = T();
    if (draftState.kind === "saved") {
      draftStatus.textContent = d.draftSaved + (draftState.time ? " · " + draftState.time : "");
    } else if (draftState.kind === "restored") {
      draftStatus.textContent = d.draftRestored;
    } else if (draftState.kind === "cleared") {
      draftStatus.textContent = d.draftCleared;
    } else {
      draftStatus.textContent = "";
    }
  }

  var form = $("#verification-form");
  var langBtns = $all("[data-lang-switch]");
  var domainCards = $all(".ink-choice-card", form);
  var subfieldSelect = $("#f-subfield");
  var primaryBadge = $("#subfield-primary-badge");
  var scopeNote = $("#subfield-scope-note");
  var customWrap = $("#custom-subfield-wrap");
  var customInput = $("#f-custom-subfield");

  var titleInput = $("#f-title");
  var descInput = $("#f-description");
  var proofInput = $("#f-proof");
  var emailInput = $("#f-email");
  var authorInput = $("#f-author");
  var refInput = $("#f-reference");
  var websiteInput = $("#f-website");
  var submitBtn = $("#btn-submit");
  var generateBtn = $("#btn-generate");

  var sendResultPanel = $("#send-result-panel");
  var sendResultTag = $("#send-result-tag");
  var sendResultTitle = $("#send-result-title");
  var sendResultId = $("#send-result-id");
  var sendResultDetail = $("#send-result-detail");
  var toggleSentCopyBtn = $("#btn-toggle-sent-copy");
  var isSending = false;
  var lastSendOutcome = null; // { ok, replyTo, fileCount, id, errMsg }

  var fileInput = $("#f-proof-files");
  var uploadDragger = $("#upload-dragger");
  var fileListEl = $("#proof-file-list");
  var sizeSummaryEl = $("#upload-size-summary");
  var uploadErrorEl = $("#upload-format-error");

  var previewBtn = $("#btn-toggle-preview");
  var previewDesc = $("#preview-description");
  var previewProof = $("#preview-proof");
  var draftStatus = $("#draft-status");

  var outputPanel = $("#email-output-panel");
  var attachReminder = $("#attachment-reminder");
  var attachReminderText = $("#attachment-reminder-files");
  var outSubject = $("#out-subject");
  var outBody = $("#out-body");
  var charStats = $("#email-char-stats");

  function T() {
    return I18N[lang] || I18N.en;
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function showToast(msg) {
    var t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.className = "toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () { t.hidden = true; }, 2400);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  /* ---------- Language Switcher (synced with global TA.setLang / ta:langchange) ---------- */
  function applyLanguage(nextLang) {
    lang = nextLang === "zh" ? "zh" : "en";
    try {
      localStorage.setItem(LANG_KEY, lang);
      localStorage.setItem("turing_agent_lang", lang);
    } catch (e) {}

    var d = T();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = d.pageTitle;

    langBtns.forEach(function (btn) {
      var active = btn.getAttribute("data-lang-switch") === lang;
      btn.setAttribute("aria-checked", active ? "true" : "false");
    });

    $all("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (d[k] != null) el.textContent = d[k];
    });

    $all("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (d[k] != null) el.innerHTML = d[k];
    });

    $all("[data-i18n-placeholder]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-placeholder");
      if (d[k] != null) el.setAttribute("placeholder", d[k]);
    });

    setPrimaryDiscipline(currentPrimary, subfieldSelect.value);
    renderFileList();
    renderDraftStatus();
    renderSendOutcome();
    updateMathPreviews();
    if (!outputPanel.hidden) {
      refreshOutputPacket(false);
    }
  }

  window.addEventListener("ta:langchange", function (e) {
    var next = (e && e.detail && e.detail.lang) || (window.TA && TA.getLang ? TA.getLang() : "en");
    if (next !== lang) applyLanguage(next);
  });

  langBtns.forEach(function (btn, idx) {
    btn.addEventListener("click", function () {
      var targetLang = btn.getAttribute("data-lang-switch");
      if (window.TA && TA.setLang) TA.setLang(targetLang);
      else applyLanguage(targetLang);
    });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var next = langBtns[(idx + 1) % langBtns.length];
        next.focus();
        var targetLang = next.getAttribute("data-lang-switch");
        if (window.TA && TA.setLang) TA.setLang(targetLang);
        else applyLanguage(targetLang);
      }
    });
  });

  /* ---------- Two-Level Subject Selector ---------- */
  function primaryDisplayName(primaryKey) {
    var d = T();
    return primaryKey === "Computer Science" ? d.csName : d.mathName;
  }

  function setPrimaryDiscipline(primary, desiredSubfield) {
    if (!TAXONOMY[primary]) primary = "Mathematics";
    currentPrimary = primary;
    var d = T();

    domainCards.forEach(function (card) {
      var active = card.getAttribute("data-primary") === primary;
      card.setAttribute("aria-checked", active ? "true" : "false");
      var pill = $(".ink-choice-pill", card);
      if (pill) pill.textContent = active ? d.selectedPill : d.selectPill;
    });

    primaryBadge.textContent = primaryDisplayName(primary);

    var list = TAXONOMY[primary];
    subfieldSelect.innerHTML = list.map(function (item) {
      var lbl = lang === "zh" ? item.zh : item.en;
      return '<option value="' + item.value.replace(/"/g, "&quot;") + '">' +
        lbl.replace(/</g, "&lt;") + "</option>";
    }).join("");

    if (desiredSubfield && list.some(function (x) { return x.value === desiredSubfield; })) {
      subfieldSelect.value = desiredSubfield;
    } else {
      subfieldSelect.selectedIndex = 0;
    }
    updateSubfieldMeta();
  }

  function currentSubfieldObj() {
    var list = TAXONOMY[currentPrimary] || [];
    var val = subfieldSelect.value;
    return list.filter(function (x) { return x.value === val; })[0] || list[0] || null;
  }

  function updateSubfieldMeta() {
    var obj = currentSubfieldObj();
    if (!obj) return;
    var d = T();
    var scopeText = lang === "zh" ? obj.scopeZh : obj.scopeEn;
    scopeNote.innerHTML = "<strong>" + d.scopePrefix.replace(/</g, "&lt;") + "</strong> " + scopeText.replace(/</g, "&lt;");
    var isCustom = !!obj.custom;
    customWrap.hidden = !isCustom;
    if (!isCustom) {
      $("#field-domain").removeAttribute("data-invalid");
    }
  }

  domainCards.forEach(function (card, idx) {
    card.addEventListener("click", function () {
      setPrimaryDiscipline(card.getAttribute("data-primary"));
      saveDraft();
      if (!outputPanel.hidden) refreshOutputPacket(false);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var next = domainCards[(idx + 1) % domainCards.length];
        next.focus();
        setPrimaryDiscipline(next.getAttribute("data-primary"));
        saveDraft();
        if (!outputPanel.hidden) refreshOutputPacket(false);
      }
    });
  });

  subfieldSelect.addEventListener("change", function () {
    updateSubfieldMeta();
    saveDraft();
    if (!outputPanel.hidden) refreshOutputPacket(false);
  });

  /* ---------- Proof File Upload (LaTeX / LaTeX Archive / Markdown) ---------- */
  function getExtension(filename) {
    var lower = String(filename || "").toLowerCase();
    if (lower.slice(-7) === ".tar.gz") return ".tar.gz";
    var idx = lower.lastIndexOf(".");
    return idx >= 0 ? lower.slice(idx) : "";
  }

  function classifyFile(filename) {
    var ext = getExtension(filename);
    if (KNOWN_EXTS[ext]) return { ext: ext, meta: KNOWN_EXTS[ext] };
    var label = ext ? ext.slice(1).toUpperCase().slice(0, 10) : "FILE";
    return {
      ext: ext,
      meta: { kind: label || "FILE", tone: "info", textReadable: false }
    };
  }

  function totalUploadedBytes() {
    return uploadedFiles.reduce(function (sum, f) { return sum + f.size; }, 0);
  }

  function handleSelectedFiles(fileList) {
    if (!fileList || !fileList.length) return;
    var rejectedSize = [];
    var runningTotal = totalUploadedBytes();

    Array.prototype.forEach.call(fileList, function (file) {
      var info = classifyFile(file.name);
      var ext = info.ext;
      var meta = info.meta;
      var dup = uploadedFiles.some(function (f) {
        return f.name === file.name && f.size === file.size;
      });
      if (dup) return;

      if (runningTotal + file.size > MAX_TOTAL_BYTES) {
        rejectedSize.push(file.name + " (" + formatBytes(file.size) + ")");
        return;
      }
      runningTotal += file.size;

      var entry = {
        id: "f_" + (++fileSeq),
        name: file.name,
        size: file.size,
        ext: ext,
        kind: meta.kind,
        tone: meta.tone,
        file: file,
        textContent: null
      };
      uploadedFiles.push(entry);

      if (meta.textReadable && file.size <= 512 * 1024) {
        var reader = new FileReader();
        reader.onload = function (ev) {
          entry.textContent = typeof ev.target.result === "string" ? ev.target.result : null;
          renderFileList();
        };
        reader.readAsText(file, "utf-8");
      }
    });

    if (rejectedSize.length) {
      uploadErrorEl.textContent = T().oversizeErrorPrefix + rejectedSize.join(", ");
      uploadErrorEl.hidden = false;
    } else {
      uploadErrorEl.hidden = true;
    }

    if (uploadedFiles.length) {
      $("#field-proof").removeAttribute("data-invalid");
    }
    fileInput.value = "";
    renderFileList();
    if (!outputPanel.hidden) refreshOutputPacket(false);
  }

  function renderFileList() {
    var d = T();
    if (!uploadedFiles.length) {
      fileListEl.innerHTML = "";
      fileListEl.hidden = true;
      if (sizeSummaryEl) {
        sizeSummaryEl.innerHTML = "";
        sizeSummaryEl.hidden = true;
      }
      return;
    }
    if (sizeSummaryEl) {
      sizeSummaryEl.hidden = false;
      sizeSummaryEl.innerHTML =
        "<span>" + d.sizeSummaryLabel.replace(/</g, "&lt;") + " (" + uploadedFiles.length + ")</span>" +
        "<strong>" + formatBytes(totalUploadedBytes()) + " / 20.00 MB</strong>";
    }
    fileListEl.hidden = false;
    fileListEl.innerHTML = uploadedFiles.map(function (f) {
      var insertBtn = f.textContent
        ? '<button type="button" class="ink-btn ink-btn-sm" data-insert-md="' + f.id + '">' +
          d.btnInsertMd.replace(/</g, "&lt;") + "</button>"
        : "";
      return '<div class="ink-file-item">' +
        '<div class="ink-file-info">' +
          '<span class="ink-tag" data-tone="' + f.tone + '">' + f.kind + "</span>" +
          '<span class="ink-file-name">' + f.name.replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
          }) + "</span>" +
          '<span class="ink-file-size">' + formatBytes(f.size) + "</span>" +
        "</div>" +
        '<div class="ink-file-actions">' +
          insertBtn +
          '<button type="button" class="ink-btn ink-btn-sm ink-btn-danger-ghost" data-remove-file="' + f.id + '">' +
            d.btnRemoveFile.replace(/</g, "&lt;") + "</button>" +
        "</div>" +
      "</div>";
    }).join("");
  }

  fileInput.addEventListener("change", function (e) {
    handleSelectedFiles(e.target.files);
  });

  ["dragenter", "dragover"].forEach(function (evName) {
    uploadDragger.addEventListener(evName, function (e) {
      e.preventDefault();
      e.stopPropagation();
      uploadDragger.setAttribute("data-dragover", "true");
    });
  });

  ["dragleave", "drop"].forEach(function (evName) {
    uploadDragger.addEventListener(evName, function (e) {
      e.preventDefault();
      e.stopPropagation();
      uploadDragger.removeAttribute("data-dragover");
    });
  });

  uploadDragger.addEventListener("drop", function (e) {
    if (e.dataTransfer && e.dataTransfer.files) {
      handleSelectedFiles(e.dataTransfer.files);
    }
  });

  fileListEl.addEventListener("click", function (e) {
    var rm = e.target.closest("[data-remove-file]");
    if (rm) {
      var id = rm.getAttribute("data-remove-file");
      uploadedFiles = uploadedFiles.filter(function (f) { return f.id !== id; });
      renderFileList();
      if (!outputPanel.hidden) refreshOutputPacket(false);
      return;
    }
    var ins = e.target.closest("[data-insert-md]");
    if (ins) {
      var fid = ins.getAttribute("data-insert-md");
      var found = uploadedFiles.filter(function (f) { return f.id === fid; })[0];
      if (found && found.textContent) {
        var cur = proofInput.value.trim();
        proofInput.value = cur ? (cur + "\n\n" + found.textContent.trim()) : found.textContent.trim();
        $("#field-proof").removeAttribute("data-invalid");
        saveDraft();
        updateMathPreviews();
        if (!outputPanel.hidden) refreshOutputPacket(false);
        showToast(T().toastMdInserted);
      }
    }
  });

  /* ---------- Live KaTeX Math Preview ---------- */
  function renderPreviewBlock(box, label, rawText) {
    if (!previewEnabled) {
      box.hidden = true;
      return;
    }
    var d = T();
    box.hidden = false;
    box.innerHTML = "";
    var head = document.createElement("span");
    head.className = "ink-math-preview-head";
    head.textContent = label + d.previewHeadSuffix;
    var content = document.createElement("div");
    content.textContent = rawText.trim() || d.previewEmpty;
    box.appendChild(head);
    box.appendChild(content);
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(content, {
        delimiters: [
          { left: "\\[", right: "\\]", display: true },
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function updateMathPreviews() {
    var d = T();
    renderPreviewBlock(previewDesc, d.f3Label, descInput.value);
    renderPreviewBlock(previewProof, d.f4Label, proofInput.value);
  }

  previewBtn.addEventListener("click", function () {
    previewEnabled = !previewEnabled;
    previewBtn.setAttribute("aria-pressed", previewEnabled ? "true" : "false");
    updateMathPreviews();
  });

  /* ---------- Form State & Draft Persistence ---------- */
  function readFormValues() {
    var obj = currentSubfieldObj();
    var subDisplay = obj ? (lang === "zh" ? obj.zh : obj.en) : subfieldSelect.value;
    var subValue = obj ? obj.value : subfieldSelect.value;
    var customSub = customInput.value.trim();
    var effectiveSubfield = (obj && obj.custom && customSub)
      ? (lang === "zh" ? "其他（" + customSub + "）" : subValue + " (" + customSub + ")")
      : subDisplay;

    return {
      primary: currentPrimary,
      primaryDisplay: primaryDisplayName(currentPrimary),
      subfield: subValue,
      customSubfield: customSub,
      isCustomSubfield: !!(obj && obj.custom),
      effectiveSubfield: effectiveSubfield,
      title: titleInput.value.trim(),
      description: descInput.value.trim(),
      proof: proofInput.value.trim(),
      files: uploadedFiles.slice(),
      email: emailInput ? emailInput.value.trim() : "",
      author: authorInput.value.trim(),
      reference: refInput.value.trim(),
      website: websiteInput ? websiteInput.value : ""
    };
  }

  function saveDraft() {
    try {
      var v = readFormValues();
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        primary: v.primary,
        subfield: v.subfield,
        customSubfield: v.customSubfield,
        title: titleInput.value,
        description: descInput.value,
        proof: proofInput.value,
        email: emailInput ? emailInput.value : "",
        author: authorInput.value,
        reference: refInput.value
      }));
      var now = new Date();
      var hh = String(now.getHours()).padStart(2, "0");
      var mm = String(now.getMinutes()).padStart(2, "0");
      draftState = { kind: "saved", time: hh + ":" + mm };
      renderDraftStatus();
    } catch (e) {
      draftState = { kind: "", time: "" };
      renderDraftStatus();
    }
  }

  function loadDraft() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        setPrimaryDiscipline("Mathematics");
        return;
      }
      var d = JSON.parse(raw);
      setPrimaryDiscipline(d.primary || "Mathematics", d.subfield);
      customInput.value = d.customSubfield || "";
      titleInput.value = d.title || "";
      descInput.value = d.description || "";
      proofInput.value = d.proof || "";
      if (emailInput) emailInput.value = d.email || "";
      authorInput.value = d.author || "";
      refInput.value = d.reference || "";
      draftState = { kind: "restored", time: "" };
      renderDraftStatus();
    } catch (e) {
      setPrimaryDiscipline("Mathematics");
    }
  }

  [titleInput, customInput, descInput, proofInput, emailInput, authorInput, refInput].forEach(function (el) {
    if (!el) return;
    el.addEventListener("input", function () {
      var fieldWrap = el.closest(".ink-field");
      if (fieldWrap && el.value.trim()) fieldWrap.removeAttribute("data-invalid");
      saveDraft();
      if (previewEnabled && (el === descInput || el === proofInput)) {
        updateMathPreviews();
      }
      if (!outputPanel.hidden) {
        refreshOutputPacket(false);
      }
    });
  });

  /* ---------- Sample & Clear ---------- */
  $("#btn-load-sample").addEventListener("click", function () {
    var sample = SAMPLE_DATA[lang] || SAMPLE_DATA.en;
    setPrimaryDiscipline(sample.primary, sample.subfield);
    customInput.value = sample.customSubfield;
    titleInput.value = sample.title;
    descInput.value = sample.description;
    proofInput.value = sample.proof;
    if (emailInput) emailInput.value = sample.email || "";
    authorInput.value = sample.author;
    refInput.value = sample.reference;
    uploadErrorEl.hidden = true;
    lastSendOutcome = null;
    renderSendOutcome();
    $all(".ink-field[data-invalid]", form).forEach(function (f) { f.removeAttribute("data-invalid"); });
    saveDraft();
    updateMathPreviews();
    if (!outputPanel.hidden) refreshOutputPacket(false);
    showToast(T().toastSample);
  });

  $("#btn-clear-form").addEventListener("click", function () {
    setPrimaryDiscipline("Mathematics");
    customInput.value = "";
    titleInput.value = "";
    descInput.value = "";
    proofInput.value = "";
    if (emailInput) emailInput.value = "";
    authorInput.value = "";
    refInput.value = "";
    uploadedFiles = [];
    fileInput.value = "";
    uploadErrorEl.hidden = true;
    lastSendOutcome = null;
    renderSendOutcome();
    renderFileList();
    $all(".ink-field[data-invalid]", form).forEach(function (f) { f.removeAttribute("data-invalid"); });
    outputPanel.hidden = true;
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    draftState = { kind: "cleared", time: "" };
    renderDraftStatus();
    updateMathPreviews();
    showToast(T().toastCleared);
  });

  /* ---------- Validation & Email Packet Generation ---------- */
  function validateForm(requireEmail) {
    var v = readFormValues();
    var firstBad = null;

    function check(fieldId, ok, focusEl) {
      var wrap = $(fieldId);
      if (!wrap) return;
      if (!ok) {
        wrap.setAttribute("data-invalid", "true");
        if (!firstBad) firstBad = focusEl;
      } else {
        wrap.removeAttribute("data-invalid");
      }
    }

    check("#field-title", v.title.length > 0, titleInput);
    check("#field-domain", !v.isCustomSubfield || v.customSubfield.length > 0, customInput);
    check("#field-description", v.description.length > 0, descInput);
    check("#field-proof", v.proof.length > 0 || v.files.length > 0, proofInput);
    if (requireEmail) {
      check("#field-email", EMAIL_RE.test(v.email), emailInput);
    } else if (v.email.length > 0) {
      check("#field-email", EMAIL_RE.test(v.email), emailInput);
    } else if ($("#field-email")) {
      $("#field-email").removeAttribute("data-invalid");
    }

    if (firstBad) {
      firstBad.focus();
      showToast(T().toastIncomplete);
      return false;
    }
    return true;
  }

  function buildEmailPacket(v) {
    var d = T();
    var today = new Date().toISOString().slice(0, 10);
    var subject = d.mailSubjectPrefix + " [" + v.primary + " / " + v.subfield + "] " + v.title;

    var lines = [
      d.mailGreeting,
      "",
      d.mailIntro,
      "",
      "======================================================================",
      d.mailSec1,
      "======================================================================",
      v.title,
      "",
      "======================================================================",
      d.mailSec2,
      "======================================================================",
      "- " + d.mailPrimary + ": " + v.primaryDisplay,
      "- " + d.mailSubfield + ": " + v.effectiveSubfield
    ];

    if (v.email || v.author || v.reference) {
      lines.push("");
      lines.push("----------------------------------------------------------------------");
      lines.push(d.mailContext);
      lines.push("----------------------------------------------------------------------");
      if (v.email) lines.push("- " + d.mailEmail + ": " + v.email);
      if (v.author) lines.push("- " + d.mailAuthor + ": " + v.author);
      if (v.reference) lines.push("- " + d.mailRef + ": " + v.reference);
    }

    lines.push(
      "",
      "======================================================================",
      d.mailSec3,
      "======================================================================",
      v.description,
      "",
      "======================================================================",
      d.mailSec4,
      "======================================================================"
    );

    if (v.files.length) {
      lines.push(d.mailAttachedFiles);
      v.files.forEach(function (f) {
        lines.push("  * " + f.name + " [" + f.kind + ", " + formatBytes(f.size) + "]");
      });
      if (v.proof) {
        lines.push("");
        lines.push(d.mailProofNotes);
        lines.push(v.proof);
      } else {
        lines.push("");
        lines.push(d.mailSeeAttachments);
      }
    } else {
      lines.push(v.proof);
    }

    lines.push(
      "",
      "----------------------------------------------------------------------",
      d.mailFooter + " (" + today + ")",
      "https://wangqy031216-cloud.github.io/turing-agent/request.html"
    );

    return {
      subject: subject,
      body: lines.join("\n")
    };
  }

  function refreshOutputPacket(scrollIntoView) {
    var v = readFormValues();
    generatedState = buildEmailPacket(v);
    outSubject.textContent = generatedState.subject;
    outBody.textContent = generatedState.body;
    charStats.textContent = generatedState.body.length.toLocaleString("en-US") + " chars";

    if (v.files.length) {
      attachReminder.hidden = false;
      attachReminderText.textContent = v.files.map(function (f) {
        return f.name + " (" + formatBytes(f.size) + ")";
      }).join(", ");
    } else {
      attachReminder.hidden = true;
      attachReminderText.textContent = "";
    }

    outputPanel.hidden = false;
    if (scrollIntoView) {
      outputPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function arrayBufferToBase64(buffer) {
    var bytes = new Uint8Array(buffer);
    var chunkSize = 32768;
    var parts = [];
    for (var i = 0; i < bytes.length; i += chunkSize) {
      var sub = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
      parts.push(String.fromCharCode.apply(null, sub));
    }
    return btoa(parts.join(""));
  }

  function readFileAsBase64(fileObj) {
    if (fileObj.arrayBuffer) {
      return fileObj.arrayBuffer().then(arrayBufferToBase64);
    }
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(arrayBufferToBase64(r.result)); };
      r.onerror = function () { reject(new Error("Could not read local file " + fileObj.name)); };
      r.readAsArrayBuffer(fileObj);
    });
  }

  function renderSendOutcome() {
    if (!sendResultPanel) return;
    if (!lastSendOutcome) {
      sendResultPanel.hidden = true;
      return;
    }
    var d = T();
    sendResultPanel.hidden = false;
    if (lastSendOutcome.ok) {
      sendResultPanel.removeAttribute("data-tone");
      sendResultTag.setAttribute("data-tone", "success");
      sendResultTag.textContent = d.sentTagOk;
      sendResultTitle.textContent = d.sentTitleOk;
      sendResultId.textContent = lastSendOutcome.id ? ("ID: " + lastSendOutcome.id) : "";
      sendResultDetail.textContent = d.sentDetailOk(lastSendOutcome.replyTo, lastSendOutcome.fileCount);
      if (toggleSentCopyBtn) toggleSentCopyBtn.hidden = false;
    } else {
      sendResultPanel.setAttribute("data-tone", "error");
      sendResultTag.setAttribute("data-tone", "error");
      sendResultTag.textContent = d.sentTagErr;
      sendResultTitle.textContent = d.sentTitleErr;
      sendResultId.textContent = "";
      sendResultDetail.textContent = d.sentDetailErrPrefix + (lastSendOutcome.errMsg || "Network error");
      if (toggleSentCopyBtn) toggleSentCopyBtn.hidden = true;
    }
  }

  if (toggleSentCopyBtn) {
    toggleSentCopyBtn.addEventListener("click", function () {
      if (outputPanel.hidden) {
        refreshOutputPacket(true);
      } else {
        outputPanel.hidden = true;
      }
    });
  }

  if (generateBtn) {
    generateBtn.addEventListener("click", function () {
      if (!validateForm(false)) return;
      refreshOutputPacket(true);
      showToast(T().toastGenerated);
    });
  }

  function sendPayloadViaXhr(blob, onProgress) {
    return new Promise(function (resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open("POST", MAILER_ENDPOINT, true);
      xhr.setRequestHeader("Content-Type", "application/octet-stream");
      if (xhr.upload && onProgress) {
        xhr.upload.onprogress = function (ev) {
          if (ev.lengthComputable && ev.total > 0) {
            onProgress(Math.min(99, Math.round((ev.loaded / ev.total) * 100)));
          }
        };
      }
      xhr.onload = function () {
        var resp = {};
        try { resp = JSON.parse(xhr.responseText || "{}"); } catch (e) {}
        if (xhr.status >= 200 && xhr.status < 300 && resp.ok) {
          resolve(resp);
        } else {
          reject(new Error(resp.error || ("HTTP " + xhr.status)));
        }
      };
      xhr.onerror = function () {
        reject(new Error("Network connection failed"));
      };
      xhr.send(blob);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (isSending) return;
    if (!validateForm(true)) return;

    var v = readFormValues();
    generatedState = buildEmailPacket(v);
    var d = T();
    isSending = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = d.btnSending;
    }
    if (generateBtn) generateBtn.disabled = true;

    Promise.all(v.files.map(function (entry) {
      return readFileAsBase64(entry.file).then(function (b64) {
        return { name: entry.name, size: entry.size, b64: b64 };
      });
    })).then(function (encodedFiles) {
      var meta = {
        subject: generatedState.subject,
        text: generatedState.body,
        replyTo: v.email,
        website: v.website || "",
        files: encodedFiles.map(function (ef) {
          return { name: ef.name, size: ef.size, b64Len: ef.b64.length };
        })
      };
      var blobParts = [JSON.stringify(meta) + "\n"];
      encodedFiles.forEach(function (ef) { blobParts.push(ef.b64); });
      var payloadBlob = new Blob(blobParts, { type: "application/octet-stream" });

      return sendPayloadViaXhr(payloadBlob, function (pct) {
        if (submitBtn) {
          submitBtn.textContent = T().btnSending + " (" + pct + "%)";
        }
      });
    }).then(function (resp) {
      lastSendOutcome = {
        ok: true,
        id: resp.id || "",
        replyTo: v.email,
        fileCount: v.files.length
      };
      outputPanel.hidden = true;
      renderSendOutcome();
      sendResultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      showToast(T().toastSentOk);
    }).catch(function (err) {
      lastSendOutcome = {
        ok: false,
        errMsg: (err && err.message) || "Failed to send"
      };
      renderSendOutcome();
      refreshOutputPacket(false);
      sendResultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      showToast(T().toastSendFail);
    }).then(function () {
      isSending = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = T().btnSubmit;
      }
      if (generateBtn) generateBtn.disabled = false;
    });
  });

  /* ---------- Copy & Download Handlers ---------- */
  $("#btn-copy-address").addEventListener("click", function () {
    copyToClipboard(RECIPIENT).then(function (ok) {
      showToast(ok ? T().toastCopiedAddr : T().toastCopyFail);
    });
  });

  $("#btn-copy-subject").addEventListener("click", function () {
    copyToClipboard(generatedState.subject).then(function (ok) {
      showToast(ok ? T().toastCopiedSubj : T().toastCopyFail);
    });
  });

  function handleCopyBody() {
    copyToClipboard(generatedState.body).then(function (ok) {
      showToast(ok ? T().toastCopiedBody : T().toastCopyFail);
    });
  }
  $("#btn-copy-body").addEventListener("click", handleCopyBody);
  $("#btn-copy-body-top").addEventListener("click", handleCopyBody);

  $("#btn-copy-all").addEventListener("click", function () {
    var packet = "To: " + RECIPIENT + "\nSubject: " + generatedState.subject + "\n\n" + generatedState.body;
    copyToClipboard(packet).then(function (ok) {
      showToast(ok ? T().toastCopiedAll : T().toastCopyFail);
    });
  });

  $("#btn-download-txt").addEventListener("click", function () {
    if (!generatedState.body) return;
    var packet = "To: " + RECIPIENT + "\nSubject: " + generatedState.subject + "\n\n" + generatedState.body + "\n";
    var blob = new Blob([packet], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    var slug = (titleInput.value.trim() || "verification-request")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "verification-request";
    a.href = url;
    a.download = "turing-agent-" + slug + ".txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast(T().toastDownloaded);
  });

  /* ---------- Initialize ---------- */
  loadDraft();
  applyLanguage(lang);
})();
