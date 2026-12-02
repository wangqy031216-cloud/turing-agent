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
    { num: "4",     label: "Completed formalizations", sub: "Research papers & OpenAI Math" },
    { num: "~65k",  label: "Lines of verified Lean 4", sub: "Isolated Lake packages" },
    { num: "199",   label: "Verified proof DAG nodes", sub: "Full trajectories & replays" },
    { num: "0",     label: "Sorry or custom axioms",   sub: "Checked with --trust=0", highlight: true }
  ],

  problems: [
    /* ------------------------------------------------------------------ */
    {
      slug: "qcsd-subexponential",
      badge: "QCSD",
      num: "QCSD",
      collection: "Research paper",
      title: "Conditional Subexponential Algorithm for General Binary QCSD",
      area: "Coding & complexity",
      status: "verified",
      toolchain: "Lean 4.35.0 · Mathlib + CSLib",
      trace: "qcsd-subexponential",
      liveDagTrace: "qcsd-subexponential",
      summary: "End-to-end formalization (~59,900 lines of Lean 4, 0 sorry) of deterministic subexponential-time, polynomial-space single-tape Turing machine algorithms for general two-block binary Quasi-Cyclic Syndrome Decoding across Exact, Separated, and Upper-bound weight regimes under exact Boolean tensor contraction.",
      stats: [
        { k: "Proof DAG", v: "40 / 40 proved" },
        { k: "Lean 4 scale", v: "59,862 lines" },
        { k: "Lean probes", v: "435" },
        { k: "Kernel check", v: "passed" }
      ],
      intro: String.raw`Quasi-Cyclic Syndrome Decoding (QCSD) over the binary circulant quotient ring $R_n = \mathbb F_2[X]/(X^n - 1)$ underpins code-based post-quantum cryptography (including BIKE and HQC). Establishing fine-grained conditional upper bounds for general binary QCSD — without assuming primality or oddness of the block length $n$, invertibility of $h$, or random instances — requires reducing cyclic polynomial arithmetic and Hamming-weight constraints to bounded-degree Boolean tensor-network contraction and compiling the entire reduction down to explicit Turing machines.`,
      definition: String.raw`Given $n \ge 2$, ring elements $h, s \in R_n = \mathbb F_2[X]/(X^n - 1)$, and weight parameters ($t \le 2n$ for Exact/Upper-bound or $t_0, t_1 \le n$ for Separated), decide and witness error pairs $(e_0, e_1) \in R_n \times R_n$ satisfying $e_0 + h e_1 = s$ under Exact ($\operatorname{wt}(e_0)+\operatorname{wt}(e_1)=t$), Separated ($\operatorname{wt}(e_0)=t_0,\,\operatorname{wt}(e_1)=t_1$), or Upper-bound ($\operatorname{wt}(e_0)+\operatorname{wt}(e_1)\le t$) weight constraints. Hypothesis <code>QCSD_TC10</code> posits an exact non-negative integer contraction algorithm on loopless polynomial-circuit Boolean tensor networks of $S$ edges and maximum vertex degree $\Delta \le C_\Delta S^{3/4}$ running in deterministic time $2^{O(S/\sqrt{\log S})}$ and $\operatorname{poly}(S)$ space.`,
      theorem: String.raw`Under the explicit Boolean tensor-network contraction hypothesis <code>QCSD_TC10</code>, all three general binary QCSD regimes — Exact (<code>QCSD_Correct</code>), Separated (<code>QCSD_CorrectSep</code>), and Upper-bound (<code>QCSD_CorrectLe</code>) — admit deterministic single-tape Turing machines (<code>QCSD_DetTM</code>) running in subexponential time $2^{O(n/\sqrt{\log n})}$ and polynomial space $\operatorname{poly}(n)$ for every $n \ge 2$, outputting both the exact solution count and a valid witness $(e_0, e_1)$ whenever the count is positive (<code>QCSD_main</code>).`,
      existingTitle: "Formal modeling & architecture",
      existing: String.raw`Built from scratch on top of Mathlib and CSLib across 17 Lean modules with no prior problem-specific Lean scaffolding. Core definitions in <code>QCSD/Defs.lean</code> formalize deterministic single-tape Turing machines (<code>QCSD_DetTM</code>, <code>QCSD_ComputesOnEncoded3</code>), well-formed Boolean circuits (<code>QCSD_BoolCircuit</code>), loopless undirected multigraph tensor networks with parallel-edge degree accounting (<code>QCSD_BoolTensorNetwork2</code>), exact contraction counts (<code>QCSD_contraction2</code>), and canonical bit-stream encodings (<code>QCSD_encodeNet2</code>).`,
      process: [
        String.raw`<strong>Locking the main statement and tensor-contraction interface.</strong> The theorem-formalization stage formalized <code>QCSD_main</code> and <code>QCSD_TC10</code>, semantically auditing quantifier order, multigraph degree conventions (counting parallel bit-edges), and linear-overhead unary/binary instance encodings before locking the root target.`,
        String.raw`<strong>Two-layer radix-3 DFT in characteristic 2.</strong> Because $\mathbb F_2$ lacks odd roots of unity and $A = \mathbb F_2[Y]/(Y^{2J} + Y^J + 1)$ is not an integral domain, the proof constructs $\omega = Y^{3J/L} \in A$ for powers-of-$3$ parameters $J^2 \ge n$, $L = L_1 L_2 \mid 3J$, proves character-sum orthogonality $\sum_{j &lt; L} \omega^{qj} = 0$ ($0 &lt; q &lt; L$) and exact DFT inversion directly over $A$, and matches carryless block convolution to explicit Boolean circuits.`,
        String.raw`<strong>Unified 19-block Boolean tensor network &amp; padding invariance.</strong> Combining the two-layer cyclic convolution network with balanced binary ripple-carry weight trees yields explicit networks $N_{\mathrm{exact}}, N_{\mathrm{sep}}, N_{\mathrm{le}}$ with linear edge bounds $2n \le S \le 420n$, sublinear degree $\Delta \le 63 S^{3/4}$, exact solution-count bijections, and isolated-vertex padding invariance under <code>padNet W N</code>.`,
        String.raw`<strong>Register-machine bit-stream encoder &amp; uniform TM compiler.</strong> To establish computational uniformity rather than existential circuit families, a 6-primitive register-machine program (<code>RMProg</code>) parses instances and streams all 14 edge families and 19 gate-block payloads of <code>QCSD_encodeNet2 (padNet W N)</code>, and is compiled uniformly to a single-tape <code>QCSD_DetTM</code> with logarithmic register width.`,
        String.raw`<strong>2n-bit prefix-pinning recovery &amp; kernel audit.</strong> A monadic Turing machine loop queries the contraction oracle across at most $2n + 1$ adaptive prefix extensions to recover a satisfying witness $(e_0, e_1)$ whenever the root count is nonzero, closing the $2^{O(n/\sqrt{\log n})}$ time and $\operatorname{poly}(n)$ space bounds under Lean's standard axioms <code>[propext, Classical.choice, Quot.sound]</code>.`
      ],
      links: [
        { label: "Paper & problem (AI45Lab/Cryptography) ↗", href: "https://github.com/AI45Lab/Cryptography" },
        { label: "Lean 4 source on GitHub ↗", href: "https://github.com/wangqy031216-cloud/turing-agent-formalizations/tree/main/problems/qcsd-subexponential" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "matrix-hitting",
      badge: "#116-01",
      num: "116-01",
      collection: "OpenAI Math",
      title: "Uniform Matrix Hitting Points in Every Positive Characteristic",
      area: "Algebraic complexity",
      status: "verified",
      model: "DeepSeek-V4-Pro",
      summary: "Construct a uniform deterministic matrix hitting set for noncommutative polynomial identity testing over fields of every positive characteristic.",
      stats: [
        { k: "Proof DAG", v: "9 nodes" },
        { k: "Lean probes", v: "60" },
        { k: "Tool events", v: "544" },
        { k: "Kernel check", v: "passed" }
      ],
      intro: String.raw`Polynomial identity testing asks whether an arithmetic formula computes the zero polynomial. For noncommutative formulas the order of multiplication matters, which makes identity testing harder. The central question is whether explicitly constructed matrices can detect <em>all</em> nonzero formulas within a size bound through one fixed matrix substitution.`,
      definition: String.raw`Given a prime $p$, a number of variables $n$ and a formula size bound $s$, construct matrices $(T_1,\ldots,T_n)\in\operatorname{Mat}_d(\mathbb F_p)^n$ such that, for every field $F$ of characteristic $p$ and every nonzero polynomial $f$ computed by a division-free noncommutative arithmetic formula of size at most $s$ over $F$,
\[ f(T_1,\ldots,T_n)\neq 0. \]`,
      note: String.raw`The full positive-characteristic result requires a deterministic construction over $\mathbb F_p$ with $d=O(n^3s^6)$ in polynomial bit time, and extends to acyclic algebraic branching programs. The formalization examined here targets the corresponding <strong>characteristic-zero</strong> result, which uses an explicit rational matrix construction valid for every characteristic-zero coefficient field.`,
      theorem: String.raw`For any positive integers $n,s$ there is an explicitly constructed tuple of rational matrices $(T_1,\ldots,T_n)\in\operatorname{Mat}_d(\mathbb Q)^n$, where $d=1$ if $n=s=1$ and $d=2ns^2$ otherwise, such that for every field $F$ of characteristic zero and every nonzero polynomial $f$ computed by a division-free noncommutative arithmetic formula of size at most $s$ over $F$,
\[ f(T_1,\ldots,T_n)\neq 0. \]`,
      existing: String.raw`OpenAI's characteristic-zero formalization provides an explicit rational matrix generator and a uniform hitting theorem (<code>universal_hitting</code>), together with reusable results for formula representation and matrix evaluation. The argument through power-series independence, differential systems and vanishing-order bounds is encapsulated in that theorem; composing it under the target's quantifiers and dependent types was left open.`,
      process: [
        String.raw`<strong>Finding the right interface.</strong> Direct calls to <code>complete_result</code> and <code>universal_hitting</code> failed because the identifiers were not visible. After inspecting the library, Turing Agent found <code>completeClaim_of_hitting</code>, which reduces the full target to the uniform hitting property of the explicit rational matrices — including the generator's output, encoding and cost guarantees.`,
        String.raw`<strong>An abandoned plan.</strong> It first tried structural induction over scalars, variables, addition and multiplication. Scalars and variables closed (using the entry $(T_i)_{1,0}=1/i\neq 0$), but addition and multiplication did not. An eight-subgoal plan followed — power-series independence, acyclic linear representations, differential systems, vanishing-order bounds, truncation, dimension estimates, special cases, complexity.`,
        String.raw`<strong>Reusing the encapsulated argument.</strong> Inspection showed that <code>universal_hitting</code> already combines those dependencies: a formula with an acyclic representation of $m\le 2s$ states gives
\[ \operatorname{ord}_0(h_f) < (n-1)\binom{m}{2}+m \le 2ns^2, \]
and with $f(T_1,\ldots,T_n)e_0=\pi_d(h_f)$ this yields nonzero evaluation. Turing Agent reused it instead of re-proving the eight goals; none entered the final proof.`,
        String.raw`<strong>Bridging representations.</strong> The recursive translation <code>toImplementation</code> maps a target formula $f$ to $\widehat f$ with $\operatorname{size}(\widehat f)=\operatorname{gates}(f)$ and $\operatorname{coeff}(\widehat f,w)=\operatorname{coefficient}(f,w)$, so the size bound and the nonzero-coefficient witness transfer and <code>universal_hitting</code> applies.`,
        String.raw`<strong>Dependent types.</strong> Transferring back failed under <code>simp</code>/<code>rw</code> because matrix index types <code>Fin d</code> depend on the dimension. Turing Agent used <code>convert</code> to expose the equalities, <code>congrArg Fin</code> to align index types, and equality elimination; evaluation preservation and entry consistency finished the proof, which passed independent Lean kernel verification and the final fidelity review.`
      ],
      figure: { src: "assets/img/dag-116.webp", caption: "Simplified proof DAG for this problem." },
      trace: "openai-math-116",
      links: [
        { label: "Original problem (openai/math) ↗", href: "https://github.com/openai/math/tree/main/preprints/Uniform-Matrix-Hitting-Points-in-Every-Positive-Characteristic-October-4-2026" },
        { label: "Lean 4 source on GitHub ↗", href: "https://github.com/wangqy031216-cloud/turing-agent-formalizations/tree/main/problems/116-zero-characteristic" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "hypergraph-influence",
      badge: "#186-01",
      num: "186-01",
      collection: "OpenAI Math",
      title: "A Uniform Influence Bound for Hypergraph Properties",
      area: "Probabilistic combinatorics",
      status: "verified",
      toolchain: "Lean 4.35.0 · Mathlib + OAI",
      model: "DeepSeek-V4.1-Flash",
      summary: "Resolve the Friedgut–Kalai hypergraph threshold-width conjecture, extending the theory to general uniform hypergraphs and linking symmetry to Boolean influence.",
      stats: [
        { k: "Proof DAG", v: "42 / 42 proved" },
        { k: "Lean probes", v: "485" },
        { k: "Tool events", v: "5,162" },
        { k: "Kernel check", v: "passed" }
      ],
      intro: String.raw`When does a random graph develop a property, and how fast does the probability of that property change as edges become more likely? This problem extends the study of threshold phenomena from graphs to hypergraphs through the relationship between variance and total influence.`,
      definition: String.raw`An $r$-uniform hypergraph has exactly $r$ vertices in each hyperedge. Consider a random $r$-uniform hypergraph on $n$ vertices in which each possible hyperedge is present independently with probability $p$. The objects of interest are Boolean hypergraph properties $f$ invariant under vertex permutations. Write $\operatorname{Var}_p(f)$ for the variance of $f$ and $I_p(f)$ for its total influence — the sum over hyperedges of the probability that flipping that hyperedge changes $f$.`,
      theorem: String.raw`For every integer $r\geq 3$ there is a constant $C_r>0$, depending only on $r$, such that for all $n\geq r$, $p\in(0,1)$ and vertex-permutation-invariant Boolean hypergraph properties $f$,
\[ \operatorname{Var}_p(f) \leq \frac{C_r}{(\log n)^{r/(r-1)}}\, I_p(f). \]
No monotonicity assumption is needed; $I_p(f)$ carries no factor $p(1-p)$.`,
      existing: String.raw`OpenAI's formalization establishes $\operatorname{Var}_p(f)\leq C\, I_p(f)$ and a threshold-width result for monotone <em>graph</em> properties, with reusable tools for Fourier analysis, influence, coordinate restriction and averaging. For $r$-uniform hypergraphs with $r\geq 3$ it provides the model, auxiliary lemmas and a framework for the target theorem, but leaves the end-to-end hypergraph reduction and asymptotic parameter assembly unfinished.`,
      process: [
        String.raw`<strong>Top-down regime split &amp; Fourier decomposition.</strong> Turing Agent first splits the root theorem into an asymptotic threshold witness <code>threshold_exists</code> ($N(r)$ ensuring $m=\lfloor\sqrt n\rfloor\ge r+1$, $rL(m-1)/(n-1)\le 1/2$, and $m^{-1/4}(\log n)^{r/(r-1)}\le 1$), a bounded-$n$ Parseval branch <code>small_case</code> ($\operatorname{Var}_p(f)\le I_p(f)/4$), and the main asymptotic regime <code>large_case</code>. Within <code>large_case</code>, <code>lc_fourier</code> separates non-empty Fourier weights around cutoff $L=(k/r)^{r/(r-1)}$ with $k=\sqrt{p(1-p)}\log m/64$ while <code>lc_tail</code> bounds the high-degree tail $\sum_{|S|&gt;L}\widehat f_p(S)^2 \le \frac{p(1-p)}{L}I_p(f)$ via biased Dirichlet identities.`,
        String.raw`<strong>Random block-support capture.</strong> On the low-degree side (<code>lc_low</code>), the proof averages over $m$-subsets $B\subseteq\operatorname{Fin} n$ and isolates <code>lc_low_captured_mass</code> into four parallel subgoals: block-edge incidence counting (<code>lc_cm_incidence</code>), uniform block-expectation normalization (<code>lc_cm_normalize</code>), a 5-lemma random sampling proof (<code>lc_cm_capture</code>) showing that every support $1\le |S|\le L$ meets a uniform $m$-block in between $1$ and $k$ free hyperedges with probability at least $1/2$, and the per-block conditional Fourier bound (<code>lc_cm_block</code>).`,
        String.raw`<strong>Hypercontractive restricted-mass bridge.</strong> Direct monolithic search on <code>lc_cm_block</code> stalled on nested subtype reindexing, so the coordinator salvaged checked sub-lemmas and decomposed the obligation into <code>pb55f41af_rep</code>, disjoint-sum restricted Fourier mass averaging <code>pb55f41af_mass</code>, and a per-configuration low-degree step <code>pb55f41af_perY_lowdeg</code> reducing each fixed-complement slice $f_{B,y}$ to its maximal free-edge influence.`,
        String.raw`<strong>Block-supported hyperedge orbits &amp; reindexing invariance.</strong> Because the upstream library only proved restricted orbit symmetry for 2-uniform graphs, Turing Agent split the remaining $r$-uniform orbit bound <code>pb55f41af_perY_orbit</code> into two leaf lemmas: constructing an explicit swap family of $\ge\lfloor\sqrt n\rfloor$ distinct block-meeting hyperedges in the $B$-supported permutation orbit (<code>pb55f41af_orb_fam</code>), and proving coordinate-reindexed influence invariance under permutations fixing $B^c$ pointwise (<code>pb55f41af_orb_infl</code>).`,
        String.raw`<strong>Cascade closure &amp; kernel verification.</strong> Once both orbit leaves closed, all seven pre-checked ancestor decompositions instantiated automatically up to <code>ProofTarget_186</code> with explicit constant $C_r = \max\bigl(2r+(192r)^{r/(r-1)},\, (\log N(r))^{r/(r-1)}/4\bigr)$. All <strong>41 auxiliary lemmas</strong> enter the final proof, passing exact export compilation, semantic fidelity review, and independent <code>--trust=0</code> Lean 4.35.0 kernel verification.`
      ],
      figure: { src: "assets/img/dag-186.webp", caption: "Complete 42-node proof DAG. All 41 auxiliary lemmas are used in the final proof; bold borders mark bridging lemmas introduced by Turing Agent; purple <b>S</b> marks nodes audited by semantic review." },
      trace: "openai-math-186-ds",
      links: [
        { label: "Original problem (openai/math) ↗", href: "https://github.com/openai/math/tree/main/preprints/A-uniform-influence-bound-for-hypergraph-properties-October-5-2026" },
        { label: "Lean 4 source on GitHub ↗", href: "https://github.com/wangqy031216-cloud/turing-agent-formalizations/tree/main/problems/186-01" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "random-3sat",
      badge: "#235-02",
      num: "235-02",
      collection: "OpenAI Math",
      title: "Linear Variance of the Random 3-SAT Hitting Time",
      area: "Random constraint satisfaction",
      status: "verified",
      model: "DeepSeek-V4.1-Flash",
      trace: "openai-math-235",
      summary: "Establish the linear variance of random 3-SAT hitting times, sharpening the characterization of satisfiability threshold fluctuations.",
      stats: [
        { k: "Proof DAG", v: "108 verified" },
        { k: "Lean probes", v: "625" },
        { k: "Tool events", v: "2,302" },
        { k: "Kernel check", v: "passed" }
      ],
      intro: String.raw`In random satisfiability, adding clauses can turn a satisfiable formula into an unsatisfiable one. How much does the timing of this transition vary across random instances? Bounding these fluctuations tells us how tightly the transition is concentrated.`,
      definition: String.raw`A 3-SAT clause is a disjunction of three literals on distinct variables; over $n\geq 3$ variables there are $8\binom{n}{3}$ clauses. Sample clauses $C_1,C_2,\ldots$ independently and uniformly (repetition allowed), let $F_m=C_1\land\cdots\land C_m$ with $F_0$ the satisfiable empty formula, and define the first unsatisfiability time
\[ H_n=\min\{m\geq 1 : F_m \text{ is unsatisfiable}\}. \]
Previous work gave $\operatorname{Var}(H_n)=O(n\log n)$; the goal is $O(n)$.`,
      theorem: String.raw`There is a constant $C>0$, independent of $n$, such that $\operatorname{Var}(H_n)\leq Cn$ for all $n\geq 3$. Together with Wilson's separation theorem this gives $\operatorname{Var}(H_n)=\Theta(n)$.`,
      existing: String.raw`OpenAI's formalization defines the random $k$-SAT model and $H_{n,k}$, proving $\operatorname{Var}(H_{n,3})=O(n\log n)$ and $\operatorname{Var}(H_{n,k})=\Theta(n)$ for fixed $k\geq 4$, with coordinate-deletion inequalities, collision-case estimates, exponential tails and truncation-removal lemmas. Substantial components of the linear bound for $k=3$ remained unformalized.`,
      process: [
        String.raw`<strong>Reduction.</strong> After foundational results (clause counting, survival probabilities, moment identities, small cases, an explicit truncation error $120[2(7/8)^{10}]^n$), Turing Agent used the existing coordinate-deletion inequality: for $T=\min(H_n,10n)$ and deletion delays $D_i$, a uniform bound $\mathbb E[D_i^2]\leq C$ implies $\operatorname{Var}(T)\leq 10Cn$.`,
        String.raw`<strong>Removing the logarithm.</strong> It switched from survival-time estimates for assignment sets to potential-function drift, introducing $P_d(S)=\sum_{j&lt;d} q_j(S)$, where $q_j(S)$ is the probability that $j$ random 2-clauses eliminate every assignment in $S$. Nested averages broke rewriting, so filtering-exchange and averaging identities were proved separately, giving an $O(d^{3/2})$ cumulative bound by telescoping.`,
        String.raw`<strong>Collision-free case.</strong> Monotonicity of the potential extended the estimate to processes with deterministic filtering steps, controlled by the root-incidence count $Z$. With three independent root-variable tests:
\[ 2\bigl(C_0 d^{3/2}+Z\bigr)\bigl(23 d^{3/2}+Z\bigr)=O(d^3), \qquad d=\max(1,Z). \]`,
        String.raw`<strong>Collisions and moments.</strong> Single collisions (two root tests) and multiple collisions (truncation bound) were combined with lemmas for clause decomposition, resampling and averaging over the deleted coordinate, plus exponential, factorial and mixed moment bounds, giving $\mathbb E[D_i^2]=O(1)$ and $\operatorname{Var}(T)=O(n)$.`,
        String.raw`<strong>Back to $H_n$.</strong> Truncation removal $\operatorname{Var}(H_n)\leq 2\operatorname{Var}(T)+O(1)$, satisfiability-preserving bijections between clauses and clause tuples, and tail-sum/integral identities connect to the finite-counting statement. The proof contains <strong>108 verified auxiliary nodes</strong> and passes export compilation and Lean kernel verification.`
      ],
      figure: { src: "assets/img/dag-235.webp", caption: "Simplified proof DAG for the random 3-SAT hitting-time problem." },
      links: [
        { label: "Original problem (openai/math) ↗", href: "https://github.com/openai/math/tree/main/preprints/Linear-Variance-of-the-Random-3-SAT-Hitting-Time-October-5-2026" },
        { label: "Lean 4 source on GitHub ↗", href: "https://github.com/wangqy031216-cloud/turing-agent-formalizations/tree/main/problems/235-random-3sat" }
      ]
    }
  ]
};

// Backwards-compatible alias so legacy consumers reading TA.openai continue to work.
TA.openai = TA.formalizations;
