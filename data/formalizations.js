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
    { num: "4",     label: "Completed formalizations", label_zh: "已完成形式化",         sub: "Research papers & OpenAI Math", sub_zh: "前沿论文与 OpenAI Math" },
    { num: "~65k",  label: "Lines of verified Lean 4", label_zh: "已验证 Lean 4 代码量", sub: "Isolated Lake packages",        sub_zh: "独立可复现 Lake 工程" },
    { num: "199",   label: "Verified proof DAG nodes", label_zh: "已验证证明 DAG 节点",  sub: "Full trajectories & replays",   sub_zh: "含完整构建轨迹与回放" },
    { num: "0",     label: "Sorry or custom axioms",   label_zh: "sorry 或自定义公理",   sub: "Checked with --trust=0",        sub_zh: "经 --trust=0 独立核验", highlight: true }
  ],

  problems: [
    /* ------------------------------------------------------------------ */
    {
      slug: "qcsd-subexponential",
      badge: "QCSD",
      num: "QCSD",
      collection: "Research paper",
      title: "Conditional Subexponential Algorithm for General Binary QCSD",
      title_zh: "一般二元准循环伴随式译码（QCSD）的条件性亚指数算法",
      area: "Coding & complexity",
      area_zh: "编码与复杂性",
      status: "verified",
      toolchain: "Lean 4.35.0 · Mathlib + CSLib",
      trace: "qcsd-subexponential",
      liveDagTrace: "qcsd-subexponential",
      summary: "End-to-end formalization (~59,900 lines of Lean 4, 0 sorry) of deterministic subexponential-time, polynomial-space single-tape Turing machine algorithms for general two-block binary Quasi-Cyclic Syndrome Decoding across Exact, Separated, and Upper-bound weight regimes under exact Boolean tensor contraction.",
      summary_zh: "端到端完成约 5.99 万行零 sorry 的 Lean 4 形式化证明：在精确布尔张量网络缩并假设下，为精确总重、分块权重与权重上界三种一般二元双块准循环伴随式译码（QCSD）构建确定性亚指数时间、多项式空间的单带图灵机算法。",
      stats: [
        { k: "Proof DAG", k_zh: "证明 DAG", v: "40 / 40 proved", v_zh: "40 / 40 已证" },
        { k: "Lean 4 scale", k_zh: "Lean 4 规模", v: "59,862 lines", v_zh: "59,862 行" },
        { k: "Lean probes", k_zh: "Lean 探测", v: "435", v_zh: "435 次" },
        { k: "Kernel check", k_zh: "内核检验", v: "passed", v_zh: "通过" }
      ],
      intro: String.raw`Quasi-Cyclic Syndrome Decoding (QCSD) over the binary circulant quotient ring $R_n = \mathbb F_2[X]/(X^n - 1)$ underpins code-based post-quantum cryptography (including BIKE and HQC). Establishing fine-grained conditional upper bounds for general binary QCSD — without assuming primality or oddness of the block length $n$, invertibility of $h$, or random instances — requires reducing cyclic polynomial arithmetic and Hamming-weight constraints to bounded-degree Boolean tensor-network contraction and compiling the entire reduction down to explicit Turing machines.`,
      intro_zh: String.raw`二元循环商环 $R_n = \mathbb F_2[X]/(X^n - 1)$ 上的准循环伴随式译码（QCSD）是基于编码的后量子密码方案（如 BIKE 与 HQC）的核心安全性基石。在不假定分块长度 $n$ 为素数或奇数、不要求 $h$ 可逆、也不依赖随机实例假设的前提下，要为一般二元 QCSD 建立细粒度条件复杂度上界，必须将循环多项式算术与汉明权重约束归约为有界度布尔张量网络缩并，并将整套归约一直编译到底层显式单带图灵机。`,
      definition: String.raw`Given $n \ge 2$, ring elements $h, s \in R_n = \mathbb F_2[X]/(X^n - 1)$, and weight parameters ($t \le 2n$ for Exact/Upper-bound or $t_0, t_1 \le n$ for Separated), decide and witness error pairs $(e_0, e_1) \in R_n \times R_n$ satisfying $e_0 + h e_1 = s$ under Exact ($\operatorname{wt}(e_0)+\operatorname{wt}(e_1)=t$), Separated ($\operatorname{wt}(e_0)=t_0,\,\operatorname{wt}(e_1)=t_1$), or Upper-bound ($\operatorname{wt}(e_0)+\operatorname{wt}(e_1)\le t$) weight constraints. Hypothesis <code>QCSD_TC10</code> posits an exact non-negative integer contraction algorithm on loopless polynomial-circuit Boolean tensor networks of $S$ edges and maximum vertex degree $\Delta \le C_\Delta S^{3/4}$ running in deterministic time $2^{O(S/\sqrt{\log S})}$ and $\operatorname{poly}(S)$ space.`,
      definition_zh: String.raw`给定 $n \ge 2$、商环元素 $h, s \in R_n = \mathbb F_2[X]/(X^n - 1)$ 及权重参数（精确总重/权重上界情形给定 $t \le 2n$，分块权重情形给定 $t_0, t_1 \le n$），判定并构造满足伴随式方程 $e_0 + h e_1 = s$ 且符合精确总重（$\operatorname{wt}(e_0)+\operatorname{wt}(e_1)=t$）、分块权重（$\operatorname{wt}(e_0)=t_0,\,\operatorname{wt}(e_1)=t_1$）或权重上界（$\operatorname{wt}(e_0)+\operatorname{wt}(e_1)\le t$）约束的误差对 $(e_0, e_1) \in R_n \times R_n$。假设 <code>QCSD_TC10</code> 断言：对边数为 $S$、最大顶点度数 $\Delta \le C_\Delta S^{3/4}$ 的无自环多项式布尔电路张量网络，存在运行于确定性时间 $2^{O(S/\sqrt{\log S})}$ 与空间 $\operatorname{poly}(S)$ 的精确非负整数缩并计数算法。`,
      theorem: String.raw`Under the explicit Boolean tensor-network contraction hypothesis <code>QCSD_TC10</code>, all three general binary QCSD regimes — Exact (<code>QCSD_Correct</code>), Separated (<code>QCSD_CorrectSep</code>), and Upper-bound (<code>QCSD_CorrectLe</code>) — admit deterministic single-tape Turing machines (<code>QCSD_DetTM</code>) running in subexponential time $2^{O(n/\sqrt{\log n})}$ and polynomial space $\operatorname{poly}(n)$ for every $n \ge 2$, outputting both the exact solution count and a valid witness $(e_0, e_1)$ whenever the count is positive (<code>QCSD_main</code>).`,
      theorem_zh: String.raw`在显式布尔张量网络缩并假设 <code>QCSD_TC10</code> 下，一般二元 QCSD 的全部三种权重变体——精确总重（<code>QCSD_Correct</code>）、分块权重（<code>QCSD_CorrectSep</code>）与权重上界（<code>QCSD_CorrectLe</code>）——对任意 $n \ge 2$ 均存在运行于亚指数时间 $2^{O(n/\sqrt{\log n})}$ 与多项式空间 $\operatorname{poly}(n)$ 的确定性单带图灵机（<code>QCSD_DetTM</code>），能够精确输出解的个数，并在解存在时构造出合法的误差见证 $(e_0, e_1)$（主定理 <code>QCSD_main</code>）。`,
      existingTitle: "Formal modeling & architecture",
      existingTitle_zh: "形式化建模与模块架构",
      existing: String.raw`Built from scratch on top of Mathlib and CSLib across 17 Lean modules with no prior problem-specific Lean scaffolding. Core definitions in <code>QCSD/Defs.lean</code> formalize deterministic single-tape Turing machines (<code>QCSD_DetTM</code>, <code>QCSD_ComputesOnEncoded3</code>), well-formed Boolean circuits (<code>QCSD_BoolCircuit</code>), loopless undirected multigraph tensor networks with parallel-edge degree accounting (<code>QCSD_BoolTensorNetwork2</code>), exact contraction counts (<code>QCSD_contraction2</code>), and canonical bit-stream encodings (<code>QCSD_encodeNet2</code>).`,
      existing_zh: String.raw`在没有任何针对该问题的既有 Lean 代码框架的情况下，直接基于 Mathlib 与 CSLib 从零构建 17 个 Lean 模块。核心定义文件 <code>QCSD/Defs.lean</code> 完整形式化了确定性单带图灵机（<code>QCSD_DetTM</code>、<code>QCSD_ComputesOnEncoded3</code>）、良构布尔电路（<code>QCSD_BoolCircuit</code>）、计入重边度数的无自环无向多重图布尔张量网络（<code>QCSD_BoolTensorNetwork2</code>）、精确缩并计数（<code>QCSD_contraction2</code>）以及规范比特流编码（<code>QCSD_encodeNet2</code>）。`,
      process: [
        String.raw`<strong>Locking the main statement and tensor-contraction interface.</strong> The theorem-formalization stage formalized <code>QCSD_main</code> and <code>QCSD_TC10</code>, semantically auditing quantifier order, multigraph degree conventions (counting parallel bit-edges), and linear-overhead unary/binary instance encodings before locking the root target.`,
        String.raw`<strong>Two-layer radix-3 DFT in characteristic 2.</strong> Because $\mathbb F_2$ lacks odd roots of unity and $A = \mathbb F_2[Y]/(Y^{2J} + Y^J + 1)$ is not an integral domain, the proof constructs $\omega = Y^{3J/L} \in A$ for powers-of-$3$ parameters $J^2 \ge n$, $L = L_1 L_2 \mid 3J$, proves character-sum orthogonality $\sum_{j &lt; L} \omega^{qj} = 0$ ($0 &lt; q &lt; L$) and exact DFT inversion directly over $A$, and matches carryless block convolution to explicit Boolean circuits.`,
        String.raw`<strong>Unified 19-block Boolean tensor network &amp; padding invariance.</strong> Combining the two-layer cyclic convolution network with balanced binary ripple-carry weight trees yields explicit networks $N_{\mathrm{exact}}, N_{\mathrm{sep}}, N_{\mathrm{le}}$ with linear edge bounds $2n \le S \le 420n$, sublinear degree $\Delta \le 63 S^{3/4}$, exact solution-count bijections, and isolated-vertex padding invariance under <code>padNet W N</code>.`,
        String.raw`<strong>Register-machine bit-stream encoder &amp; uniform TM compiler.</strong> To establish computational uniformity rather than existential circuit families, a 6-primitive register-machine program (<code>RMProg</code>) parses instances and streams all 14 edge families and 19 gate-block payloads of <code>QCSD_encodeNet2 (padNet W N)</code>, and is compiled uniformly to a single-tape <code>QCSD_DetTM</code> with logarithmic register width.`,
        String.raw`<strong>2n-bit prefix-pinning recovery &amp; kernel audit.</strong> A monadic Turing machine loop queries the contraction oracle across at most $2n + 1$ adaptive prefix extensions to recover a satisfying witness $(e_0, e_1)$ whenever the root count is nonzero, closing the $2^{O(n/\sqrt{\log n})}$ time and $\operatorname{poly}(n)$ space bounds under Lean's standard axioms <code>[propext, Classical.choice, Quot.sound]</code>.`
      ],
      process_zh: [
        String.raw`<strong>锁定主命题与张量缩并接口。</strong>定理形式化阶段完成了 <code>QCSD_main</code> 与 <code>QCSD_TC10</code> 的形式化，在锁定根目标前对量词顺序、多重图度数约定（按并行比特边精确计度）以及线性开销的一元/二元实例编码进行了严格的语义核查。`,
        String.raw`<strong>特征 2 商环上的双层基-3 离散傅里叶变换（DFT）。</strong>由于 $\mathbb F_2$ 不含奇数次本原单位根，且分圆商环 $A = \mathbb F_2[Y]/(Y^{2J} + Y^J + 1)$ 不是整环，证明针对 $3$ 的幂参数 $J^2 \ge n$、$L = L_1 L_2 \mid 3J$ 在 $A$ 中显式构造 $\omega = Y^{3J/L}$，直接在非整环 $A$ 上证明特征和正交性 $\sum_{j &lt; L} \omega^{qj} = 0$（$0 &lt; q &lt; L$）与精确 DFT 逆变换，并将无进位分块卷积精确对接至显式布尔电路。`,
        String.raw`<strong>统一的 19 模块布尔张量网络与填充不变性。</strong>将双层循环卷积网络与平衡二叉树行波进位权重计数树拼装为显式张量网络 $N_{\mathrm{exact}}, N_{\mathrm{sep}}, N_{\mathrm{le}}$，证明其满足线性边数界 $2n \le S \le 420n$、亚线性度数界 $\Delta \le 63 S^{3/4}$、精确解计数双射，以及孤立顶点填充算子 <code>padNet W N</code> 下的缩并值不变性。`,
        String.raw`<strong>寄存器机比特流编码器与一致图灵机编译器。</strong>为确立算法的一致可计算性（而非仅存在非一致电路族），证明以 6 种原语的寄存器机程序（<code>RMProg</code>）解析输入实例并流式输出 <code>QCSD_encodeNet2 (padNet W N)</code> 的全部 14 类边族与 19 类门电路载荷，再以对数寄存器位宽将其一致编译为单带图灵机 <code>QCSD_DetTM</code>。`,
        String.raw`<strong>2n 比特前缀固定见证恢复与内核公理审计。</strong>单带图灵机主循环通过至多 $2n + 1$ 次自适应前缀扩展调用缩并计数子程序，在根计数非零时逐比特恢复合法见证 $(e_0, e_1)$，并在仅依赖 Lean 标准公理 <code>[propext, Classical.choice, Quot.sound]</code> 的前提下闭合 $2^{O(n/\sqrt{\log n})}$ 时间与 $\operatorname{poly}(n)$ 空间复杂度上界。`
      ],
      links: [
        { label: "Paper & problem (AI45Lab/Cryptography) ↗", label_zh: "原论文与问题 (AI45Lab/Cryptography) ↗", href: "https://github.com/AI45Lab/Cryptography" },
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
      summary_zh: "为非交换算术公式的多项式恒等式测试构造统一的确定性矩阵命中集并验证复杂度保证。",
      stats: [
        { k: "Proof DAG", k_zh: "证明 DAG", v: "9 nodes", v_zh: "9 个节点" },
        { k: "Lean probes", k_zh: "Lean 探测", v: "60", v_zh: "60 次" },
        { k: "Tool events", k_zh: "工具事件", v: "544", v_zh: "544 次" },
        { k: "Kernel check", k_zh: "内核检验", v: "passed", v_zh: "通过" }
      ],
      intro: String.raw`Polynomial identity testing asks whether an arithmetic formula computes the zero polynomial. For noncommutative formulas the order of multiplication matters, which makes identity testing harder. The central question is whether explicitly constructed matrices can detect <em>all</em> nonzero formulas within a size bound through one fixed matrix substitution.`,
      intro_zh: String.raw`多项式恒等式测试（PIT）旨在判定给定的算术公式是否恒等于零多项式。在非交换算术公式中，乘法顺序不可交换，使得恒等式测试显著更难。核心问题在于：能否通过一组显式构造的固定矩阵代入，一次性检出给定规模上限内的<em>所有</em>非零非交换公式？`,
      definition: String.raw`Given a prime $p$, a number of variables $n$ and a formula size bound $s$, construct matrices $(T_1,\ldots,T_n)\in\operatorname{Mat}_d(\mathbb F_p)^n$ such that, for every field $F$ of characteristic $p$ and every nonzero polynomial $f$ computed by a division-free noncommutative arithmetic formula of size at most $s$ over $F$,
\[ f(T_1,\ldots,T_n)\neq 0. \]`,
      definition_zh: String.raw`给定素数 $p$、变量个数 $n$ 与公式规模上界 $s$，构造矩阵组 $(T_1,\ldots,T_n)\in\operatorname{Mat}_d(\mathbb F_p)^n$，使得对任意特征为 $p$ 的域 $F$ 以及 $F$ 上任意由规模不超过 $s$ 的无除法非交换算术公式计算的非零多项式 $f$，均有
\[ f(T_1,\ldots,T_n)\neq 0. \]`,
      note: String.raw`The full positive-characteristic result requires a deterministic construction over $\mathbb F_p$ with $d=O(n^3s^6)$ in polynomial bit time, and extends to acyclic algebraic branching programs. The formalization examined here targets the corresponding <strong>characteristic-zero</strong> result, which uses an explicit rational matrix construction valid for every characteristic-zero coefficient field.`,
      note_zh: String.raw`完整的正特征结论需要在多项式比特时间内于 $\mathbb F_p$ 上给出 $d=O(n^3s^6)$ 的确定性构造，并推广至无环代数分支程序（ABP）。此处考察的形式化任务针对上游仓库对应的<strong>零特征（characteristic-zero）</strong>主定理：通过显式有理矩阵构造，一次性覆盖所有特征为零的系数域。`,
      theorem: String.raw`For any positive integers $n,s$ there is an explicitly constructed tuple of rational matrices $(T_1,\ldots,T_n)\in\operatorname{Mat}_d(\mathbb Q)^n$, where $d=1$ if $n=s=1$ and $d=2ns^2$ otherwise, such that for every field $F$ of characteristic zero and every nonzero polynomial $f$ computed by a division-free noncommutative arithmetic formula of size at most $s$ over $F$,
\[ f(T_1,\ldots,T_n)\neq 0. \]`,
      theorem_zh: String.raw`对任意正整数 $n,s$，存在显式构造的有理矩阵组 $(T_1,\ldots,T_n)\in\operatorname{Mat}_d(\mathbb Q)^n$（当 $n=s=1$ 时 $d=1$，否则 $d=2ns^2$），使得对任意特征为零的域 $F$ 及 $F$ 上任意由规模不超过 $s$ 的无除法非交换算术公式计算的非零多项式 $f$，均有
\[ f(T_1,\ldots,T_n)\neq 0. \]`,
      existing: String.raw`OpenAI's characteristic-zero formalization provides an explicit rational matrix generator and a uniform hitting theorem (<code>universal_hitting</code>), together with reusable results for formula representation and matrix evaluation. The argument through power-series independence, differential systems and vanishing-order bounds is encapsulated in that theorem; composing it under the target's quantifiers and dependent types was left open.`,
      existing_zh: String.raw`OpenAI 既有的零特征形式化库提供了显式有理矩阵生成器、内部统一命中定理（<code>universal_hitting</code>）以及公式表示与矩阵求值的若干基础引理。经由幂级数线性无关、微分方程组与消失阶上界的核心分析已封装在 <code>universal_hitting</code> 内部；但如何在外部主定理的量词结构、编码复杂度保证与依值矩阵索引类型下将其完整拼接闭环，仍悬而未决。`,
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
        String.raw`<strong>定位归约接口。</strong>起初直接调用 <code>complete_result</code> 与 <code>universal_hitting</code> 因命名空间不可见而报错。检索工程库后，Turing Agent 定位到桥接引理 <code>completeClaim_of_hitting</code>，将包含生成器输出、编码长度与比特复杂度保证的完整目标归约为显式有理矩阵组的统一命中性质。`,
        String.raw`<strong>果断放弃冗余规划。</strong>智能体最初尝试对标量、变量、加法与乘法做结构归纳：标量与单变量情形利用矩阵元 $(T_i)_{1,0}=1/i\neq 0$ 顺利闭合，但加法与乘法无法直接归纳通过。它随即拟定了涵盖幂级数无关性、无环线性表示、微分系统、消失阶上界、截断映射等 8 个子目标的拆解方案。`,
        String.raw`<strong>复用已封装定理。</strong>进一步审视库源码后，智能体发现 <code>universal_hitting</code> 已经完整封装了上述链路：状态数 $m\le 2s$ 的无环表示给出消失阶上界
\[ \operatorname{ord}_0(h_f) < (n-1)\binom{m}{2}+m \le 2ns^2, \]
结合 $f(T_1,\ldots,T_n)e_0=\pi_d(h_f)$ 即得矩阵求值非零。Turing Agent 随即放弃全部 8 个冗余子目标，改为直接复用该定理——没有任何废弃子规划进入最终证明树。`,
        String.raw`<strong>公式表示桥接。</strong>递归翻译函数 <code>toImplementation</code> 将目标公式 $f$ 映射为内部实现公式 $\widehat f$，保持规模 $\operatorname{size}(\widehat f)=\operatorname{gates}(f)$ 与单项式系数 $\operatorname{coeff}(\widehat f,w)=\operatorname{coefficient}(f,w)$ 一致，从而将规模上界与非零系数见证无损传递至 <code>universal_hitting</code>。`,
        String.raw`<strong>依值矩阵类型对齐。</strong>由于矩阵下标类型 <code>Fin d</code> 依赖维数表达式 $d$，反向回传求值结果时常规 <code>simp</code> 与 <code>rw</code> 因依值类型不匹配而失效。Turing Agent 改用 <code>convert</code> 显式暴露维数等式，配合 <code>congrArg Fin</code> 与等式消去对齐下标类型，结合求值保持与矩阵元一致性完成全部证明，并通过独立 Lean 内核检验与语义终审。`
      ],
      figure: {
        src: "assets/img/dag-116.webp",
        caption: "Simplified proof DAG for this problem.",
        caption_zh: "该题的简化证明依赖 DAG（虚线节点为探查既有库后主动放弃的 8 个初始子规划）。"
      },
      trace: "openai-math-116",
      links: [
        { label: "Original problem (openai/math) ↗", label_zh: "原问题目录 (openai/math) ↗", href: "https://github.com/openai/math/tree/main/preprints/Uniform-Matrix-Hitting-Points-in-Every-Positive-Characteristic-October-4-2026" },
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
      summary_zh: "解决 Friedgut–Kalai 超图阈值宽度猜想，将图性质阈值理论推广至一般一致超图，建立顶点置换对称性与布尔总影响力的定量关系。",
      stats: [
        { k: "Proof DAG", k_zh: "证明 DAG", v: "42 / 42 proved", v_zh: "42 / 42 已证" },
        { k: "Lean probes", k_zh: "Lean 探测", v: "485", v_zh: "485 次" },
        { k: "Tool events", k_zh: "工具事件", v: "5,162", v_zh: "5,162 次" },
        { k: "Kernel check", k_zh: "内核检验", v: "passed", v_zh: "通过" }
      ],
      intro: String.raw`When does a random graph develop a property, and how fast does the probability of that property change as edges become more likely? This problem extends the study of threshold phenomena from graphs to hypergraphs through the relationship between variance and total influence.`,
      intro_zh: String.raw`随机图在何时涌现出某种结构性质？随着边出现概率增大，该性质成立的概率跃迁有多快？本题通过刻画方差与总影响力之间的定量不等式，将经典的阈值现象理论从普通图完整推广至一般一致超图。`,
      definition: String.raw`An $r$-uniform hypergraph has exactly $r$ vertices in each hyperedge. Consider a random $r$-uniform hypergraph on $n$ vertices in which each possible hyperedge is present independently with probability $p$. The objects of interest are Boolean hypergraph properties $f$ invariant under vertex permutations. Write $\operatorname{Var}_p(f)$ for the variance of $f$ and $I_p(f)$ for its total influence — the sum over hyperedges of the probability that flipping that hyperedge changes $f$.`,
      definition_zh: String.raw`$r$-一致超图的每条超边恰好包含 $r$ 个顶点。考虑 $n$ 个顶点上的随机 $r$-一致超图，其中每条候选超边以概率 $p$ 独立出现。考察在任意顶点置换下保持不变的布尔超图性质 $f$：记 $\operatorname{Var}_p(f)$ 为 $f$ 的方差，$I_p(f)$ 为其总影响力——即遍历所有超边时，翻转单条超边导致 $f$ 取值改变的概率之和。`,
      theorem: String.raw`For every integer $r\geq 3$ there is a constant $C_r>0$, depending only on $r$, such that for all $n\geq r$, $p\in(0,1)$ and vertex-permutation-invariant Boolean hypergraph properties $f$,
\[ \operatorname{Var}_p(f) \leq \frac{C_r}{(\log n)^{r/(r-1)}}\, I_p(f). \]
No monotonicity assumption is needed; $I_p(f)$ carries no factor $p(1-p)$.`,
      theorem_zh: String.raw`对任意整数 $r\geq 3$，存在仅依赖于 $r$ 的常数 $C_r>0$，使得对所有 $n\geq r$、$p\in(0,1)$ 及满足顶点置换不变性的布尔 $r$-一致超图性质 $f$，均有
\[ \operatorname{Var}_p(f) \leq \frac{C_r}{(\log n)^{r/(r-1)}}\, I_p(f). \]
该结论无需单调性假设，且右侧 $I_p(f)$ 前不附带因子 $p(1-p)$。`,
      existing: String.raw`OpenAI's formalization establishes $\operatorname{Var}_p(f)\leq C\, I_p(f)$ and a threshold-width result for monotone <em>graph</em> properties, with reusable tools for Fourier analysis, influence, coordinate restriction and averaging. For $r$-uniform hypergraphs with $r\geq 3$ it provides the model, auxiliary lemmas and a framework for the target theorem, but leaves the end-to-end hypergraph reduction and asymptotic parameter assembly unfinished.`,
      existing_zh: String.raw`OpenAI 的既有形式化库完成了单调<em>图</em>性质（$r=2$）的 $\operatorname{Var}_p(f)\leq C\, I_p(f)$ 与阈值宽度定理，提供了有偏傅里叶分析、影响力、坐标限制与平均化的基础工具；对于 $r\geq 3$ 的 $r$-一致超图，上游仅给出了基础模型、部分辅助引理及目标定理声明，端到端超图归约与渐近参数拼装均未完成。`,
      process: [
        String.raw`<strong>Top-down regime split &amp; Fourier decomposition.</strong> Turing Agent first splits the root theorem into an asymptotic threshold witness <code>threshold_exists</code> ($N(r)$ ensuring $m=\lfloor\sqrt n\rfloor\ge r+1$, $rL(m-1)/(n-1)\le 1/2$, and $m^{-1/4}(\log n)^{r/(r-1)}\le 1$), a bounded-$n$ Parseval branch <code>small_case</code> ($\operatorname{Var}_p(f)\le I_p(f)/4$), and the main asymptotic regime <code>large_case</code>. Within <code>large_case</code>, <code>lc_fourier</code> separates non-empty Fourier weights around cutoff $L=(k/r)^{r/(r-1)}$ with $k=\sqrt{p(1-p)}\log m/64$ while <code>lc_tail</code> bounds the high-degree tail $\sum_{|S|&gt;L}\widehat f_p(S)^2 \le \frac{p(1-p)}{L}I_p(f)$ via biased Dirichlet identities.`,
        String.raw`<strong>Random block-support capture.</strong> On the low-degree side (<code>lc_low</code>), the proof averages over $m$-subsets $B\subseteq\operatorname{Fin} n$ and isolates <code>lc_low_captured_mass</code> into four parallel subgoals: block-edge incidence counting (<code>lc_cm_incidence</code>), uniform block-expectation normalization (<code>lc_cm_normalize</code>), a 5-lemma random sampling proof (<code>lc_cm_capture</code>) showing that every support $1\le |S|\le L$ meets a uniform $m$-block in between $1$ and $k$ free hyperedges with probability at least $1/2$, and the per-block conditional Fourier bound (<code>lc_cm_block</code>).`,
        String.raw`<strong>Hypercontractive restricted-mass bridge.</strong> Direct monolithic search on <code>lc_cm_block</code> stalled on nested subtype reindexing, so the coordinator salvaged checked sub-lemmas and decomposed the obligation into <code>pb55f41af_rep</code>, disjoint-sum restricted Fourier mass averaging <code>pb55f41af_mass</code>, and a per-configuration low-degree step <code>pb55f41af_perY_lowdeg</code> reducing each fixed-complement slice $f_{B,y}$ to its maximal free-edge influence.`,
        String.raw`<strong>Block-supported hyperedge orbits &amp; reindexing invariance.</strong> Because the upstream library only proved restricted orbit symmetry for 2-uniform graphs, Turing Agent split the remaining $r$-uniform orbit bound <code>pb55f41af_perY_orbit</code> into two leaf lemmas: constructing an explicit swap family of $\ge\lfloor\sqrt n\rfloor$ distinct block-meeting hyperedges in the $B$-supported permutation orbit (<code>pb55f41af_orb_fam</code>), and proving coordinate-reindexed influence invariance under permutations fixing $B^c$ pointwise (<code>pb55f41af_orb_infl</code>).`,
        String.raw`<strong>Cascade closure &amp; kernel verification.</strong> Once both orbit leaves closed, all seven pre-checked ancestor decompositions instantiated automatically up to <code>ProofTarget_186</code> with explicit constant $C_r = \max\bigl(2r+(192r)^{r/(r-1)},\, (\log N(r))^{r/(r-1)}/4\bigr)$. All <strong>41 auxiliary lemmas</strong> enter the final proof, passing exact export compilation, semantic fidelity review, and independent <code>--trust=0</code> Lean 4.35.0 kernel verification.`
      ],
      process_zh: [
        String.raw`<strong>自顶向下区间分治与傅里叶分解。</strong>Turing Agent 首先将根定理拆解为渐近阈值存在性 <code>threshold_exists</code>（选取 $N(r)$ 使 $m=\lfloor\sqrt n\rfloor\ge r+1$、$rL(m-1)/(n-1)\le 1/2$ 且 $m^{-1/4}(\log n)^{r/(r-1)}\le 1$）、有界规模 Parseval 分支 <code>small_case</code>（$\operatorname{Var}_p(f)\le I_p(f)/4$）以及主渐近区间 <code>large_case</code>。在 <code>large_case</code> 内，<code>lc_fourier</code> 围绕截断阶 $L=(k/r)^{r/(r-1)}$（其中 $k=\sqrt{p(1-p)}\log m/64$）分离非空傅里叶权重，<code>lc_tail</code> 利用有偏 Dirichlet 恒等式给出高阶尾界 $\sum_{|S|&gt;L}\widehat f_p(S)^2 \le \frac{p(1-p)}{L}I_p(f)$。`,
        String.raw`<strong>随机子块支撑集捕获。</strong>在低阶部分（<code>lc_low</code>），证明对所有 $m$ 元顶点子集 $B\subseteq\operatorname{Fin} n$ 取平均，并将核心捕获不等式 <code>lc_low_captured_mass</code> 拆分为四个并行子目标：子块超边关联计数（<code>lc_cm_incidence</code>）、均匀子块期望归一化（<code>lc_cm_normalize</code>）、由 5 条子引理组成的随机抽样证明（<code>lc_cm_capture</code>，证出任意规模 $1\le |S|\le L$ 的支撑集与随机 $m$-子块交于 $1$ 至 $k$ 条自由超边的概率至少为 $1/2$），以及单块条件傅里叶上界（<code>lc_cm_block</code>）。`,
        String.raw`<strong>超压缩限制质量桥接。</strong>针对 <code>lc_cm_block</code> 的直接搜索在嵌套子类型重标号处受阻后，协调器提取已通过检验的局部引理，将该证明义务拆解为表示转换 <code>pb55f41af_rep</code>、不交和限制傅里叶质量平均 <code>pb55f41af_mass</code>，以及逐配置低阶不等式 <code>pb55f41af_perY_lowdeg</code>，把每个固定外部构型切片 $f_{B,y}$ 归约为其自由超边的最大影响力。`,
        String.raw`<strong>块支撑超边置换轨道与重标号不变性。</strong>由于上游库仅证明了 $2$-一致图的限制轨道对称性，Turing Agent 将剩余的 $r$-一致超图轨道下界 <code>pb55f41af_perY_orbit</code> 拆分为两片底层叶引理：在支撑于 $B$ 的置换轨道中显式构造含至少 $\lfloor\sqrt n\rfloor$ 条互异交块超边的对换族（<code>pb55f41af_orb_fam</code>），并证明逐点固定 $B^c$ 的顶点置换下坐标重标号保持单边影响力不变（<code>pb55f41af_orb_infl</code>）。`,
        String.raw`<strong>级联闭合与独立内核检验。</strong>两片轨道叶节点证毕后，预先经蕴含检查的七层祖先拆解自动向上实例化，以显式常数 $C_r = \max\bigl(2r+(192r)^{r/(r-1)},\, (\log N(r))^{r/(r-1)}/4\bigr)$ 闭合 <code>ProofTarget_186</code>。全部 <strong>41 条辅助引理</strong>均进入最终证明树，通过精确导出编译、语义忠实性审查与 <code>--trust=0</code> 独立 Lean 4.35.0 内核验证。`
      ],
      figure: {
        src: "assets/img/dag-186.webp",
        caption: "Complete 42-node proof DAG. All 41 auxiliary lemmas are used in the final proof; bold borders mark bridging lemmas introduced by Turing Agent; purple <b>S</b> marks nodes audited by semantic review.",
        caption_zh: "完整的 42 节点证明依赖 DAG。全部 41 条辅助引理均进入最终证明；加粗边框代表 Turing Agent 自主引入的桥接引理，紫色 <b>S</b> 标记接受选择性语义审查的节点。"
      },
      trace: "openai-math-186-ds",
      links: [
        { label: "Original problem (openai/math) ↗", label_zh: "原问题目录 (openai/math) ↗", href: "https://github.com/openai/math/tree/main/preprints/A-uniform-influence-bound-for-hypergraph-properties-October-5-2026" },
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
      title_zh: "随机 3-SAT 命中时间的线性方差上界",
      area: "Random constraint satisfaction",
      area_zh: "随机约束满足",
      status: "verified",
      model: "DeepSeek-V4.1-Flash",
      trace: "openai-math-235",
      summary: "Establish the linear variance of random 3-SAT hitting times, sharpening the characterization of satisfiability threshold fluctuations.",
      summary_zh: "建立随机 3-SAT 首个不可满足命中时间的线性方差上界，精确刻画可满足性相变阈值附近的涨落幅度。",
      stats: [
        { k: "Proof DAG", k_zh: "证明 DAG", v: "108 verified", v_zh: "108 已验证" },
        { k: "Lean probes", k_zh: "Lean 探测", v: "625", v_zh: "625 次" },
        { k: "Tool events", k_zh: "工具事件", v: "2,302", v_zh: "2,302 次" },
        { k: "Kernel check", k_zh: "内核检验", v: "passed", v_zh: "通过" }
      ],
      intro: String.raw`In random satisfiability, adding clauses can turn a satisfiable formula into an unsatisfiable one. How much does the timing of this transition vary across random instances? Bounding these fluctuations tells us how tightly the transition is concentrated.`,
      intro_zh: String.raw`在随机可满足性过程中，逐条加入随机子句终将使原本可满足的布尔公式变为不可满足。不同随机实例发生这一相变的时刻波动有多大？严格约束该命中时间的方差，能够精确揭示相变集中的紧密程度。`,
      definition: String.raw`A 3-SAT clause is a disjunction of three literals on distinct variables; over $n\geq 3$ variables there are $8\binom{n}{3}$ clauses. Sample clauses $C_1,C_2,\ldots$ independently and uniformly (repetition allowed), let $F_m=C_1\land\cdots\land C_m$ with $F_0$ the satisfiable empty formula, and define the first unsatisfiability time
\[ H_n=\min\{m\geq 1 : F_m \text{ is unsatisfiable}\}. \]
Previous work gave $\operatorname{Var}(H_n)=O(n\log n)$; the goal is $O(n)$.`,
      definition_zh: String.raw`一条 3-SAT 子句是取自三个互异变量的三个文字的析取；在 $n\geq 3$ 个布尔变量上共有 $8\binom{n}{3}$ 条合法子句。独立均匀有放回地依次抽取子句 $C_1,C_2,\ldots$，令 $F_m=C_1\land\cdots\land C_m$（$F_0$ 为可满足空公式），定义首个不可满足命中时间
\[ H_n=\min\{m\geq 1 : F_m \text{ 不可满足}\}. \]
此前已知上界为 $\operatorname{Var}(H_n)=O(n\log n)$，本题目标是消去对数因子证出 $O(n)$。`,
      theorem: String.raw`There is a constant $C>0$, independent of $n$, such that $\operatorname{Var}(H_n)\leq Cn$ for all $n\geq 3$. Together with Wilson's separation theorem this gives $\operatorname{Var}(H_n)=\Theta(n)$.`,
      theorem_zh: String.raw`存在与 $n$ 无关的常数 $C>0$，使得对所有 $n\geq 3$ 均有 $\operatorname{Var}(H_n)\leq Cn$。结合 Wilson 下界分离定理即得精确渐近阶 $\operatorname{Var}(H_n)=\Theta(n)$。`,
      existing: String.raw`OpenAI's formalization defines the random $k$-SAT model and $H_{n,k}$, proving $\operatorname{Var}(H_{n,3})=O(n\log n)$ and $\operatorname{Var}(H_{n,k})=\Theta(n)$ for fixed $k\geq 4$, with coordinate-deletion inequalities, collision-case estimates, exponential tails and truncation-removal lemmas. Substantial components of the linear bound for $k=3$ remained unformalized.`,
      existing_zh: String.raw`OpenAI 的既有形式化库定义了随机 $k$-SAT 模型与命中时间 $H_{n,k}$，证出了 $\operatorname{Var}(H_{n,3})=O(n\log n)$ 以及固定 $k\geq 4$ 时的 $\operatorname{Var}(H_{n,k})=\Theta(n)$，并给出了坐标删除不等式、部分碰撞估计、指数尾界与去截断引理；但 $k=3$ 线性方差界所需的核心势函数漂移与二阶矩估计仍有大量关键环节尚未形式化。`,
      process: [
        String.raw`<strong>Reduction.</strong> After foundational results (clause counting, survival probabilities, moment identities, small cases, an explicit truncation error $120[2(7/8)^{10}]^n$), Turing Agent used the existing coordinate-deletion inequality: for $T=\min(H_n,10n)$ and deletion delays $D_i$, a uniform bound $\mathbb E[D_i^2]\leq C$ implies $\operatorname{Var}(T)\leq 10Cn$.`,
        String.raw`<strong>Removing the logarithm.</strong> It switched from survival-time estimates for assignment sets to potential-function drift, introducing $P_d(S)=\sum_{j&lt;d} q_j(S)$, where $q_j(S)$ is the probability that $j$ random 2-clauses eliminate every assignment in $S$. Nested averages broke rewriting, so filtering-exchange and averaging identities were proved separately, giving an $O(d^{3/2})$ cumulative bound by telescoping.`,
        String.raw`<strong>Collision-free case.</strong> Monotonicity of the potential extended the estimate to processes with deterministic filtering steps, controlled by the root-incidence count $Z$. With three independent root-variable tests:
\[ 2\bigl(C_0 d^{3/2}+Z\bigr)\bigl(23 d^{3/2}+Z\bigr)=O(d^3), \qquad d=\max(1,Z). \]`,
        String.raw`<strong>Collisions and moments.</strong> Single collisions (two root tests) and multiple collisions (truncation bound) were combined with lemmas for clause decomposition, resampling and averaging over the deleted coordinate, plus exponential, factorial and mixed moment bounds, giving $\mathbb E[D_i^2]=O(1)$ and $\operatorname{Var}(T)=O(n)$.`,
        String.raw`<strong>Back to $H_n$.</strong> Truncation removal $\operatorname{Var}(H_n)\leq 2\operatorname{Var}(T)+O(1)$, satisfiability-preserving bijections between clauses and clause tuples, and tail-sum/integral identities connect to the finite-counting statement. The proof contains <strong>108 verified auxiliary nodes</strong> and passes export compilation and Lean kernel verification.`
      ],
      process_zh: [
        String.raw`<strong>截断归约。</strong>在建立基础引理（子句计数、存活概率、矩恒等式、小规模边界及显式指数截断误差 $120[2(7/8)^{10}]^n$）后，Turing Agent 调用既有坐标删除不等式：对截断时间 $T=\min(H_n,10n)$ 与第 $i$ 步删除延迟 $D_i$，只需证出一致二阶矩上界 $\mathbb E[D_i^2]\leq C$，即可推出 $\operatorname{Var}(T)\leq 10Cn$。`,
        String.raw`<strong>势函数漂移消去对数因子。</strong>证明从直接估计赋值集存活时间转向势函数漂移分析，引入势函数 $P_d(S)=\sum_{j&lt;d} q_j(S)$，其中 $q_j(S)$ 为 $j$ 条随机 2-子句淘汰 $S$ 中全部满足赋值的概率。针对嵌套条件期望导致自动改写失效的问题，智能体将过滤交换与平均恒等式单独拆分为独立引理，通过裂项求和导出 $O(d^{3/2})$ 累积漂移上界。`,
        String.raw`<strong>无碰撞主情形。</strong>利用势函数单调性，将漂移估计推广至穿插确定性过滤步骤的混合过程，并以根变量关联子句计数 $Z$ 控制上界；结合三次独立根变量测试得到：
\[ 2\bigl(C_0 d^{3/2}+Z\bigr)\bigl(23 d^{3/2}+Z\bigr)=O(d^3), \qquad d=\max(1,Z). \]`,
        String.raw`<strong>变量碰撞与矩估计汇总。</strong>将单次碰撞（两次独立根变量测试）与多重碰撞（截断上界）同子句分解、重抽样与被删坐标平均引理相结合，辅以指数矩、阶乘矩与混合矩上界，闭合一致二阶矩估计 $\mathbb E[D_i^2]=O(1)$，从而得到 $\operatorname{Var}(T)=O(n)$。`,
        String.raw`<strong>去截断还原至 $H_n$。</strong>通过去截断不等式 $\operatorname{Var}(H_n)\leq 2\operatorname{Var}(T)+O(1)$、子句与有序文字三元组之间的保可满足双射，以及尾概率求和与积分恒等式对接至目标有限计数表述。完整证明共包含 <strong>108 个经验证的辅助节点</strong>，顺利通过导出编译与独立 Lean 内核验证。`
      ],
      figure: {
        src: "assets/img/dag-235.webp",
        caption: "Simplified proof DAG for the random 3-SAT hitting-time problem.",
        caption_zh: "随机 3-SAT 命中时间线性方差问题的简化证明依赖 DAG。"
      },
      links: [
        { label: "Original problem (openai/math) ↗", label_zh: "原问题目录 (openai/math) ↗", href: "https://github.com/openai/math/tree/main/preprints/Linear-Variance-of-the-Random-3-SAT-Hitting-Time-October-5-2026" },
        { label: "Lean 4 source on GitHub ↗", label_zh: "GitHub Lean 4 源码 ↗", href: "https://github.com/wangqy031216-cloud/turing-agent-formalizations/tree/main/problems/235-random-3sat" }
      ]
    }
  ]
};

// Backwards-compatible alias so legacy consumers reading TA.openai continue to work.
TA.openai = TA.formalizations;
