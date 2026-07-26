export type Locale = "zh" | "en";

export const locales: Locale[] = ["zh", "en"];

export const solutions = {
  "ai-rd": {
    zh: ["AI 研发", "重构需求、开发、测试、评审与交付之间的协作方式", "将需求整理、方案设计、任务拆解、代码开发、自动测试和发布检查组织为可追踪的 Agent 协作流程。"],
    en: ["AI Engineering", "Redesign how requirements, development, testing, review and delivery work together", "Turn planning, implementation, testing and release checks into a traceable agent-assisted delivery workflow."],
  },
  "knowledge-work": {
    zh: ["AI 知识工作", "让企业知识参与真实业务任务", "在权限范围内检索、引用并更新企业知识，让知识库从回答问题走向支持决策与执行。"],
    en: ["AI Knowledge Work", "Make enterprise knowledge useful inside real work", "Retrieve, cite and update governed knowledge so it supports decisions and execution-not just Q&A."],
  },
  "workflow-automation": {
    zh: ["AI 流程自动化", "处理规则之外的语言、资料和判断", "将邮件、表单、工单、审批、查询和跨系统操作编排成带人工确认的 AI 工作流。"],
    en: ["AI Workflow Automation", "Handle language, documents and judgment beyond fixed rules", "Orchestrate messages, forms, tickets, approvals and cross-system actions with human control."],
  },
  "customer-service": {
    zh: ["AI 客服与运营", "把咨询、工单、内容和跟进连接成一个闭环", "让 Agent 完成识别、检索、草拟和归纳，复杂情况与高风险回复升级给人工。"],
    en: ["AI Customer Operations", "Connect inquiries, tickets, content and follow-up", "Agents classify, retrieve, draft and summarize while people handle exceptions and high-risk responses."],
  },
  "finance-automation": {
    zh: ["AI 财务与后台流程", "减少资料检查与信息搬运，不替代关键判断", "辅助票据识别、材料检查、合同提取、对账和异常提示，财务决策与高风险操作保留人工审核。"],
    en: ["AI Finance Operations", "Reduce document handling without removing accountable review", "Assist with extraction, checks, reconciliation and anomaly flags while people approve critical decisions."],
  },
  "enterprise-agent": {
    zh: ["企业专属 Agent", "为 AI 员工定义职责、知识、工具与权限", "围绕明确岗位任务建设可执行、可验证、可审计并可持续优化的企业 Agent。"],
    en: ["Enterprise Agents", "Give AI workers clear duties, knowledge, tools and permissions", "Build agents around defined jobs with verifiable outputs, audit trails and continuous improvement."],
  },
} as const;

export const industries = {
  software: {
    zh: ["软件与互联网服务", "从研发交付与客户支持等高频知识流程开始"],
    en: ["Software & Internet Services", "Start with high-frequency knowledge workflows in delivery and support"],
  },
  manufacturing: {
    zh: ["制造业", "连接工艺知识、质量资料、供应链信息与现场协作"],
    en: ["Manufacturing", "Connect process knowledge, quality documents, supply data and operations"],
  },
  healthcare: {
    zh: ["医疗与健康服务", "在严格权限和人工审核下辅助知识与后台流程"],
    en: ["Healthcare Services", "Support knowledge and back-office work with strict access and review"],
  },
  education: {
    zh: ["教育与培训", "让课程知识、教研资料与服务流程可检索、可执行"],
    en: ["Education", "Make curriculum knowledge and service workflows searchable and actionable"],
  },
  retail: {
    zh: ["零售与电商", "改造商品、内容、客服和运营分析中的重复工作"],
    en: ["Retail & Commerce", "Improve repetitive product, content, service and operations work"],
  },
  "professional-services": {
    zh: ["专业服务", "在保密与引用要求下提高研究、交付和知识复用效率"],
    en: ["Professional Services", "Improve research, delivery and reuse under confidentiality controls"],
  },
} as const;

export const nav = {
  zh: [
    ["首页", ""],
    ["解决方案", "solutions"],
    ["行业方案", "industries"],
    ["平台能力", "platform"],
    ["服务与交付", "services"],
    ["案例", "cases"],
    ["知识中心", "insights"],
    ["关于我们", "about"],
  ],
  en: [
    ["Home", ""],
    ["Solutions", "solutions"],
    ["Industries", "industries"],
    ["Platform", "platform"],
    ["Services", "services"],
    ["Cases", "cases"],
    ["Insights", "insights"],
    ["About", "about"],
  ],
} as const;

export const pageMeta: Record<string, { zh: [string, string]; en: [string, string] }> = {
  solutions: {
    zh: ["企业 AI 解决方案", "从明确业务流程开始，建设可运行、可验证的企业 AI 工作流。"],
    en: ["Enterprise AI Solutions", "Start with a defined business process and build an AI workflow that can be run and verified."],
  },
  industries: {
    zh: ["行业 AI 方案", "结合行业流程、数据、权限和风险边界选择第一个 AI 场景。"],
    en: ["AI by Industry", "Choose a first AI use case around industry workflows, data, permissions and risk."],
  },
  platform: {
    zh: ["企业级 Agent 工程底座", "让 Agent 能够在权限范围内理解任务、调用系统、协作执行并留下完整记录。"],
    en: ["The Engineering Foundation for Enterprise Agents", "Agents can understand work, use systems, collaborate and leave a complete record within governed boundaries."],
  },
  services: {
    zh: ["从机会诊断到持续运营", "用分阶段、可验收的方式完成企业第一批 AI 项目。"],
    en: ["From Opportunity Diagnosis to Ongoing Operations", "Deliver the first production AI workflows through staged, testable engagements."],
  },
  cases: {
    zh: ["典型场景与实施证明", "在未获得客户授权前，我们只展示明确标注的典型场景、匿名过程和内部验证。"],
    en: ["Representative Scenarios & Delivery Evidence", "Until client approval is granted, we only show clearly labelled scenarios, anonymized processes and internal validation."],
  },
  insights: {
    zh: ["企业 AI 知识中心", "关于场景选择、Agent 工程、生产治理与项目回报的实用判断。"],
    en: ["Enterprise AI Insights", "Practical guidance on use-case selection, agent engineering, production governance and project value."],
  },
  about: {
    zh: ["让企业 AI 回到真实业务", "我们成立清松极智，是因为 AI 的难点不在演示，而在流程、责任和生产工程。"],
    en: ["Bring Enterprise AI Back to Real Work", "Qingsong exists because the hard part of AI is not the demo-it is process, accountability and production engineering."],
  },
  contact: {
    zh: ["从一次 AI 机会诊断开始", "告诉我们一个正在消耗时间、反复发生且结果可以衡量的业务流程。"],
    en: ["Start with an AI Opportunity Diagnosis", "Tell us about a recurring workflow that consumes time and has outcomes you can measure."],
  },
  privacy: {
    zh: ["隐私政策", "我们只收集提供服务所需的信息，并明确说明用途。"],
    en: ["Privacy Policy", "We collect only the information needed to provide our services and explain how it is used."],
  },
  cookies: {
    zh: ["Cookie 政策", "必要功能与可选分析分开管理。"],
    en: ["Cookie Policy", "Essential functions and optional analytics are managed separately."],
  },
  terms: {
    zh: ["服务条款", "网站信息用于一般业务沟通，不构成特定项目承诺。"],
    en: ["Terms of Use", "Site content supports general business discussions and is not a commitment for a specific project."],
  },
};
