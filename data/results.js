/* =====================================================================
   Benchmark results (pass@1, %). Source: technical report, Figure
   "Pass@1 results on Formal TCS Bench and RLMEval".
   Add a new model: append an object to `models`.
   Add a new method: add it to `methods` and give every model a value.
   ===================================================================== */
window.TA = window.TA || {};

TA.results = {
  methods: [
    { key: "llm",    label: "LLM only (direct generation)", label_zh: "仅大模型（直接生成）" },
    { key: "codex",  label: "Codex CLI",                    label_zh: "Codex CLI" },
    { key: "claude", label: "Claude Code",                  label_zh: "Claude Code" },
    { key: "ours",   label: "Turing Agent (ours)",          label_zh: "Turing Agent（本文）", ours: true }
  ],
  columns: [
    { key: "ftcsCompile", label: "Compile", label_zh: "编译率", group: "Formal TCS Bench · theorem formalization", group_zh: "Formal TCS Bench · 定理形式化" },
    { key: "ftcsSuccess", label: "Success", label_zh: "成功率", group: "Formal TCS Bench · theorem formalization", group_zh: "Formal TCS Bench · 定理形式化" },
    { key: "rlmPFR",      label: "PFR",     label_zh: "PFR",   group: "RLMEval · proof formalization",            group_zh: "RLMEval · 证明形式化" },
    { key: "rlmTLB",      label: "TLB",     label_zh: "TLB",   group: "RLMEval · proof formalization",            group_zh: "RLMEval · 证明形式化" },
    { key: "rlmTotal",    label: "Total",   label_zh: "总计",  group: "RLMEval · proof formalization",            group_zh: "RLMEval · 证明形式化" }
  ],
  models: [
    {
      name: "GLM-5.3",
      rows: {
        llm:    { ftcsCompile: 10.49, ftcsSuccess: 8.39,  rlmPFR: 12.50, rlmTLB: 23.08, rlmTotal: 16.94 },
        codex:  { ftcsCompile: 69.23, ftcsSuccess: 29.37, rlmPFR: 38.19, rlmTLB: 47.12, rlmTotal: 41.94 },
        claude: { ftcsCompile: 83.22, ftcsSuccess: 40.56, rlmPFR: 75.00, rlmTLB: 87.50, rlmTotal: 80.24 },
        ours:   { ftcsCompile: 97.20, ftcsSuccess: 57.34, rlmPFR: 78.47, rlmTLB: 88.46, rlmTotal: 82.66 }
      }
    },
    {
      name: "DeepSeek-V4-Pro",
      rows: {
        llm:    { ftcsCompile: 13.29, ftcsSuccess: 7.69,  rlmPFR: 13.89, rlmTLB: 25.96, rlmTotal: 18.95 },
        codex:  { ftcsCompile: 40.56, ftcsSuccess: 27.97, rlmPFR: 63.89, rlmTLB: 89.42, rlmTotal: 74.60 },
        claude: { ftcsCompile: 76.22, ftcsSuccess: 29.37, rlmPFR: 82.64, rlmTLB: 92.31, rlmTotal: 86.69 },
        ours:   { ftcsCompile: 99.30, ftcsSuccess: 61.54, rlmPFR: 79.86, rlmTLB: 86.54, rlmTotal: 82.66 }
      }
    }
  ]
};
