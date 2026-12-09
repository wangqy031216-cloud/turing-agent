/* =====================================================================
   Completed Formalizations Catalog — research papers and open frontier
   problems formally verified end-to-end in Lean 4 with Turing Agent.

   HOW TO ADD A FORMALIZATION: copy one object in `problems` and edit it.
   Only `slug`, `title`, `status` and `summary` are required; every other
   field is optional and its block is simply hidden when missing.

   - Text fields accept HTML. Math: $inline$ and \[display\] (KaTeX).
   - Use String.raw`...` for text with backslashes, and never write the
     two characters  $ {  next to each other inside it.
   - status: "verified" | "in-progress" | "open"
   - The page URL formalizations.html#<slug> opens that entry directly.
   - Optional `video: { src, poster, caption }` shows an animation above the figure.
   - Optional `liveDagTrace: "<run-id>"` renders the interactive SVG proof DAG
     inline when no static `figure` image is supplied.
   - Optional `trace: "<run-id>"` (an id from data/traces/index.js) adds a
     "Replay in Demos" button and a Demo badge in the list.
   ===================================================================== */
window.TA = window.TA || {};

TA.formalizations = {
  archiveUrl: "https://github.com/wangqy031216-cloud/turing-agent-formalizations",

  overviewStats: [
    { num: "4",     label: "Completed formalizations", label_zh: "已完成形式化",         sub: "Research papers & OpenAI Math", sub_zh: "研究论文与 OpenAI Math" },
    { num: "~65k",  label: "Lines of verified Lean 4", label_zh: "已验证 Lean 4 代码",   sub: "Isolated Lake packages",        sub_zh: "独立 Lake 工程" },
    { num: "199",   label: "Verified proof DAG nodes", label_zh: "已验证 DAG 节点",      sub: "Full trajectories & replays",   sub_zh: "附完整轨迹与回放" },
    { num: "0",     label: "Sorry or custom axioms",   label_zh: "sorry 或自定义公理",   sub: "Checked with --trust=0",        sub_zh: "使用 --trust=0 核验", highlight: true }
  ],

  problems: [
    /* ------------------------------------------------------------------ */
    {
      slug: "qcsd-subexponential",
      badge: "QCSD",
      num: "QCSD",
      collection: "Research paper",
      title: "Conditional Subexponential Algorithm for General Binary QCSD",
      title_zh: "一般二元准循环伴随式译码（QCSD）的条件亚指数算法",
      area: "Coding & complexity",
      area_zh: "编码与复杂性",
      status: "verified",
      toolchain: "Lean 4.35.0 · Mathlib + CSLib",
      trace: "qcsd-subexponential",
      liveDagTrace: "qcsd-subexponential",
      summary: "End-to-end formalization (~59,900 lines of Lean 4, 0 sorry) of deterministic subexponential-time, polynomial-space single-tape Turing machine algorithms for general two-block binary Quasi-Cyclic Syndrome Decoding across Exact, Separated, and Upper-bound weight regimes under exact Boolean tensor contraction.",
      summary_zh: "约 5.99 万行 Lean 4 代码（0 sorry），在精确布尔张量网络缩并假设下，为一般二元双块准循环伴随式译码（精确总重、分块权重与权重上界三种情形）构造并验证了确定性亚指数时间、多项式空间的单带图灵机算法。",
      stats: [
        { k: "Proof DAG", k_zh: "证明 DAG", v: "40 / 40 proved", v_zh: "40 / 40 已证" },
        { k: "Lean 4 scale", k_zh: "Lean 4 规模", v: "59,862 lines", v_zh: "59,862 行" },
        { k: "Lean probes", k_zh: "Lean 编译检查", v: "435", v_zh: "435 次" },
        { k: "Kernel check", k_zh: "内核检验", v: "passed", v_zh: "通过" }
      ],
      intro: String.raw`Quasi-Cyclic Syndrome Decoding (QCSD) over the binary circulant quotient ring $R_n = \mathbb F_2[X]/(X^n - 1)$ underpins code-based post-quantum cryptography (including BIKE and HQC). Establishing fine-grained conditional upper bounds for general binary QCSD — without assuming primality or oddness of the block length $n$, invertibility of $h$, or random instances — requires reducing cyclic polynomial arithmetic and Hamming-weight constraints to bounded-degree Boolean tensor-network contraction and compiling the entire reduction down to explicit Turing machines.`,
      intro_zh: String.raw`二元循环商环 $R_n = \mathbb F_2[X]/(X^n - 1)$ 上的准循环伴随式译码（QCSD）是 BIKE、HQC 等基于编码的后量子密码方案的安全性基础。在不假设分块长度 $n$ 为素数或奇数、不要求 $h$ 可逆、也不依赖随机实例的前提下，要给出一般二元 QCSD 的细粒度条件复杂度上界，需要把循环多项式算术和汉明权重约束归约为有界度布尔张量网络缩并，并将整套归约一直编译成显式的图灵机。`,
      definition: String.raw`Given $n \ge 2$, ring elements $h, s \in R_n = \mathbb F_2[X]/(X^n - 1)$, and weight parameters ($t \le 2n$ for Exact/Upper-bound or $t_0, t_1 \le n$ for Separated), decide and witness error pairs $(e_0, e_1) \in R_n \times R_n$ satisfying $e_0 + h e_1 = s$ under Exact ($\operatorname{wt}(e_0)+\operatorname{wt}(e_1)=t$), Separated ($\operatorname{wt}(e_0)=t_0,\,\operatorname{wt}(e_1)=t_1$), or Upper-bound ($\operatorname{wt}(e_0)+\operatorname{wt}(e_1)\le t$) weight constraints. Hypothesis <code>QCSD_TC10</code> posits an exact non-negative integer contraction algorithm on loopless polynomial-circuit Boolean tensor networks of $S$ edges and maximum vertex degree $\Delta \le C_\Delta S^{3/4}$ running in deterministic time $2^{O(S/\sqrt{\log S})}$ and $\operatorname{poly}(S)$ space.`,
      definition_zh: String.raw`给定 $n \ge 2$、商环元素 $h, s \in R_n = \mathbb F_2[X]/(X^n - 1)$ 及权重参数（精确总重与权重上界情形给定 $t \le 2n$，分块权重情形给定 $t_0, t_1 \le n$），判定并找出满足 $e_0 + h e_1 = s$ 且符合精确总重（$\operatorname{wt}(e_0)+\operatorname{wt}(e_1)=t$）、分块权重（$\operatorname{wt}(e_0)=t_0,\,\operatorname{wt}(e_1)=t_1$）或权重上界（$\operatorname{wt}(e_0)+\operatorname{wt}(e_1)\le t$）约束的误差对 $(e_0, e_1) \in R_n \times R_n$。假设 <code>QCSD_TC10</code> 假定：对边数为 $S$、最大顶点度数 $\Delta \le C_\Delta S^{3/4}$ 的无自环多项式布尔电路张量网络，存在确定性时间 $2^{O(S/\sqrt{\log S})}$、空间 $\operatorname{poly}(S)$ 的精确非负整数缩并计数算法。`,
      theorem: String.raw`Under the explicit Boolean tensor-network contraction hypothesis <code>QCSD_TC10</code>, all three general binary QCSD regimes — Exact (<code>QCSD_Correct</code>), Separated (<code>QCSD_CorrectSep</code>), and Upper-bound (<code>QCSD_CorrectLe</code>) — admit deterministic single-tape Turing machines (<code>QCSD_DetTM</code>) running in subexponential time $2^{O(n/\sqrt{\log n})}$ and polynomial space $\operatorname{poly}(n)$ for every $n \ge 2$, outputting both the exact solution count and a valid witness $(e_0, e_1)$ whenever the count is positive (<code>QCSD_main</code>).`,
      theorem_zh: String.raw`在布尔张量网络缩并假设 <code>QCSD_TC10</code> 下，一般二元 QCSD 的三种权重情形（精确总重 <code>QCSD_Correct</code>、分块权重 <code>QCSD_CorrectSep</code> 与权重上界 <code>QCSD_CorrectLe</code>）对所有 $n \ge 2$ 均存在运行时间为 $2^{O(n/\sqrt{\log n})}$、空间为 $\operatorname{poly}(n)$ 的确定性单带图灵机（<code>QCSD_DetTM</code>），能够输出精确解数，并在解数大于零时给出合法的见证 $(e_0, e_1)$（主定理 <code>QCSD_main</code>）。`,
      existingTitle: "Formal modeling & architecture",
      existingTitle_zh: "形式化建模与模块结构",
      existing: String.raw`Built from scratch on top of Mathlib and CSLib across 17 Lean modules with no prior problem-specific Lean scaffolding. Core definitions in <code>QCSD/Defs.lean</code> formalize deterministic single-tape Turing machines (<code>QCSD_DetTM</code>, <code>QCSD_ComputesOnEncoded3</code>), well-formed Boolean circuits (<code>QCSD_BoolCircuit</code>), loopless undirected multigraph tensor networks with parallel-edge degree accounting (<code>QCSD_BoolTensorNetwork2</code>), exact contraction counts (<code>QCSD_contraction2</code>), and canonical bit-stream encodings (<code>QCSD_encodeNet2</code>).`,
      existing_zh: String.raw`直接基于 Mathlib 与 CSLib 从零编写 17 个 Lean 模块，没有现成的题目专用代码框架。<code>QCSD/Defs.lean</code> 定义了确定性单带图灵机（<code>QCSD_DetTM</code>、<code>QCSD_ComputesOnEncoded3</code>）、良构布尔电路（<code>QCSD_BoolCircuit</code>）、按重边计度的无自环无向多重图布尔张量网络（<code>QCSD_BoolTensorNetwork2</code>）、精确缩并计数（<code>QCSD_contraction2</code>）以及规范比特流编码（<code>QCSD_encodeNet2</code>）。`,
      process: [
        String.raw`<strong>Locking the main statement and tensor-contraction interface.</strong> The theorem-formalization stage formalized <code>QCSD_main</code> and <code>QCSD_TC10</code>, semantically auditing quantifier order, multigraph degree conventions (counting parallel bit-edges), and linear-overhead unary/binary instance encodings before locking the root target.`,
        String.raw`<strong>Two-layer radix-3 DFT in characteristic 2.</strong> Because $\mathbb F_2$ lacks odd roots of unity and $A = \mathbb F_2[Y]/(Y^{2J} + Y^J + 1)$ is not an integral domain, the proof constructs $\omega = Y^{3J/L} \in A$ for powers-of-$3$ parameters $J^2 \ge n$, $L = L_1 L_2 \mid 3J$, proves character-sum orthogonality $\sum_{j &lt; L} \omega^{qj} = 0$ ($0 &lt; q &lt; L$) and exact DFT inversion directly over $A$, and matches carryless block convolution to explicit Boolean circuits.`,
        String.raw`<strong>Unified 19-block Boolean tensor network &amp; padding invariance.</strong> Combining the two-layer cyclic convolution network with balanced binary ripple-carry weight trees yields explicit networks $N_{\mathrm{exact}}, N_{\mathrm{sep}}, N_{\mathrm{le}}$ with linear edge bounds $2n \le S \le 420n$, sublinear degree $\Delta \le 63 S^{3/4}$, exact solution-count bijections, and isolated-vertex padding invariance under <code>padNet W N</code>.`,
        String.raw`<strong>Register-machine bit-stream encoder &amp; uniform TM compiler.</strong> To establish computational uniformity rather than existential circuit families, a 6-primitive register-machine program (<code>RMProg</code>) parses instances and streams all 14 edge families and 19 gate-block payloads of <code>QCSD_encodeNet2 (padNet W N)</code>, and is compiled uniformly to a single-tape <code>QCSD_DetTM</code> with logarithmic register width.`,
        String.raw`<strong>2n-bit prefix-pinning recovery &amp; kernel audit.</strong> A monadic Turing machine loop queries the contraction oracle across at most $2n + 1$ adaptive prefix extensions to recover a satisfying witness $(e_0, e_1)$ whenever the root count is nonzero, closing the $2^{O(n/\sqrt{\log n})}$ time and $\operatorname{poly}(n)$ space bounds under Lean's standard axioms <code>[propext, Classical.choice, Quot.sound]</code>.`
      ],
      process_zh: [
        String.raw`<strong>锁定主命题与张量缩并接口。</strong>定理形式化阶段写出 <code>QCSD_main</code> 与 <code>QCSD_TC10</code>，在锁定根目标前逐一核查了量词顺序、多重图度数约定（重边分别计入顶点度数）以及线性开销的一元/二元实例编码。`,
        String.raw`<strong>特征 2 商环上的双层基-3 DFT。</strong>由于 $\mathbb F_2$ 中没有奇数次单位根，且商环 $A = \mathbb F_2[Y]/(Y^{2J} + Y^J + 1)$ 不是整环，证明取 $3$ 的幂参数 $J^2 \ge n$、$L = L_1 L_2 \mid 3J$，在 $A$ 中构造 $\omega = Y^{3J/L}$，直接于非整环 $A$ 上证出特征和正交性 $\sum_{j &lt; L} \omega^{qj} = 0$（$0 &lt; q &lt; L$）与精确 DFT 逆变换，并把无进位分块卷积对应到显式布尔电路。`,
        String.raw`<strong>19 模块布尔张量网络与填充不变性。</strong>将双层循环卷积网络与平衡二叉树行波进位计重网络拼成显式张量网络 $N_{\mathrm{exact}}, N_{\mathrm{sep}}, N_{\mathrm{le}}$，证出线性边数界 $2n \le S \le 420n$、亚线性度数界 $\Delta \le 63 S^{3/4}$、解集计数双射，以及添加孤立顶点 <code>padNet W N</code> 后的缩并值不变性。`,
        String.raw`<strong>寄存器机编码器与一致图灵机编译器。</strong>为证明算法的一致可计算性（而非仅给出非一致电路族），用含 6 种基本指令的寄存器机程序（<code>RMProg</code>）解析输入并流式输出 <code>QCSD_encodeNet2 (padNet W N)</code> 的 14 类边族与 19 类门电路描述，寄存器位宽仅取对数级别，并统一编译为单带图灵机 <code>QCSD_DetTM</code>。`,
        String.raw`<strong>逐位固定前缀恢复误差解与公理检查。</strong>图灵机主循环通过至多 $2n + 1$ 次自适应前缀扩展调用缩并子程序，在总解数非零时逐位恢复满足条件的 $(e_0, e_1)$，仅依赖 Lean 标准公理 <code>[propext, Classical.choice, Quot.sound]</code> 完成 $2^{O(n/\sqrt{\log n})}$ 时间与 $\operatorname{poly}(n)$ 空间上界证明。`
      ],
      links: [
        { label: "Paper & problem (AI45Lab/Cryptography) ↗", label_zh: "原论文与题目 (AI45Lab/Cryptography) ↗", href: "https://github.com/AI45Lab/Cryptography" },
        { label: "Lean 4 source on GitHub ↗", label_zh: "GitHub Lean 4 源码 ↗", href: "https://github.com/wangqy031216-cloud/turing-agent-formalizations/tree/main/problems/qcsd-subexponential" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "matrix-hitting",
      badge: "#116-01",
      num: "116-01",
      collection: "OpenAI Math",
      title: "Uniform Matrix Hitting Points in Every Positive Characteristic",
      title_zh: "任意正特征域上的统一矩阵命中点",
      area: "Algebraic complexity",
      area_zh: "代数复杂性",
      status: "verified",
      model: "DeepSeek-V4-Pro",
      summary: "Construct a uniform deterministic matrix hitting set for noncommutative polynomial identity testing over fields of every positive characteristic.",
      summary_zh: "为非交换算术公式的多项式恒等式测试构造统一的确定性矩阵命中集。",
      stats: [
        { k: "Proof DAG", k_zh: "证明 DAG", v: "9 nodes", v_zh: "9 个节点" },
        { k: "Lean probes", k_zh: "Lean 编译检查", v: "60", v_zh: "60 次" },
        { k: "Tool events", k_zh: "工具调用", v: "544", v_zh: "544 次" },
        { k: "Kernel check", k_zh: "内核检验", v: "passed", v_zh: "通过" }
      ],
      intro: String.raw`Polynomial identity testing asks whether an arithmetic formula computes the zero polynomial. For noncommutative formulas the order of multiplication matters, which makes identity testing harder. The central question is whether explicitly constructed matrices can detect <em>all</em> nonzero formulas within a size bound through one fixed matrix substitution.`,
      intro_zh: String.raw`多项式恒等式测试（PIT）问的是一个算术公式算出的多项式是否恒为零。在非交换公式中，乘法不可交换，判定更困难。核心问题是：能否显式构造一组固定矩阵，只靠一次矩阵代入就检出给定规模上限内的<em>所有</em>非零非交换公式？`,
      definition: String.raw`Given a prime $p$, a number of variables $n$ and a formula size bound $s$, construct matrices $(T_1,\ldots,T_n)\in\operatorname{Mat}_d(\mathbb F_p)^n$ such that, for every field $F$ of characteristic $p$ and every nonzero polynomial $f$ computed by a division-free noncommutative arithmetic formula of size at most $s$ over $F$,
\[ f(T_1,\ldots,T_n)\neq 0. \]`,
      definition_zh: String.raw`给定素数 $p$、变量个数 $n$ 与公式规模上界 $s$，构造矩阵组 $(T_1,\ldots,T_n)\in\operatorname{Mat}_d(\mathbb F_p)^n$，使得对任意特征为 $p$ 的域 $F$ 以及 $F$ 上任意由规模不超过 $s$ 的无除法非交换算术公式计算的非零多项式 $f$，都有
\[ f(T_1,\ldots,T_n)\neq 0. \]`,
      note: String.raw`The full positive-characteristic result requires a deterministic construction over $\mathbb F_p$ with $d=O(n^3s^6)$ in polynomial bit time, and extends to acyclic algebraic branching programs. The formalization examined here targets the corresponding <strong>characteristic-zero</strong> result, which uses an explicit rational matrix construction valid for every characteristic-zero coefficient field.`,
      note_zh: String.raw`完整的正特征结果要求在多项式比特时间内于 $\mathbb F_p$ 上给出 $d=O(n^3s^6)$ 的确定性构造，并推广到无环代数分支程序。这里考察的形式化任务针对上游对应的<strong>零特征（characteristic-zero）</strong>结论，即用一组显式有理矩阵同时覆盖所有特征为零的系数域。`,
      theorem: String.raw`For any positive integers $n,s$ there is an explicitly constructed tuple of rational matrices $(T_1,\ldots,T_n)\in\operatorname{Mat}_d(\mathbb Q)^n$, where $d=1$ if $n=s=1$ and $d=2ns^2$ otherwise, such that for every field $F$ of characteristic zero and every nonzero polynomial $f$ computed by a division-free noncommutative arithmetic formula of size at most $s$ over $F$,
\[ f(T_1,\ldots,T_n)\neq 0. \]`,
      theorem_zh: String.raw`对任意正整数 $n,s$，存在显式构造的有理矩阵组 $(T_1,\ldots,T_n)\in\operatorname{Mat}_d(\mathbb Q)^n$（当 $n=s=1$ 时 $d=1$，否则 $d=2ns^2$），使得对任意特征为零的域 $F$ 及 $F$ 上任意由规模不超过 $s$ 的无除法非交换算术公式计算的非零多项式 $f$，都有
\[ f(T_1,\ldots,T_n)\neq 0. \]`,
      existing: String.raw`OpenAI's characteristic-zero formalization provides an explicit rational matrix generator and a uniform hitting theorem (<code>universal_hitting</code>), together with reusable results for formula representation and matrix evaluation. The argument through power-series independence, differential systems and vanishing-order bounds is encapsulated in that theorem; composing it under the target's quantifiers and dependent types was left open.`,
      existing_zh: String.raw`OpenAI 原有的零特征形式化代码已包含显式有理矩阵生成器和统一命中定理（<code>universal_hitting</code>），以及公式表示与矩阵求值的相关引理。幂级数线性无关、微分方程组与消失阶上界那套论证已经封在 <code>universal_hitting</code> 里，但在外部目标定理的量词和依值类型下把它们拼起来的部分尚未完成。`,
      process: [
        String.raw`<strong>Finding the right interface.</strong> Direct calls to <code>complete_result</code> and <code>universal_hitting</code> failed because the identifiers were not visible. After inspecting the library, Turing Agent found <code>completeClaim_of_hitting</code>, which reduces the full target to the uniform hitting property of the explicit rational matrices — including the generator's output, encoding and cost guarantees.`,
        String.raw`<strong>An abandoned plan.</strong> It first tried structural induction over scalars, variables, addition and multiplication. Scalars and variables closed (using the entry $(T_i)_{1,0}=1/i\neq 0$), but addition and multiplication did not. An eight-subgoal plan followed — power-series independence, acyclic linear representations, differential systems, vanishing-order bounds, truncation, dimension estimates, special cases, complexity.`,
        String.raw`<strong>Reusing the encapsulated argument.</strong> Inspection showed that <code>universal_hitting</code> already combines those dependencies: a formula with an acyclic representation of $m\le 2s$ states gives
\[ \operatorname{ord}_0(h_f) < (n-1)\binom{m}{2}+m \le 2ns^2, \]
and with $f(T_1,\ldots,T_n)e_0=\pi_d(h_f)$ this yields nonzero evaluation. Turing Agent reused it instead of re-proving the eight goals; none entered the final proof.`,
        String.raw`<strong>Bridging representations.</strong> The recursive translation <code>toImplementation</code> maps a target formula $f$ to $\widehat f$ with $\operatorname{size}(\widehat f)=\operatorname{gates}(f)$ and $\operatorname{coeff}(\widehat f,w)=\operatorname{coefficient}(f,w)$, so the size bound and the nonzero-coefficient witness transfer and <code>universal_hitting</code> applies.`,
        String.raw`<strong>Dependent types.</strong> Transferring back failed under <code>simp</code>/<code>rw</code> because matrix index types <code>Fin d</code> depend on the dimension. Turing Agent used <code>convert</code> to expose the equalities, <code>congrArg Fin</code> to align index types, and equality elimination; evaluation preservation and entry consistency finished the proof, which passed independent Lean kernel verification and the final fidelity review.`
      ],
      process_zh: [
        String.raw`<strong>找到合适的归约入口。</strong>直接调用 <code>complete_result</code> 和 <code>universal_hitting</code> 时因标识符不在当前作用域而报错。查阅库代码后，Turing Agent 找到了 <code>completeClaim_of_hitting</code>，把包含生成器输出、编码长度和复杂度上界的完整目标归约为显式有理矩阵组的统一命中性质。`,
        String.raw`<strong>被放弃的拆解计划。</strong>它先尝试对标量、变量、加法和乘法做结构归纳：标量和单变量利用矩阵元素 $(T_i)_{1,0}=1/i\neq 0$ 很快证完，但加法和乘法推不下去。于是它列出了包含幂级数无关性、无环线性表示、微分系统、消失阶上界、截断映射等 8 个子目标的计划。`,
        String.raw`<strong>直接复用已有定理。</strong>继续查看上游代码后发现，<code>universal_hitting</code> 已经把上述步骤串好了：状态数 $m\le 2s$ 的无环表示给出消失阶界
\[ \operatorname{ord}_0(h_f) < (n-1)\binom{m}{2}+m \le 2ns^2, \]
再结合 $f(T_1,\ldots,T_n)e_0=\pi_d(h_f)$ 就能推出求值非零。Turing Agent 随即改用该定理，无需重证那 8 个子目标，它们也都没有进入最终证明。`,
        String.raw`<strong>转换公式表示。</strong>递归翻译函数 <code>toImplementation</code> 将目标公式 $f$ 转为内部实现表示 $\widehat f$，保持 $\operatorname{size}(\widehat f)=\operatorname{gates}(f)$ 且 $\operatorname{coeff}(\widehat f,w)=\operatorname{coefficient}(f,w)$，把规模上界和非零系数条件传给 <code>universal_hitting</code>。`,
        String.raw`<strong>处理依值类型。</strong>把结果传回外部类型时，由于矩阵下标 <code>Fin d</code> 依赖维数表达式 $d$，直接用 <code>simp</code> 或 <code>rw</code> 会卡在依值类型不匹配上。Turing Agent 改用 <code>convert</code> 拆出维数等式，用 <code>congrArg Fin</code> 对齐下标类型并消去等式，配合求值保持与矩阵元一致性完成证明，通过了独立 Lean 内核检验与最终语义核查。`
      ],
      figure: {
        src: "assets/img/dag-116.webp",
        caption: "Simplified proof DAG for this problem.",
        caption_zh: "本题的简化证明 DAG（虚线框为查阅上游库后弃用的 8 个初始子目标）。"
      },
      trace: "openai-math-116",
      links: [
        { label: "Original problem (openai/math) ↗", label_zh: "原题链接 (openai/math) ↗", href: "https://github.com/openai/math/tree/main/preprints/Uniform-Matrix-Hitting-Points-in-Every-Positive-Characteristic-October-4-2026" },
        { label: "Lean 4 source on GitHub ↗", label_zh: "GitHub Lean 4 源码 ↗", href: "https://github.com/wangqy031216-cloud/turing-agent-formalizations/tree/main/problems/116-zero-characteristic" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "hypergraph-influence",
      badge: "#186-01",
      num: "186-01",
      collection: "OpenAI Math",
      title: "A Uniform Influence Bound for Hypergraph Properties",
      title_zh: "超图性质的一致影响力上界",
      area: "Probabilistic combinatorics",
      area_zh: "概率组合",
      status: "verified",
      toolchain: "Lean 4.35.0 · Mathlib + OAI",
      model: "DeepSeek-V4.1-Flash",
      summary: "Resolve the Friedgut–Kalai hypergraph threshold-width conjecture, extending the theory to general uniform hypergraphs and linking symmetry to Boolean influence.",
      summary_zh: "解决 Friedgut–Kalai 超图阈值宽度猜想，将图性质阈值理论推广到一般一致超图，建立顶点置换对称性与布尔总影响力的定量关系。",
      stats: [
        { k: "Proof DAG", k_zh: "证明 DAG", v: "42 / 42 proved", v_zh: "42 / 42 已证" },
        { k: "Lean probes", k_zh: "Lean 编译检查", v: "485", v_zh: "485 次" },
        { k: "Tool events", k_zh: "工具调用", v: "5,162", v_zh: "5,162 次" },
        { k: "Kernel check", k_zh: "内核检验", v: "passed", v_zh: "通过" }
      ],
      intro: String.raw`When does a random graph develop a property, and how fast does the probability of that property change as edges become more likely? This problem extends the study of threshold phenomena from graphs to hypergraphs through the relationship between variance and total influence.`,
      intro_zh: String.raw`随机图在什么时候开始具备某种性质？随着边出现的概率增大，该性质成立的概率上升得有多快？本题通过方差与总影响力之间的不等式，把阈值现象的分析从普通图推广到超图。`,
      definition: String.raw`An $r$-uniform hypergraph has exactly $r$ vertices in each hyperedge. Consider a random $r$-uniform hypergraph on $n$ vertices in which each possible hyperedge is present independently with probability $p$. The objects of interest are Boolean hypergraph properties $f$ invariant under vertex permutations. Write $\operatorname{Var}_p(f)$ for the variance of $f$ and $I_p(f)$ for its total influence — the sum over hyperedges of the probability that flipping that hyperedge changes $f$.`,
      definition_zh: String.raw`$r$-一致超图的每条超边恰好包含 $r$ 个顶点。考虑 $n$ 个顶点上的随机 $r$-一致超图，每条可能的超边以概率 $p$ 独立出现。考察在顶点置换下不变的布尔超图性质 $f$：记 $\operatorname{Var}_p(f)$ 为 $f$ 的方差，$I_p(f)$ 为其总影响力，即对所有超边求和，翻转该超边会改变 $f$ 取值的概率之和。`,
      theorem: String.raw`For every integer $r\geq 3$ there is a constant $C_r>0$, depending only on $r$, such that for all $n\geq r$, $p\in(0,1)$ and vertex-permutation-invariant Boolean hypergraph properties $f$,
\[ \operatorname{Var}_p(f) \leq \frac{C_r}{(\log n)^{r/(r-1)}}\, I_p(f). \]
No monotonicity assumption is needed; $I_p(f)$ carries no factor $p(1-p)$.`,
      theorem_zh: String.raw`对任意整数 $r\geq 3$，存在仅依赖于 $r$ 的常数 $C_r>0$，使得对所有 $n\geq r$、$p\in(0,1)$ 及满足顶点置换不变性的布尔 $r$-一致超图性质 $f$，都有
\[ \operatorname{Var}_p(f) \leq \frac{C_r}{(\log n)^{r/(r-1)}}\, I_p(f). \]
无需假设单调性，且 $I_p(f)$ 前不带因子 $p(1-p)$。`,
      existing: String.raw`OpenAI's formalization establishes $\operatorname{Var}_p(f)\leq C\, I_p(f)$ and a threshold-width result for monotone <em>graph</em> properties, with reusable tools for Fourier analysis, influence, coordinate restriction and averaging. For $r$-uniform hypergraphs with $r\geq 3$ it provides the model, auxiliary lemmas and a framework for the target theorem, but leaves the end-to-end hypergraph reduction and asymptotic parameter assembly unfinished.`,
      existing_zh: String.raw`OpenAI 原有代码证明了单调<em>图</em>性质（$r=2$）下的 $\operatorname{Var}_p(f)\leq C\, I_p(f)$ 和阈值宽度结论，并提供了傅里叶分析、影响力、坐标限制与平均化的工具；对于 $r\geq 3$ 的 $r$-一致超图，只给出了基本模型、部分辅助引理和主定理框架，超图归约主体和渐近参数拼装尚未完成。`,
      process: [
        String.raw`<strong>Top-down regime split &amp; Fourier decomposition.</strong> Turing Agent first splits the root theorem into an asymptotic threshold witness <code>threshold_exists</code> ($N(r)$ ensuring $m=\lfloor\sqrt n\rfloor\ge r+1$, $rL(m-1)/(n-1)\le 1/2$, and $m^{-1/4}(\log n)^{r/(r-1)}\le 1$), a bounded-$n$ Parseval branch <code>small_case</code> ($\operatorname{Var}_p(f)\le I_p(f)/4$), and the main asymptotic regime <code>large_case</code>. Within <code>large_case</code>, <code>lc_fourier</code> separates non-empty Fourier weights around cutoff $L=(k/r)^{r/(r-1)}$ with $k=\sqrt{p(1-p)}\log m/64$ while <code>lc_tail</code> bounds the high-degree tail $\sum_{|S|&gt;L}\widehat f_p(S)^2 \le \frac{p(1-p)}{L}I_p(f)$ via biased Dirichlet identities.`,
        String.raw`<strong>Random block-support capture.</strong> On the low-degree side (<code>lc_low</code>), the proof averages over $m$-subsets $B\subseteq\operatorname{Fin} n$ and isolates <code>lc_low_captured_mass</code> into four parallel subgoals: block-edge incidence counting (<code>lc_cm_incidence</code>), uniform block-expectation normalization (<code>lc_cm_normalize</code>), a 5-lemma random sampling proof (<code>lc_cm_capture</code>) showing that every support $1\le |S|\le L$ meets a uniform $m$-block in between $1$ and $k$ free hyperedges with probability at least $1/2$, and the per-block conditional Fourier bound (<code>lc_cm_block</code>).`,
        String.raw`<strong>Hypercontractive restricted-mass bridge.</strong> Direct monolithic search on <code>lc_cm_block</code> stalled on nested subtype reindexing, so the coordinator salvaged checked sub-lemmas and decomposed the obligation into <code>pb55f41af_rep</code>, disjoint-sum restricted Fourier mass averaging <code>pb55f41af_mass</code>, and a per-configuration low-degree step <code>pb55f41af_perY_lowdeg</code> reducing each fixed-complement slice $f_{B,y}$ to its maximal free-edge influence.`,
        String.raw`<strong>Block-supported hyperedge orbits &amp; reindexing invariance.</strong> Because the upstream library only proved restricted orbit symmetry for 2-uniform graphs, Turing Agent split the remaining $r$-uniform orbit bound <code>pb55f41af_perY_orbit</code> into two leaf lemmas: constructing an explicit swap family of $\ge\lfloor\sqrt n\rfloor$ distinct block-meeting hyperedges in the $B$-supported permutation orbit (<code>pb55f41af_orb_fam</code>), and proving coordinate-reindexed influence invariance under permutations fixing $B^c$ pointwise (<code>pb55f41af_orb_infl</code>).`,
        String.raw`<strong>Cascade closure &amp; kernel verification.</strong> Once both orbit leaves closed, all seven pre-checked ancestor decompositions instantiated automatically up to <code>ProofTarget_186</code> with explicit constant $C_r = \max\bigl(2r+(192r)^{r/(r-1)},\, (\log N(r))^{r/(r-1)}/4\bigr)$. All <strong>41 auxiliary lemmas</strong> enter the final proof, passing exact export compilation, semantic fidelity review, and independent <code>--trust=0</code> Lean 4.35.0 kernel verification.`
      ],
      process_zh: [
        String.raw`<strong>分情况归约与傅里叶分解。</strong>Turing Agent 先把主定理拆成三块：渐近阈值 <code>threshold_exists</code>（取 $N(r)$ 使 $m=\lfloor\sqrt n\rfloor\ge r+1$、$rL(m-1)/(n-1)\le 1/2$ 且 $m^{-1/4}(\log n)^{r/(r-1)}\le 1$）、小规模 Parseval 分支 <code>small_case</code>（$\operatorname{Var}_p(f)\le I_p(f)/4$）和主渐近情形 <code>large_case</code>。在 <code>large_case</code> 中，<code>lc_fourier</code> 以 $L=(k/r)^{r/(r-1)}$（$k=\sqrt{p(1-p)}\log m/64$）为截断阶拆分非空傅里叶权重，<code>lc_tail</code> 用有偏 Dirichlet 恒等式控制高阶尾部 $\sum_{|S|&gt;L}\widehat f_p(S)^2 \le \frac{p(1-p)}{L}I_p(f)$。`,
        String.raw`<strong>随机子块采样捕获。</strong>低阶部分（<code>lc_low</code>）对所有 $m$ 元顶点子集 $B\subseteq\operatorname{Fin} n$ 取平均，将 <code>lc_low_captured_mass</code> 拆为四个并行子目标：子块超边关联计数（<code>lc_cm_incidence</code>）、均匀子块期望归一化（<code>lc_cm_normalize</code>）、由 5 条引理组成的随机采样估计（<code>lc_cm_capture</code>，证明任意 $1\le |S|\le L$ 的支撑集与随机 $m$-子块交于 $1$ 到 $k$ 条自由超边的概率至少为 $1/2$），以及单块条件傅里叶上界（<code>lc_cm_block</code>）。`,
        String.raw`<strong>基于超收缩性的限制傅里叶权重估计。</strong>直接证明 <code>lc_cm_block</code> 时卡在嵌套子类型的坐标重标号上，协调器保留已通过检查的局部引理，把剩余目标拆成表示转换 <code>pb55f41af_rep</code>、不交和限制傅里叶权重取平均 <code>pb55f41af_mass</code> 与逐构型低阶估计 <code>pb55f41af_perY_lowdeg</code>，将每个固定外部构型切片 $f_{B,y}$ 归约为自由超边的最大影响力。`,
        String.raw`<strong>块支撑置换轨道与重标号不变性。</strong>上游库只证过 $2$-一致图的限制轨道对称性，Turing Agent 于是把 $r$-一致超图的轨道下界 <code>pb55f41af_perY_orbit</code> 拆成两条底层引理：在支撑于 $B$ 的置换轨道中构造至少 $\lfloor\sqrt n\rfloor$ 条与子块 $B$ 相交的不同超边（<code>pb55f41af_orb_fam</code>），再证明逐点固定 $B^c$ 的置换下坐标重标号不改变单边影响力（<code>pb55f41af_orb_infl</code>）。`,
        String.raw`<strong>逐层回代与内核检验。</strong>两条轨道叶节点证完后，先前已做过蕴含检查的七层父节点依次闭合，以显式常数 $C_r = \max\bigl(2r+(192r)^{r/(r-1)},\, (\log N(r))^{r/(r-1)}/4\bigr)$ 证出 <code>ProofTarget_186</code>。全部 <strong>41 条辅助引理</strong>均用入最终证明，通过导出编译、语义核查和 <code>--trust=0</code> 独立 Lean 4.35.0 内核检验。`
      ],
      figure: {
        src: "assets/img/dag-186.webp",
        caption: "Complete 42-node proof DAG. All 41 auxiliary lemmas are used in the final proof; bold borders mark bridging lemmas introduced by Turing Agent; purple <b>S</b> marks nodes audited by semantic review.",
        caption_zh: "完整的 42 节点证明 DAG。41 条辅助引理全部用于最终证明；粗边框为 Turing Agent 引入的桥接引理，紫色 <b>S</b> 为接受语义核查的节点。"
      },
      trace: "openai-math-186-ds",
      links: [
        { label: "Original problem (openai/math) ↗", label_zh: "原题链接 (openai/math) ↗", href: "https://github.com/openai/math/tree/main/preprints/A-uniform-influence-bound-for-hypergraph-properties-October-5-2026" },
        { label: "Lean 4 source on GitHub ↗", label_zh: "GitHub Lean 4 源码 ↗", href: "https://github.com/wangqy031216-cloud/turing-agent-formalizations/tree/main/problems/186-01" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "random-3sat",
      badge: "#235-02",
      num: "235-02",
      collection: "OpenAI Math",
      title: "Linear Variance of the Random 3-SAT Hitting Time",
      title_zh: "随机 3-SAT 命中时间的线性方差",
      area: "Random constraint satisfaction",
      area_zh: "随机约束满足",
      status: "verified",
      model: "DeepSeek-V4.1-Flash",
      trace: "openai-math-235",
      summary: "Establish the linear variance of random 3-SAT hitting times, sharpening the characterization of satisfiability threshold fluctuations.",
      summary_zh: "证明随机 3-SAT 首个不可满足命中时间的方差具有线性上界，刻画可满足性相变阈值附近的波动。",
      stats: [
        { k: "Proof DAG", k_zh: "证明 DAG", v: "108 verified", v_zh: "108 已验证" },
        { k: "Lean probes", k_zh: "Lean 编译检查", v: "625", v_zh: "625 次" },
        { k: "Tool events", k_zh: "工具调用", v: "2,302", v_zh: "2,302 次" },
        { k: "Kernel check", k_zh: "内核检验", v: "passed", v_zh: "通过" }
      ],
      intro: String.raw`In random satisfiability, adding clauses can turn a satisfiable formula into an unsatisfiable one. How much does the timing of this transition vary across random instances? Bounding these fluctuations tells us how tightly the transition is concentrated.`,
      intro_zh: String.raw`在随机可满足性问题中，不断加入随机子句，原本可满足的公式终会在某一步变为不可满足。不同随机实例发生这一转变的时刻相差多少？估计这一命中时间的方差，就能看出相变发生得有多集中。`,
      definition: String.raw`A 3-SAT clause is a disjunction of three literals on distinct variables; over $n\geq 3$ variables there are $8\binom{n}{3}$ clauses. Sample clauses $C_1,C_2,\ldots$ independently and uniformly (repetition allowed), let $F_m=C_1\land\cdots\land C_m$ with $F_0$ the satisfiable empty formula, and define the first unsatisfiability time
\[ H_n=\min\{m\geq 1 : F_m \text{ is unsatisfiable}\}. \]
Previous work gave $\operatorname{Var}(H_n)=O(n\log n)$; the goal is $O(n)$.`,
      definition_zh: String.raw`一条 3-SAT 子句是取自三个不同变量的三个文字的析取；在 $n\geq 3$ 个变量上共有 $8\binom{n}{3}$ 条子句。独立均匀有放回地抽取子句 $C_1,C_2,\ldots$，记 $F_m=C_1\land\cdots\land C_m$（$F_0$ 为可满足空公式），定义首次不可满足的时间
\[ H_n=\min\{m\geq 1 : F_m \text{ 不可满足}\}. \]
此前的结果给出 $\operatorname{Var}(H_n)=O(n\log n)$，本题目标是去掉对数因子证到 $O(n)$。`,
      theorem: String.raw`There is a constant $C>0$, independent of $n$, such that $\operatorname{Var}(H_n)\leq Cn$ for all $n\geq 3$. Together with Wilson's separation theorem this gives $\operatorname{Var}(H_n)=\Theta(n)$.`,
      theorem_zh: String.raw`存在与 $n$ 无关的常数 $C>0$，使得对所有 $n\geq 3$ 都有 $\operatorname{Var}(H_n)\leq Cn$。结合 Wilson 分离定理可得 $\operatorname{Var}(H_n)=\Theta(n)$。`,
      existing: String.raw`OpenAI's formalization defines the random $k$-SAT model and $H_{n,k}$, proving $\operatorname{Var}(H_{n,3})=O(n\log n)$ and $\operatorname{Var}(H_{n,k})=\Theta(n)$ for fixed $k\geq 4$, with coordinate-deletion inequalities, collision-case estimates, exponential tails and truncation-removal lemmas. Substantial components of the linear bound for $k=3$ remained unformalized.`,
      existing_zh: String.raw`OpenAI 原有代码定义了随机 $k$-SAT 模型和命中时间 $H_{n,k}$，证出了 $\operatorname{Var}(H_{n,3})=O(n\log n)$ 以及固定 $k\geq 4$ 时的 $\operatorname{Var}(H_{n,k})=\Theta(n)$，并带有坐标删除不等式、部分碰撞估计、指数尾界和去截断引理；但 $k=3$ 线性上界中的大部分主体证明尚未完成。`,
      process: [
        String.raw`<strong>Reduction.</strong> After foundational results (clause counting, survival probabilities, moment identities, small cases, an explicit truncation error $120[2(7/8)^{10}]^n$), Turing Agent used the existing coordinate-deletion inequality: for $T=\min(H_n,10n)$ and deletion delays $D_i$, a uniform bound $\mathbb E[D_i^2]\leq C$ implies $\operatorname{Var}(T)\leq 10Cn$.`,
        String.raw`<strong>Removing the logarithm.</strong> It switched from survival-time estimates for assignment sets to potential-function drift, introducing $P_d(S)=\sum_{j&lt;d} q_j(S)$, where $q_j(S)$ is the probability that $j$ random 2-clauses eliminate every assignment in $S$. Nested averages broke rewriting, so filtering-exchange and averaging identities were proved separately, giving an $O(d^{3/2})$ cumulative bound by telescoping.`,
        String.raw`<strong>Collision-free case.</strong> Monotonicity of the potential extended the estimate to processes with deterministic filtering steps, controlled by the root-incidence count $Z$. With three independent root-variable tests:
\[ 2\bigl(C_0 d^{3/2}+Z\bigr)\bigl(23 d^{3/2}+Z\bigr)=O(d^3), \qquad d=\max(1,Z). \]`,
        String.raw`<strong>Collisions and moments.</strong> Single collisions (two root tests) and multiple collisions (truncation bound) were combined with lemmas for clause decomposition, resampling and averaging over the deleted coordinate, plus exponential, factorial and mixed moment bounds, giving $\mathbb E[D_i^2]=O(1)$ and $\operatorname{Var}(T)=O(n)$.`,
        String.raw`<strong>Back to $H_n$.</strong> Truncation removal $\operatorname{Var}(H_n)\leq 2\operatorname{Var}(T)+O(1)$, satisfiability-preserving bijections between clauses and clause tuples, and tail-sum/integral identities connect to the finite-counting statement. The proof contains <strong>108 verified auxiliary nodes</strong> and passes export compilation and Lean kernel verification.`
      ],
      process_zh: [
        String.raw`<strong>截断归约。</strong>先补齐子句计数、存活概率、矩恒等式、小规模情形以及显式截断误差 $120[2(7/8)^{10}]^n$ 等基础引理，再利用库中已有的坐标删除不等式：对 $T=\min(H_n,10n)$ 和删除延迟 $D_i$，只要证出一致上界 $\mathbb E[D_i^2]\leq C$，就能得到 $\operatorname{Var}(T)\leq 10Cn$。`,
        String.raw`<strong>消去对数因子。</strong>放弃直接估计赋值集的存活时间，改用势函数漂移，定义 $P_d(S)=\sum_{j&lt;d} q_j(S)$，其中 $q_j(S)$ 是 $j$ 条随机 2-子句筛掉 $S$ 中所有满足赋值的概率。多层嵌套取平均会导致自动改写失败，智能体于是把过滤交换和平均恒等式拆出来单独证明，再通过裂项求和得到 $O(d^{3/2})$ 的累积上界。`,
        String.raw`<strong>无碰撞情形。</strong>利用势函数的单调性，把估计推广到带有确定性过滤步骤的过程，用根变量关联计数 $Z$ 控制上界。结合三次独立的根变量测试得到：
\[ 2\bigl(C_0 d^{3/2}+Z\bigr)\bigl(23 d^{3/2}+Z\bigr)=O(d^3), \qquad d=\max(1,Z). \]`,
        String.raw`<strong>碰撞情形与矩估计。</strong>把单次碰撞（两次根变量测试）和多次碰撞（直接用截断上界）与子句分解、重采样及被删坐标平均引理结合起来，配合指数矩、阶乘矩和混合矩估计，证出 $\mathbb E[D_i^2]=O(1)$，从而 $\operatorname{Var}(T)=O(n)$。`,
        String.raw`<strong>还原回 $H_n$。</strong>最后用去截断不等式 $\operatorname{Var}(H_n)\leq 2\operatorname{Var}(T)+O(1)$、子句与文字元组之间的保可满足双射，以及尾和与积分恒等式接回原定理的有限计数表述。整个证明包含 <strong>108 个已验证辅助节点</strong>，通过导出编译与 Lean 内核检验。`
      ],
      figure: {
        src: "assets/img/dag-235.webp",
        caption: "Simplified proof DAG for the random 3-SAT hitting-time problem.",
        caption_zh: "随机 3-SAT 命中时间问题的简化证明 DAG。"
      },
      links: [
        { label: "Original problem (openai/math) ↗", label_zh: "原题链接 (openai/math) ↗", href: "https://github.com/openai/math/tree/main/preprints/Linear-Variance-of-the-Random-3-SAT-Hitting-Time-October-5-2026" },
        { label: "Lean 4 source on GitHub ↗", label_zh: "GitHub Lean 4 源码 ↗", href: "https://github.com/wangqy031216-cloud/turing-agent-formalizations/tree/main/problems/235-random-3sat" }
      ]
    }
  ]
};

// Backwards-compatible alias so legacy consumers reading TA.openai continue to work.
TA.openai = TA.formalizations;
