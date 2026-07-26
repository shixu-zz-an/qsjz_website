import type { Locale } from "./site";

type Pair = { zh: string; en: string };
const p = (zh: string, en: string): Pair => ({ zh, en });
export const t = (value: Pair, locale: Locale) => value[locale];

export const solutionExperience = {
  "ai-rd": {
    outcome: p("让需求、开发、测试和发布成为一条可追踪的交付链。", "Turn requirements, development, testing and release into one traceable delivery chain."),
    signal: p("适合研发任务频繁、协作信息分散、返工原因难以追踪的团队。", "Best for teams with frequent delivery work, fragmented context and hard-to-trace rework."),
    workflow: [
      p("需求进入", "Intake"),
      p("范围与方案", "Scope and design"),
      p("开发与检查", "Build and check"),
      p("人工评审", "Human review"),
      p("发布与沉淀", "Release and learn"),
    ],
    agents: [
      p("需求 Agent 整理上下文、识别缺口并生成澄清问题。", "An intake agent structures context, detects gaps and prepares clarification questions."),
      p("规划 Agent 拆解任务、依赖、测试范围和发布条件。", "A planning agent defines tasks, dependencies, test scope and release conditions."),
      p("执行与验证 Agent 完成代码、测试、检查和修复建议。", "Execution and validation agents produce code, tests, checks and repair proposals."),
    ],
    humans: [
      p("产品负责人确认业务目标、范围和验收条件。", "Product owners confirm business goals, scope and acceptance."),
      p("技术负责人决定架构、风险与发布。", "Engineering owners decide architecture, risk and release."),
      p("团队对异常、冲突和不可逆操作保留最终决定。", "The team owns exceptions, conflicts and irreversible actions."),
    ],
    systems: ["GitHub / GitLab", "CI/CD", "Issue tracker", "Docs", "Internal APIs"],
    measures: [
      p("需求进入到可开发任务的时间", "Time from intake to build-ready work"),
      p("返工原因和人工介入位置", "Rework causes and human intervention points"),
      p("测试通过、发布检查和缺陷类型", "Test pass, release checks and defect types"),
    ],
  },
  "knowledge-work": {
    outcome: p("让企业知识带着权限、来源和上下文进入真实任务。", "Put governed knowledge, sources and context inside real work."),
    signal: p("适合资料分散、引用要求高、人员反复查找和整理信息的团队。", "Best for teams repeatedly searching, citing and synthesizing fragmented information."),
    workflow: [
      p("任务与身份", "Task and identity"),
      p("权限过滤", "Access filter"),
      p("检索与引用", "Retrieve and cite"),
      p("冲突检查", "Conflict check"),
      p("生成与确认", "Draft and approve"),
    ],
    agents: [
      p("检索 Agent 根据身份、任务和知识范围寻找证据。", "A retrieval agent finds evidence by identity, task and knowledge scope."),
      p("综合 Agent 整理来源、冲突与缺失信息。", "A synthesis agent organizes sources, conflicts and missing context."),
      p("验证 Agent 检查引用、时效与输出格式。", "A validation agent checks citations, freshness and output format."),
    ],
    humans: [
      p("知识负责人决定来源、更新策略和权限。", "Knowledge owners define sources, updates and access."),
      p("业务负责人判断结论是否适用于当前情境。", "Business owners decide whether conclusions fit the situation."),
      p("高风险发布保留人工审核。", "High-risk publication remains under human review."),
    ],
    systems: ["Document systems", "Knowledge base", "Database", "CRM", "Permission directory"],
    measures: [
      p("引用覆盖率和来源有效性", "Citation coverage and source validity"),
      p("人工纠正、冲突与缺失原因", "Correction, conflict and missing-context causes"),
      p("完成任务而非仅回答问题的比例", "Share of completed work, not just answered questions"),
    ],
  },
  "workflow-automation": {
    outcome: p("把语言、资料、判断和跨系统操作编排为可恢复的流程。", "Orchestrate language, documents, judgment and cross-system actions into recoverable workflows."),
    signal: p("适合规则自动化已经触顶，但任务仍包含大量阅读、判断和例外处理的流程。", "Best where rule automation has reached its limit but work still requires reading, judgment and exceptions."),
    workflow: [
      p("事件触发", "Trigger"),
      p("资料理解", "Understand"),
      p("规则与判断", "Decide"),
      p("系统执行", "Act"),
      p("异常升级", "Escalate"),
    ],
    agents: [
      p("理解 Agent 处理邮件、表单、附件和非结构化信息。", "An understanding agent handles messages, forms, attachments and unstructured inputs."),
      p("决策 Agent 在明确边界内组合规则与上下文。", "A decision agent combines rules and context within defined boundaries."),
      p("执行 Agent 调用系统并记录每一步结果。", "An execution agent uses systems and records each outcome."),
    ],
    humans: [
      p("流程负责人定义可自动执行与必须确认的边界。", "Process owners define what can run and what requires approval."),
      p("信息不足时由人补充或选择方案。", "People provide missing information or choose among options."),
      p("失败、超时和高风险操作自动升级。", "Failures, timeouts and high-risk actions are escalated."),
    ],
    systems: ["Email", "Forms", "Ticketing", "ERP / CRM", "Messaging", "Internal APIs"],
    measures: [
      p("端到端完成率与失败位置", "End-to-end completion and failure points"),
      p("人工介入的频率与原因", "Frequency and causes of human intervention"),
      p("单次任务时间、成本与重试", "Time, cost and retries per task"),
    ],
  },
  "customer-service": {
    outcome: p("让咨询、工单、回复和跟进形成一个有人工兜底的闭环。", "Connect inquiries, tickets, replies and follow-up with accountable human escalation."),
    signal: p("适合问题量大、渠道分散、回复依赖知识且升级判断不一致的团队。", "Best for teams with high volume, fragmented channels, knowledge-heavy replies and inconsistent escalation."),
    workflow: [
      p("渠道接入", "Channel intake"),
      p("意图与风险", "Intent and risk"),
      p("检索与草拟", "Retrieve and draft"),
      p("人工升级", "Human escalation"),
      p("跟进与归纳", "Follow up and learn"),
    ],
    agents: [
      p("分类 Agent 识别意图、紧急度、情绪和风险。", "A triage agent identifies intent, urgency, sentiment and risk."),
      p("知识 Agent 检索依据并生成带来源的回复草稿。", "A knowledge agent retrieves evidence and drafts sourced replies."),
      p("运营 Agent 汇总反馈、主题与待改进知识。", "An operations agent summarizes feedback, themes and knowledge gaps."),
    ],
    humans: [
      p("复杂、敏感和承诺性回复由人工确认。", "People approve complex, sensitive and commitment-bearing replies."),
      p("客户身份与权限变化由人工处理。", "People handle identity and permission changes."),
      p("业务负责人决定知识与政策更新。", "Business owners decide policy and knowledge updates."),
    ],
    systems: ["Helpdesk", "CRM", "Knowledge base", "Email", "WeCom / Feishu"],
    measures: [
      p("首次响应与完整解决时间", "First response and resolution time"),
      p("人工接受、修改与升级原因", "Human acceptance, edits and escalation causes"),
      p("重复问题与知识缺口", "Recurring issues and knowledge gaps"),
    ],
  },
  "finance-automation": {
    outcome: p("减少资料检查和信息搬运，把关键财务判断明确留给人。", "Reduce document handling while keeping accountable financial decisions with people."),
    signal: p("适合票据、合同、对账和审批资料量大，但风险边界明确的后台流程。", "Best for document-heavy back-office workflows with clear financial risk boundaries."),
    workflow: [
      p("材料接收", "Receive"),
      p("提取与匹配", "Extract and match"),
      p("规则检查", "Check"),
      p("异常提示", "Flag"),
      p("人工审核", "Approve"),
    ],
    agents: [
      p("文档 Agent 提取票据、合同和附件中的关键字段。", "A document agent extracts key fields from invoices, contracts and attachments."),
      p("检查 Agent 匹配规则、记录与缺失材料。", "A checking agent compares rules, records and missing material."),
      p("异常 Agent 生成可追溯的风险提示和审核意见草稿。", "An exception agent produces traceable flags and draft review notes."),
    ],
    humans: [
      p("付款、记账、税务与高风险决定保留人工。", "Payments, posting, tax and high-risk decisions remain human."),
      p("异常材料、规则冲突和权限问题必须升级。", "Exceptional documents, rule conflicts and access issues are escalated."),
      p("财务负责人确认规则和验收口径。", "Finance owners confirm rules and acceptance criteria."),
    ],
    systems: ["ERP", "Expense system", "Contract system", "Bank statements", "Email"],
    measures: [
      p("字段提取和材料完整性", "Field extraction and document completeness"),
      p("异常发现、误报和漏报类型", "Exceptions, false positives and missed cases"),
      p("人工审核时间与退回原因", "Review time and return reasons"),
    ],
  },
  "enterprise-agent": {
    outcome: p("为一个真实岗位建立职责、知识、工具、权限和验收标准。", "Give one real job defined duties, knowledge, tools, permissions and acceptance."),
    signal: p("适合任务边界稳定、输入可获得、结果可验证且有明确负责人的岗位工作。", "Best for role-based work with stable boundaries, available inputs, verifiable outputs and an accountable owner."),
    workflow: [
      p("岗位任务", "Job request"),
      p("身份与权限", "Identity and access"),
      p("计划与执行", "Plan and act"),
      p("验证与提问", "Verify and ask"),
      p("交付与记录", "Deliver and record"),
    ],
    agents: [
      p("岗位 Agent 按职责处理限定类型的任务。", "The role agent handles a bounded set of job tasks."),
      p("工具 Agent 在授权范围内调用企业系统。", "Tool agents use enterprise systems within granted access."),
      p("验证 Agent 检查标准、来源和完成条件。", "A validation agent checks standards, sources and completion."),
    ],
    humans: [
      p("岗位负责人定义职责、权限和质量标准。", "Role owners define duties, permissions and quality standards."),
      p("Agent 在信息不足时向人提问，不自行假设。", "The agent asks when context is missing instead of guessing."),
      p("高风险操作、发布与权限变化由人批准。", "People approve high-risk actions, publication and access changes."),
    ],
    systems: ["Identity", "Knowledge", "Business tools", "Sandbox", "Audit logs"],
    measures: [
      p("任务完成、退回和升级类型", "Completion, return and escalation types"),
      p("权限使用与人工审批记录", "Permission use and approval records"),
      p("输出质量、运行成本和能力扩展", "Output quality, operating cost and capability growth"),
    ],
  },
} as const;

export const industryExperience = {
  software: {
    start: [p("需求整理与任务拆解", "Requirements and task breakdown"), p("测试生成与发布检查", "Test generation and release checks"), p("客户工单与产品反馈", "Customer tickets and product feedback")],
    avoid: [p("无人审核的生产发布", "Unreviewed production releases"), p("架构与安全关键决定", "Critical architecture and security decisions")],
    systems: ["GitHub / GitLab", "CI/CD", "Issue tracker", "Docs", "Helpdesk"],
  },
  manufacturing: {
    start: [p("质量资料检索与报告", "Quality knowledge and reporting"), p("供应链信息整理", "Supply information synthesis"), p("工单与异常协同", "Work orders and exception coordination")],
    avoid: [p("直接控制生产设备", "Direct equipment control"), p("无人工确认的质量放行", "Unapproved quality release")],
    systems: ["ERP", "MES", "QMS", "Document systems", "Supplier portals"],
  },
  healthcare: {
    start: [p("内部知识检索与引用", "Internal knowledge retrieval and citation"), p("后台材料整理", "Back-office document processing"), p("服务工单分流", "Service request triage")],
    avoid: [p("诊断与治疗决定", "Diagnosis and treatment decisions"), p("超出授权的数据访问", "Access beyond authorized data")],
    systems: ["Knowledge systems", "Document systems", "Identity", "Ticketing", "Audit logs"],
  },
  education: {
    start: [p("课程与教研资料检索", "Curriculum and research retrieval"), p("学员服务工单", "Learner service tickets"), p("内容检查与更新", "Content checking and updates")],
    avoid: [p("无人工审核的评价决定", "Unreviewed assessment decisions"), p("未成年人敏感信息处理", "Sensitive minor data handling")],
    systems: ["LMS", "CRM", "Knowledge base", "Messaging", "Document systems"],
  },
  retail: {
    start: [p("商品资料与内容生产", "Product data and content"), p("客服工单与反馈归纳", "Service tickets and feedback"), p("运营报告与异常提示", "Operations reporting and anomaly flags")],
    avoid: [p("无人批准的价格调整", "Unapproved price changes"), p("自动处理高风险退款", "Automated high-risk refunds")],
    systems: ["ERP", "E-commerce", "CRM", "Helpdesk", "Analytics"],
  },
  "professional-services": {
    start: [p("研究资料与引用整理", "Research and citation synthesis"), p("交付物初稿与检查", "Deliverable drafting and checks"), p("项目知识沉淀", "Project knowledge capture")],
    avoid: [p("无人复核的专业意见", "Unreviewed professional advice"), p("跨客户知识泄露", "Cross-client knowledge leakage")],
    systems: ["Document systems", "Knowledge base", "Project management", "Email", "Identity"],
  },
} as const;

export const insightArticles = {
  "first-ai-pilot": {
    category: p("企业 AI 转型", "Enterprise AI"),
    title: p("如何选择第一个企业 AI 试点项目", "How to choose your first enterprise AI pilot"),
    summary: p("用频率、可验证性、数据条件和责任边界筛选第一个场景。", "Select a first use case with frequency, verifiability, data readiness and accountability."),
  },
  "demo-to-production": {
    category: p("Agent 工程", "Agent engineering"),
    title: p("从 Demo 到生产环境，真正缺少什么", "What is missing between a demo and production"),
    summary: p("模型之外，权限、状态、验证、人工介入和运维决定项目能否上线。", "Beyond the model, access, state, validation, human review and operations decide whether it ships."),
  },
  "agents-vs-automation": {
    category: p("AI 工作流", "AI workflows"),
    title: p("Agent 与传统自动化应该如何分工", "How agents and deterministic automation should work together"),
    summary: p("固定规则交给自动化，语言和判断交给 Agent，高风险决定交给人。", "Use automation for stable rules, agents for language and judgment, and people for accountable decisions."),
  },
} as const;

