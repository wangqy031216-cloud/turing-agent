/* =====================================================================
   News — every update from the team: workshops, results, releases,
   talks, papers... This list feeds the News page (news.html).

   HOW TO ADD AN ITEM: add an object to `items` (any order; pages sort by
   date). Items dated after today are listed under "Upcoming" and move to
   "Latest" on their date.
   Required: `date` (YYYY-MM-DD) and `title`. Everything else is optional.

   Short item (copy, edit):

   {
     id: "turing-agent-report",               // anchor: news.html#turing-agent-report
     type: "Release",                         // label: Workshop, Release, Result, Talk, Paper, ...
     date: "2026-12-01",
     title: "Turing Agent technical report released",
     summary: "One or two sentences. HTML allowed, e.g. <a href=\"harness.html\">links</a>.",
     links: [{ label: "PDF", href: "https://arxiv.org/pdf/2611.21299" }]
   },

   Event with a full program: also give `time`, `series`, `title_zh`,
   `subtitle`, `speakers`, `intro`, `poster`, `photo` and `program`
   (see the AI4TCS workshop below). Such items get an expandable
   "Program, abstracts & photos" panel; the latest one opens by default.
   Images go in assets/img/workshops/ (or assets/img/news/), files in files/.
   ===================================================================== */
window.TA = window.TA || {};

TA.news = {
  intro: "Updates from the Turing Agent team: workshops, results, releases and talks. Programs, abstracts, slides and photos are kept with each item.",
  intro_zh: "记录 Turing Agent 团队的系统发布、研究成果、学术研讨会与报告动态。研讨会条目附有完整日程、报告摘要与现场照片。",
  items: [
    {
      id: "turing-agent-release",
      type: "Release",
      type_zh: "发布",
      date: "2026-11-16",
      title: "Introducing Turing Agent",
      title_zh: "Turing Agent 正式发布",
      homeTitle: "Turing Agent released",
      homeTitle_zh: "Turing Agent 发布",
      homeSummary: "An agent harness that turns mathematical research claims into kernel-checked Lean proofs.",
      homeSummary_zh: "发布面向数学研究的形式化验证智能体，支持从论文命题自动构建经 Lean 内核检验的完整证明。",
      summary: "We release Turing Agent, an agent harness that takes a paper's claim to a kernel-checked Lean proof.",
      summary_zh: "我们发布了 Turing Agent，一套能够将研究论文中的数学命题转化为经 Lean 内核检验的形式化证明的智能体系统。",
      links: [
        { label: "Paper (PDF) ↗", label_zh: "论文 (PDF) ↗", href: "https://arxiv.org/pdf/2611.21299" },
        { label: "About the harness →", label_zh: "系统架构说明 →", href: "harness.html" }
      ]
    },
    {
      id: "ai4tcs-workshop-2026",
      type: "Workshop",
      type_zh: "研讨会",
      date: "2026-10-30",
      time: "Fri 10:00–17:00",
      time_zh: "周五 10:00–17:00",
      series: "Pujiang Science Community · Xinghe Workshop",
      series_zh: "浦江科学社区 · 星河研讨会",
      title: "AI4TCS Workshop — After AI Can Solve Problems: Toward TCS 2.0",
      homeTitle: "AI4TCS Workshop held",
      homeTitle_zh: "举办 AI4TCS 学术研讨会",
      homeSummary: "A workshop on mathematical agents, AI-assisted algorithms and formal verification.",
      homeSummary_zh: "聚焦数学智能体、AI 辅助算法设计与形式化验证的专题研讨会。",
      title_zh: "AI4TCS 研讨会：当 AI 会解题之后，走向 TCS 2.0",
      subtitle: "AI for Theoretical Computer Science: From Problem Solving to New Frontiers · Algorithms, Complexity, Verification and Beyond",
      subtitle_zh: "理论计算机科学中的 AI：从解题走向新方向 · 算法、复杂性、形式化验证及更多",
      speakers: "Chao Xu · Yi Zhou · Yiping Liu · Toru Takisaka · Shen Jiachen · Hao Yan",
      speakers_zh: "许超 · 周毅 · 刘一平 · Toru Takisaka · 沈嘉辰 · 严浩",
      summary: "A one-day workshop on what changes for theoretical computer science once AI can solve research problems: mathematical agents, AI-assisted algorithm design, certificates between AI and formal verification, formal-math tooling and AI-assisted cryptanalysis. Four invited talks, two short talks and an internal discussion.",
      summary_zh: "本次研讨会为期一天，主题是“当 AI 能够解决研究级问题后，理论计算机科学会发生哪些变化”，议题涵盖数学智能体、AI 辅助算法设计、连接 AI 与形式化验证的证书机制、形式化数学工具以及 AI 辅助密码分析。全天共设四场特邀报告、两场短报告和一场内部讨论。",
      intro: "AI systems now solve research-level problems, and proof assistants such as Lean can certify the results. This workshop asked what that means for theoretical computer science in practice. Speakers from UESTC, CUHK-Shenzhen, Imperial College London and Shanghai AI Laboratory compared experiences from three directions: how the harness around a language model shapes a mathematical agent, what AI-assisted development of combinatorial algorithms can and cannot do today, and how certificates let untrusted AI proposers work with small trusted checkers. The morning had four invited talks; the afternoon had two short talks and an open internal discussion.",
      intro_zh: "如今 AI 已经能解决不少研究级问题，而 Lean 这类证明助手又能严格检验结果的对错。这对理论计算机科学的实际研究意味着什么？来自电子科技大学、香港中文大学（深圳）、伦敦帝国理工学院和上海人工智能实验室的讲者从三个方向分享了各自的实践经验：语言模型外围的系统设计（harness）如何影响数学智能体的能力；现阶段用 AI 辅助设计组合算法能做到什么程度、还有哪些局限；以及如何借助“证书（certificate）”让不可信的 AI 提议者与小巧可信的检查器配合工作。上午为四场特邀报告，下午为两场短报告与自由讨论。",
      poster: "assets/img/workshops/2026-10-30-poster.webp",
      photo: {
        src: "assets/img/workshops/2026-10-30-group.webp",
        caption: "Participants after the morning session, 30 October 2026.",
        caption_zh: "2026 年 10 月 30 日上午场结束后的参会人员合影。"
      },
      program: [
        {
          name: "Morning session · Invited talks",
          name_zh: "上午场 · 特邀报告",
          time: "10:00–12:30",
          items: [
            {
              time: "10:00–10:45",
              title: "An AI Agent for Empowering Theoretical Computer Science Research",
              title_zh: "赋能理论计算机科学研究的 AI 智能体",
              speakers: [{
                name: "Agent Framework Innovation Team",
                name_zh: "智能体框架创新团队",
                affil: "Agent System Center, Shanghai AI Laboratory",
                affil_zh: "上海人工智能实验室智能体系统中心"
              }]
            },
            {
              time: "10:45–11:30",
              title: "Exploring the Design Space of Mathematical Agents",
              title_zh: "探索数学智能体的设计空间",
              speakers: [{
                name: "Chao Xu",
                name_zh: "许超",
                affil: "University of Electronic Science and Technology of China",
                affil_zh: "电子科技大学"
              }],
              abstract: "A mathematical agent combines a language model with a harness that supports sustained work on mathematical problems. Our objective is to improve mathematical problem-solving capability at a given token cost. This talk explores how that objective shapes the design space of mathematical agents. I will briefly survey existing approaches, then draw on our experience developing a mathematical agent to discuss the principles and tradeoffs behind harness design. I will present experiments examining the relationship between design choices, mathematical capability, and token cost, discuss what we have learned, and outline the questions and directions that remain open.",
              abstract_zh: "数学智能体由语言模型和支撑其持续处理数学问题的外围系统（harness）组成。我们的目标是在给定的 token 成本下尽量提升数学解题能力。报告围绕这一目标讨论数学智能体的设计空间：先回顾现有方法，再结合我们自己开发数学智能体的经历，谈谈系统设计背后的基本取舍。报告还将展示关于不同设计选择、数学能力与 token 开销之间关系的实验，总结已有的经验教训，并列出仍未解决的开放问题。",
              bios: [
                "<strong>Chao Xu</strong> is a professor in the School of Computer Science and Engineering at UESTC and holds an NSFC Excellent Young Scientists Fund (overseas) grant. He works in theoretical computer science, especially combinatorial optimization, and has published in SODA, Mathematical Programming and SIAM Journal on Computing."
              ],
              bios_zh: [
                "<strong>许超</strong>，电子科技大学计算机科学与工程学院教授，国家级青年人才计划入选者。研究方向为理论计算机科学（主要是组合优化），论文发表于 SODA、Mathematical Programming 与 SIAM Journal on Computing 等会议和期刊。"
              ]
            },
            {
              time: "11:30–12:00",
              title: "AI-Assisted Combinatorial Optimization Research: Practical Experiences",
              title_zh: "AI 辅助组合优化研究：实践经验",
              speakers: [
                {
                  name: "Yi Zhou",
                  name_zh: "周毅",
                  affil: "University of Electronic Science and Technology of China",
                  affil_zh: "电子科技大学"
                },
                {
                  name: "Yiping Liu",
                  name_zh: "刘一平",
                  affil: "The Chinese University of Hong Kong, Shenzhen",
                  affil_zh: "香港中文大学（深圳）"
                }
              ],
              abstract: "Large language models and coding agents are becoming part of the daily work of developing combinatorial optimization algorithms. Drawing on concrete examples and unresolved challenges from our research, this talk examines the practical capabilities, limitations, and collaboration methods of AI-assisted algorithm development. We focus on three cases: improving reductions for the maximum independent set problem, tuning algorithms for complex scheduling problems, and exploring modeling improvements for optimization solvers. Our experience shows that AI can independently carry out algorithm improvement and tuning tasks, but it also introduces challenges, including overfitting to limited datasets, rapid growth in code complexity, and the high cost of verifying large numbers of heuristic rules. In practice, human input helps guide the exploration and clarify the reasoning behind the resulting algorithms.",
              abstract_zh: "大语言模型和编程智能体正在进入组合优化算法开发的日常工作。报告结合我们研究中的具体案例和尚未解决的难题，讨论 AI 辅助算法开发目前能做什么、局限在哪里，以及人如何与它配合。我们将介绍三个例子：改进最大独立集问题的数据归约规则、针对复杂调度问题的算法调参，以及优化求解器的建模改进。实践下来，AI 确实能独立完成不少算法改进和调优任务，但也很容易在有限数据集上过拟合，导致代码复杂度快速失控，大量启发式规则的验证成本也很高。实际工作中，仍需要人来引导探索方向、理清所得算法背后的原因。",
              bios: [
                "<strong>Yi Zhou</strong> is a professor in the School of Computer Science and Engineering at UESTC. He received his PhD from LERIA, University of Angers, France, in 2017. He works on practical algorithms for hard graph problems, with more than 40 papers in venues including AAAI, IJCAI, WWW, IJOC and EJOR, and recently on using AI agents to help design algorithms for hard combinatorial search.",
                "<strong>Yiping Liu</strong> is a postdoctoral researcher at The Chinese University of Hong Kong, Shenzhen. He works on graph algorithms, algorithm engineering, combinatorial optimization and graph machine learning, designing efficient exact and heuristic algorithms for hard graph problems with a focus on practical data reduction, dense subgraph discovery and data pricing for graph neural networks. His work appears in INFORMS Journal on Computing, Expert Systems with Applications, IJCAI and AAMAS."
              ],
              bios_zh: [
                "<strong>周毅</strong>，电子科技大学计算机科学与工程学院教授，2017 年获法国昂热大学 LERIA 实验室博士学位。研究难解图问题的实用算法，在 AAAI、IJCAI、WWW、IJOC、EJOR 等发表论文 40 余篇，近期关注用 AI 智能体辅助设计组合搜索算法。",
                "<strong>刘一平</strong>，香港中文大学（深圳）博士后研究员。研究图算法、算法工程、组合优化与图机器学习，关注实用数据归约、稠密子图挖掘及图神经网络数据定价的精确与启发式算法，工作发表于 INFORMS Journal on Computing、Expert Systems with Applications、IJCAI 和 AAMAS。"
              ]
            },
            {
              time: "12:00–12:30",
              title: "Untrusted Proposers, Trusted Checkers: Certificates as the Interface between AI and Formal Verification",
              title_zh: "不可信提议者，可信检查器：证书作为 AI 与形式化验证的接口",
              speakers: [{
                name: "Toru Takisaka",
                affil: "University of Electronic Science and Technology of China",
                affil_zh: "电子科技大学"
              }],
              abstract: "AI systems now solve open mathematical problems, and we trust them because Lean checks the proofs. Formal verification has long worked this way: an untrusted proposer guesses a certificate, a small trusted checker decides. Drawing on my own work on certificates for probabilistic programs, I survey how LLMs are being cast as the proposer in program-verification tasks such as generating loop invariants, producing verified code, and writing formal specifications. I also ask what failures turned out to be specific to LLM proposers. The talk aims to surface questions worth pursuing together across formal verification and AI research.",
              abstract_zh: "AI 如今已经能解出一些开放数学问题，而我们敢相信结果，是因为有 Lean 在检验证明。形式化验证向来如此：不可信的提议者猜一个证书（certificate），再由小而可信的检查器做裁决。报告结合我在概率程序证书上的工作，回顾大语言模型如何在生成循环不变量、合成可验证代码、编写形式化规约等程序验证任务中充当提议者，并讨论大模型做提议者时特有的几类失败情形，希望借此梳理出值得形式化验证与 AI 领域共同探讨的问题。",
              bios: [
                "<strong>Toru Takisaka</strong> is an associate professor at UESTC. His research is on probabilistic formal verification, including martingale-based methods and termination analysis of stochastic games, published in top venues of theoretical computer science such as CAV, LICS and ACM TOPLAS. He has received support from the NSFC Excellent Young Scientists Fund."
              ],
              bios_zh: [
                "<strong>Toru Takisaka</strong>，电子科技大学副教授，获国家自然科学基金优秀青年科学基金资助。研究方向为概率形式化验证（包括基于鞅的方法与随机博弈终止性分析），论文发表于 CAV、LICS、ACM TOPLAS 等会议与期刊。"
              ]
            }
          ]
        },
        {
          name: "Afternoon session · Short talks & discussion",
          name_zh: "下午场 · 短报告与内部讨论",
          time: "14:00–17:00",
          items: [
            {
              time: "14:00–14:15",
              title: "Litex: The Python of Formal Mathematics",
              title_zh: "Litex：形式化数学的 Python",
              speakers: [{
                name: "Shen Jiachen",
                name_zh: "沈嘉辰",
                affil: "Joint PhD student, Life Sciences AI Center, Shanghai AI Laboratory",
                affil_zh: "上海人工智能实验室生命科学 AI 中心联培博士生"
              }]
            },
            {
              time: "14:15–14:30",
              title: "AI-Assisted Cryptanalysis: From Understanding Schemes to Validating Attacks",
              title_zh: "AI 辅助密码分析：从理解方案到验证攻击",
              speakers: [{
                name: "Hao Yan",
                name_zh: "严浩",
                affil: "PhD student, Imperial College London · Research intern, Safety Foundation Model Center, Shanghai AI Laboratory",
                affil_zh: "伦敦帝国理工学院博士生 · 上海人工智能实验室安全基座模型中心实习生"
              }]
            },
            {
              time: "14:30–17:00",
              title: "Internal discussion",
              title_zh: "内部讨论",
              kind: "break"
            }
          ]
        }
      ],
      links: []
    }
  ]
};
