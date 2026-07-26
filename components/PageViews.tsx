import Image from "next/image";
import type { Locale } from "@/content/site";
import { industries, pageMeta, solutions } from "@/content/site";
import { industryExperience, insightArticles, solutionExperience, t } from "@/content/experience";
import { ContactForm } from "./ContactForm";

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="arrow-link" href={href}>{children}<span aria-hidden="true">↗</span></a>;
}

function PageIntro({
  locale,
  label,
  title,
  copy,
  action = true,
  aside,
}: {
  locale: Locale;
  label: string;
  title: string;
  copy: string;
  action?: boolean;
  aside?: React.ReactNode;
}) {
  const zh = locale === "zh";
  return (
    <header className="page-intro">
      <div className="container page-intro-grid">
        <div>
          <span className="kicker">{label}</span>
          <h1>{title}</h1>
          <p>{copy}</p>
          {action && <div className="page-intro-action"><a className="button" href={`/${locale}/contact`}>{zh ? "预约业务诊断" : "Book a diagnosis"}<span aria-hidden="true">↗</span></a></div>}
        </div>
        {aside && <div className="page-intro-aside">{aside}</div>}
      </div>
    </header>
  );
}

function ClosingCTA({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <section className="closing-cta">
      <div className="container closing-cta-grid">
        <h2>{zh ? "先判断价值、风险和边界，再决定怎么建设。" : "Decide the value, risk and boundary before deciding how to build."}</h2>
        <div>
          <p>{zh ? "带来一个反复发生的业务流程。第一次沟通先判断是否适合，而不是急着销售方案。" : "Bring one recurring workflow. The first discussion is an assessment of fit, not a rush to sell a solution."}</p>
          <a className="button button-light" href={`/${locale}/contact`}>{zh ? "预约业务诊断" : "Book a diagnosis"}<span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}

function MiniFlow({ labels }: { labels: string[] }) {
  return <div className="mini-flow">{labels.map((label, index) => <div key={label}><span>{String(index + 1).padStart(2, "0")}</span><b>{label}</b></div>)}</div>;
}

export function IndexView({ locale, type }: { locale: Locale; type: "solutions" | "industries" }) {
  const zh = locale === "zh";
  const isSolutions = type === "solutions";
  const meta = pageMeta[type][locale];
  const entries = Object.entries(isSolutions ? solutions : industries);
  return (
    <main id="main">
      <PageIntro
        locale={locale}
        label={isSolutions ? (zh ? "解决方案" : "Solutions") : (zh ? "行业方案" : "Industries")}
        title={meta[0]}
        copy={isSolutions
          ? (zh ? "不同流程需要不同的 Agent、人工责任、系统接入和验收方法。" : "Different workflows require different agents, human accountability, integrations and acceptance methods.")
          : (zh ? "行业方案从真实流程、系统环境和风险边界开始，不从通用功能清单开始。" : "Industry work starts with real workflows, system environments and risk boundaries, not a generic feature list.")}
        aside={<div className="intro-note"><strong>{zh ? "选择标准" : "Selection criteria"}</strong><p>{zh ? "高频发生、输入可获得、结果可验证、责任人明确。" : "Frequent work, available inputs, verifiable results and an accountable owner."}</p></div>}
      />
      <section className="page-section directory-section">
        <div className="container">
          <div className="directory-list">
            {entries.map(([slug, value], index) => {
              const data = value as (typeof solutions)[keyof typeof solutions] | (typeof industries)[keyof typeof industries];
              const title = data[locale][0];
              const copy = data[locale][isSolutions ? 2 : 1];
              return (
                <a href={`/${locale}/${type}/${slug}`} key={slug}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><h2>{title}</h2><p>{copy}</p></div>
                  <b aria-hidden="true">↗</b>
                </a>
              );
            })}
          </div>
        </div>
      </section>
      <section className="page-section selection-guide">
        <div className="container selection-guide-grid">
          <div><span className="section-label">{zh ? "不要从功能开始" : "Do not start with features"}</span><h2>{zh ? "第一个项目应该是组织能够共同理解和验收的流程。" : "The first project should be a workflow the organization can understand and accept together."}</h2></div>
          <div className="selection-questions">
            {(zh ? ["它是否每周重复发生？", "输入和权限是否可以获得？", "输出是否有清晰通过标准？", "谁对最终结果负责？"] : ["Does it happen every week?", "Are the inputs and permissions available?", "Does the output have a clear acceptance standard?", "Who owns the final result?"]).map((x, i) => <p key={x}><span>{i + 1}</span>{x}</p>)}
          </div>
        </div>
      </section>
      <ClosingCTA locale={locale} />
    </main>
  );
}

export function SolutionView({ locale, slug }: { locale: Locale; slug: keyof typeof solutions }) {
  const zh = locale === "zh";
  const base = solutions[slug][locale];
  const spec = solutionExperience[slug];
  return (
    <main id="main">
      <PageIntro
        locale={locale}
        label={zh ? "企业 AI 解决方案" : "Enterprise AI solution"}
        title={base[0]}
        copy={t(spec.outcome, locale)}
        aside={<div className="intro-note"><strong>{zh ? "适用信号" : "Fit signal"}</strong><p>{t(spec.signal, locale)}</p></div>}
      />

      <section className="page-section solution-flow-section">
        <div className="container">
          <div className="section-intro compact"><span className="section-label">{zh ? "改造后的流程" : "The redesigned workflow"}</span><h2>{zh ? "Agent 不替代整个岗位。它接管被明确授权、可以验证的任务。" : "Agents do not replace the whole role. They take on authorized and verifiable work."}</h2></div>
          <MiniFlow labels={spec.workflow.map(item => t(item, locale))} />
        </div>
      </section>

      <section className="page-section responsibility-section">
        <div className="container responsibility-grid">
          <div className="responsibility-column agent">
            <span>{zh ? "Agent 负责" : "Agents handle"}</span>
            {spec.agents.map(item => <p key={item.zh}>{t(item, locale)}</p>)}
          </div>
          <div className="responsibility-boundary">
            <strong>{zh ? "责任边界" : "Accountability boundary"}</strong>
            <span>{zh ? "信息不足时提问" : "Ask when context is missing"}</span>
            <span>{zh ? "高风险操作暂停" : "Pause high-risk actions"}</span>
            <span>{zh ? "结果与来源可追踪" : "Keep results and sources traceable"}</span>
          </div>
          <div className="responsibility-column human">
            <span>{zh ? "人负责" : "People own"}</span>
            {spec.humans.map(item => <p key={item.zh}>{t(item, locale)}</p>)}
          </div>
        </div>
      </section>

      <section className="page-section integration-section">
        <div className="container integration-grid">
          <div>
            <span className="section-label">{zh ? "系统接入" : "System integration"}</span>
            <h2>{zh ? <>不要求企业先替换<span className="keep">现有系统</span>。</> : "Do not replace the existing stack before proving value."}</h2>
            <p>{zh ? "先接入完成这条流程所需的最小知识、身份和工具范围，再根据运行证据扩大。" : "Begin with the minimum knowledge, identity and tool access required for this workflow, then expand with operating evidence."}</p>
          </div>
          <div className="system-map">
            {spec.systems.map((system, i) => <span className={i === 0 ? "primary" : ""} key={system}>{system}</span>)}
            <b>{base[0]}</b>
          </div>
        </div>
      </section>

      <section className="page-section acceptance-section">
        <div className="container acceptance-grid">
          <div><span className="section-label">{zh ? "如何验收" : "How acceptance works"}</span><h2>{zh ? "不使用无法核验的效率数字。" : "Do not use outcome claims that cannot be verified."}</h2></div>
          <div className="acceptance-list">
            {spec.measures.map((item, index) => <article key={item.zh}><span>{String(index + 1).padStart(2, "0")}</span><h3>{t(item, locale)}</h3></article>)}
          </div>
        </div>
      </section>
      <ClosingCTA locale={locale} />
    </main>
  );
}

export function IndustryView({ locale, slug }: { locale: Locale; slug: keyof typeof industries }) {
  const zh = locale === "zh";
  const base = industries[slug][locale];
  const spec = industryExperience[slug];
  return (
    <main id="main">
      <PageIntro
        locale={locale}
        label={zh ? "行业 AI 方案" : "AI by industry"}
        title={base[0]}
        copy={base[1]}
        aside={<div className="intro-note"><strong>{zh ? "行业原则" : "Industry principle"}</strong><p>{zh ? "先做低风险、资料密集、能够被业务负责人验证的知识流程。" : "Begin with lower-risk, information-heavy workflows a business owner can verify."}</p></div>}
      />
      <section className="page-section industry-start">
        <div className="container">
          <div className="section-intro compact"><span className="section-label">{zh ? "适合起步" : "Good starting points"}</span><h2>{zh ? "先选择能够积累运行证据的流程。" : "Begin where operating evidence can accumulate."}</h2></div>
          <div className="start-grid">
            {spec.start.map((item, index) => <article key={item.zh}><span>{String(index + 1).padStart(2, "0")}</span><h3>{t(item, locale)}</h3><p>{zh ? "用真实样本定义输入、责任、异常和验收标准。" : "Use real samples to define input, ownership, exceptions and acceptance."}</p></article>)}
          </div>
        </div>
      </section>
      <section className="page-section industry-boundary">
        <div className="container industry-boundary-grid">
          <div><span className="section-label">{zh ? "谨慎处理" : "Higher-risk boundaries"}</span><h2>{zh ? "不是所有有价值的任务，都适合作为第一个项目。" : "Not every valuable task belongs in the first project."}</h2></div>
          <div>{spec.avoid.map(item => <p key={item.zh}>{t(item, locale)}</p>)}</div>
        </div>
      </section>
      <section className="page-section industry-systems">
        <div className="container integration-grid">
          <div><span className="section-label">{zh ? "常见基础" : "Typical foundations"}</span><h2>{zh ? "从身份、知识和最小系统范围开始。" : "Start with identity, knowledge and the minimum system scope."}</h2></div>
          <div className="system-map">{spec.systems.map((system, i) => <span className={i === 0 ? "primary" : ""} key={system}>{system}</span>)}<b>{base[0]}</b></div>
        </div>
      </section>
      <ClosingCTA locale={locale} />
    </main>
  );
}

export function PlatformView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const meta = pageMeta.platform[locale];
  const layers = zh ? [
    ["业务工作流", "任务、状态、分支、审批、重试与恢复"],
    ["Agent 协作", "规划、执行、验证、审核与汇报角色"],
    ["知识与工具", "权限检索、企业记忆、API、数据库与 SaaS"],
    ["运行与隔离", "模型路由、Sandbox、调度、资源和成本"],
    ["治理与观测", "身份、授权、日志、质量、回放与审计"],
  ] : [
    ["Business workflow", "Tasks, state, branches, approvals, retries and recovery"],
    ["Agent collaboration", "Planning, execution, validation, review and reporting"],
    ["Knowledge and tools", "Governed retrieval, memory, APIs, databases and SaaS"],
    ["Runtime and isolation", "Model routing, sandbox, scheduling, resources and cost"],
    ["Governance and observability", "Identity, authorization, logs, quality, replay and audit"],
  ];
  return (
    <main id="main">
      <PageIntro locale={locale} label={zh ? "平台能力" : "Platform"} title={meta[0]} copy={meta[1]} aside={<div className="intro-note"><strong>{zh ? "设计原则" : "Design principle"}</strong><p>{zh ? "模型可以替换，业务责任和运行记录不能丢失。" : "Models can change. Business accountability and operating records must remain."}</p></div>} />
      <section className="page-section architecture-section">
        <div className="container architecture-grid">
          <div><span className="section-label">{zh ? "可复用工程底座" : "Reusable engineering foundation"}</span><h2>{zh ? "每一层都服务于生产控制，而不是堆叠技术名词。" : "Every layer exists for production control, not for a longer technology list."}</h2></div>
          <div className="architecture-stack">{layers.map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
        </div>
      </section>
      <section className="page-section control-plane">
        <div className="container">
          <div className="section-intro compact"><span className="section-label">{zh ? "运行控制面" : "Operating control plane"}</span><h2>{zh ? <><span className="intent-line">知道任务正在做什么、</span><span className="intent-line">为什么失败、花了多少，</span><span className="intent-line">以及谁介入过。</span></> : "Know what a task is doing, why it failed, what it cost and who intervened."}</h2></div>
          <div className="control-grid">
            {(zh ? [["任务状态", "排队、运行、等待、失败与恢复"], ["工具调用", "输入、输出、权限与结果"], ["模型记录", "模型、Token、时延与成本"], ["人工介入", "提问、审批、修改与发布"], ["质量评估", "规则、来源、反馈与任务回放"]] : [["Task state", "Queued, running, waiting, failed and recovered"], ["Tool calls", "Inputs, outputs, access and results"], ["Model records", "Model, tokens, latency and cost"], ["Human intervention", "Questions, approvals, edits and publication"], ["Quality evaluation", "Rules, sources, feedback and task replay"]]).map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>
      <section className="page-section deployment-options">
        <div className="container deployment-grid">
          <div><span className="section-label">{zh ? "部署与模型" : "Deployment and models"}</span><h2>{zh ? "不绑定单一模型，也不默认把敏感数据发送到同一个地方。" : "Avoid single-model lock-in and do not treat every data class the same."}</h2></div>
          <div>{(zh ? ["按任务效果、成本、速度和数据敏感性路由模型", "支持国内外模型与私有化模型接入", "按客户环境选择云部署、私有网络或独立服务器", "权限、日志和数据隔离随部署方案一起设计"] : ["Route models by outcome, cost, speed and data sensitivity", "Support regional, global and privately hosted models", "Choose cloud, private network or dedicated server by client environment", "Design access, logs and data isolation with the deployment"]).map(x => <p key={x}>{x}</p>)}</div>
        </div>
      </section>
      <ClosingCTA locale={locale} />
    </main>
  );
}

export function ServicesView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const meta = pageMeta.services[locale];
  const phases = zh ? [
    ["机会诊断", "识别值得改造的流程，判断业务价值、数据条件和风险。", ["机会清单", "优先级矩阵", "试点建议"]],
    ["受控试点", "用真实样本验证人机分工、系统接入和验收标准。", ["流程原型", "验收矩阵", "生产差距清单"]],
    ["生产建设", "完成架构、Agent、权限、集成、测试、部署和培训。", ["生产系统", "运行手册", "监控与责任"]],
    ["持续运营", "复盘错误、介入、质量和成本，扩展新的流程能力。", ["运行报告", "改进清单", "能力路线图"]],
  ] : [
    ["Opportunity diagnosis", "Identify a workflow worth changing and assess value, data and risk.", ["Opportunity map", "Priority matrix", "Pilot recommendation"]],
    ["Controlled pilot", "Validate roles, integrations and acceptance with real samples.", ["Workflow prototype", "Acceptance matrix", "Production gap list"]],
    ["Production build", "Deliver architecture, agents, access, integration, testing, deployment and training.", ["Production system", "Runbook", "Monitoring and ownership"]],
    ["Ongoing operations", "Review failures, interventions, quality and cost, then expand capability.", ["Operating report", "Improvement backlog", "Capability roadmap"]],
  ];
  return (
    <main id="main">
      <PageIntro locale={locale} label={zh ? "服务与交付" : "Services and delivery"} title={meta[0]} copy={meta[1]} aside={<div className="intro-note"><strong>{zh ? "合作原则" : "Engagement principle"}</strong><p>{zh ? "每个阶段都有交付物、客户参与和明确完成条件。" : "Every stage has deliverables, client participation and a clear definition of done."}</p></div>} />
      <section className="page-section delivery-phases">
        <div className="container phase-list">
          {phases.map(([title, copy, artifacts], index) => <article key={title as string}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{title as string}</h2><p>{copy as string}</p></div><ul>{(artifacts as string[]).map(x => <li key={x}>{x}</li>)}</ul></article>)}
        </div>
      </section>
      <section className="page-section client-role-section">
        <div className="container client-role-grid">
          <div><span className="section-label">{zh ? "客户如何参与" : "How the client participates"}</span><h2>{zh ? <><span className="intent-line">AI 项目不能被完全外包。</span><span className="intent-line">流程负责人必须参与判断和验收。</span></> : "An AI project cannot be completely outsourced. Process owners must join decisions and acceptance."}</h2></div>
          <div className="client-role-list">{(zh ? [["提供真实流程", "说明输入、人员、系统、例外和当前成本。"], ["确定责任人", "业务负责人参与样本、规则、风险与验收。"], ["提供最小接入", "按试点边界提供脱敏数据或受控系统权限。"], ["共同复盘", "用错误、介入与结果数据决定是否扩大。"]] : [["Provide the real workflow", "Explain inputs, people, systems, exceptions and current effort."], ["Assign an owner", "A business owner joins samples, rules, risk and acceptance."], ["Enable minimum access", "Provide de-identified data or controlled system access for the pilot."], ["Review together", "Use failures, interventions and outcomes to decide whether to expand."]]).map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </div>
      </section>
      <ClosingCTA locale={locale} />
    </main>
  );
}

export function CasesView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const meta = pageMeta.cases[locale];
  const cases = zh ? [
    ["典型场景", "约 200 人软件企业", "研发交付责任链", "需求、开发、测试与发布之间的上下文反复丢失。", "Agent 整理、拆解、执行和检查，产品与技术负责人保留范围、架构和发布决定。", ["周期", "返工", "缺陷", "人工介入"]],
    ["内部验证", "企业知识任务", "带引用的研究交付", "资料分散且权限不同，报告需要引用、冲突检查和人工确认。", "检索、综合和验证 Agent 分工，业务负责人审核结论与发布范围。", ["引用", "冲突", "修订", "完成时间"]],
    ["典型场景", "零售运营团队", "工单与客户反馈闭环", "渠道分散，分类、回复与反馈归纳依赖人工反复搬运。", "Agent 分类、检索、草拟和归纳，复杂或敏感情况升级人工。", ["响应", "解决", "升级", "知识缺口"]],
  ] : [
    ["Representative scenario", "About 200 people", "Engineering delivery chain", "Context is repeatedly lost across requirements, development, testing and release.", "Agents structure, plan, execute and check. Product and engineering owners keep scope, architecture and release decisions.", ["Lead time", "Rework", "Defects", "Intervention"]],
    ["Internal validation", "Enterprise knowledge work", "Sourced research delivery", "Information is fragmented and access differs. Reports require citations, conflict checking and human approval.", "Retrieval, synthesis and validation agents divide the work. A business owner approves conclusions and publication.", ["Citations", "Conflicts", "Revision", "Completion"]],
    ["Representative scenario", "Retail operations team", "Tickets and feedback loop", "Channels are fragmented and people repeatedly move information across triage, replies and analysis.", "Agents classify, retrieve, draft and synthesize. Complex or sensitive cases escalate to people.", ["Response", "Resolution", "Escalation", "Knowledge gaps"]],
  ];
  return (
    <main id="main">
      <PageIntro locale={locale} label={zh ? "实施证明" : "Delivery evidence"} title={meta[0]} copy={zh ? "没有客户授权时，我们明确区分典型场景、内部验证和真实客户案例。" : "Until client approval exists, we clearly separate representative scenarios, internal validation and client work."} aside={<div className="intro-note"><strong>{zh ? "证据原则" : "Evidence principle"}</strong><p>{zh ? "不编造客户、收益、评价或安全认证。展示过程、责任和验收方法。" : "No invented clients, outcomes, testimonials or certifications. Show process, accountability and acceptance."}</p></div>} />
      <section className="page-section case-study-list">
        <div className="container">
          {cases.map(([label, company, title, problem, design, measures], index) => <article key={title as string}>
            <div className="case-study-head"><span>{label as string}</span><small>{company as string}</small><b>{String(index + 1).padStart(2, "0")}</b></div>
            <div className="case-study-body"><h2>{title as string}</h2><div><h3>{zh ? "原有问题" : "Original problem"}</h3><p>{problem as string}</p></div><div><h3>{zh ? "改造方式" : "Redesigned work"}</h3><p>{design as string}</p></div></div>
            <div className="case-study-measures"><strong>{zh ? "验收观察" : "Acceptance evidence"}</strong>{(measures as string[]).map(x => <span key={x}>{x}</span>)}</div>
          </article>)}
        </div>
      </section>
      <ClosingCTA locale={locale} />
    </main>
  );
}

export function InsightsView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const meta = pageMeta.insights[locale];
  return (
    <main id="main">
      <PageIntro locale={locale} label={zh ? "企业 AI 知识中心" : "Enterprise AI insights"} title={meta[0]} copy={meta[1]} action={false} aside={<div className="intro-note"><strong>{zh ? "编辑标准" : "Editorial standard"}</strong><p>{zh ? "每篇内容回答一个真实决策问题，并说明适用范围与风险。" : "Each article answers one real decision question and explains its limits and risks."}</p></div>} />
      <section className="page-section insights-index">
        <div className="container insights-layout">
          <div className="insights-featured">
            <span>{t(insightArticles["first-ai-pilot"].category, locale)}</span>
            <h2>{t(insightArticles["first-ai-pilot"].title, locale)}</h2>
            <p>{t(insightArticles["first-ai-pilot"].summary, locale)}</p>
            <small>2026-07-26 · {zh ? "约 3 分钟阅读" : "About 3 min read"}</small>
            <ArrowLink href={`/${locale}/insights/first-ai-pilot`}>{zh ? "阅读全文" : "Read article"}</ArrowLink>
          </div>
          <div className="insights-list">
            {(["demo-to-production", "agents-vs-automation"] as const).map((slug, index) => {
              const item = insightArticles[slug];
              return <a href={`/${locale}/insights/${slug}`} key={slug}><span>{String(index + 2).padStart(2, "0")}</span><div><small>{t(item.category, locale)}</small><h3>{t(item.title, locale)}</h3><p>{t(item.summary, locale)}</p></div><b>↗</b></a>;
            })}
          </div>
        </div>
      </section>
      <section className="page-section insight-topics">
        <div className="container"><span className="section-label">{zh ? "持续发布方向" : "Ongoing editorial themes"}</span><div>{(zh ? ["企业 AI 转型", "Agent 工程", "AI 工作流", "知识与权限", "项目实施", "行业方案"] : ["Enterprise AI", "Agent engineering", "AI workflows", "Knowledge and access", "Delivery method", "Industry practice"]).map(x => <span key={x}>{x}</span>)}</div></div>
      </section>
    </main>
  );
}

export function ArticleView({ locale, slug = "first-ai-pilot" }: { locale: Locale; slug?: keyof typeof insightArticles }) {
  const zh = locale === "zh";
  const item = insightArticles[slug];
  const leads = {
    "first-ai-pilot": zh
      ? "第一个试点的任务不是证明 AI 很强，而是让业务、工程和管理者共同学会判断：什么值得自动化，什么必须由人负责。"
      : "The first pilot is not meant to prove that AI is powerful. It should teach business, engineering and management how to decide what to automate and what people must own.",
    "demo-to-production": zh
      ? "Demo 证明模型在理想输入下能够工作；生产系统必须证明它在权限、异常、成本和责任约束下仍然能够被管理。"
      : "A demo proves a model can work with ideal inputs. A production system must remain manageable under access, failure, cost and accountability constraints.",
    "agents-vs-automation": zh
      ? "成熟的企业流程不会只选择 Agent 或只选择自动化。它会把确定性规则、语言判断和人工责任放进同一条可观察的工作流。"
      : "A mature enterprise workflow does not choose only agents or only automation. It combines deterministic rules, language judgment and human accountability in one observable process.",
  };
  const bodies = {
    "first-ai-pilot": zh ? [
      ["四个选择标准", "一个好的起点通常具备四个条件：每周重复发生，输入能够获得，输出可以验证，并且有明确的流程负责人。"],
      ["用评分代替感觉", "分别给业务频率、人工投入、输入可用性、结果可验证性和风险打分。高频但不可验证的任务，不一定比低频但验收清晰的任务更适合先做。"],
      ["不要先做什么", "不要把高风险、不可逆、样本极少或横跨过多部门的任务作为第一个项目。它们可能有价值，但不适合作为组织学习 AI 工程方法的起点。"],
      ["先建立验收样本", "在开发 Agent 之前，先收集一组真实输入、合格输出、常见错误和必须升级人工的例外。没有这组样本，团队只能凭演示效果争论质量。"],
      ["试点要回答什么", "试点需要证明端到端流程能否稳定完成，人工为何介入，质量和成本如何衡量，以及进入生产还缺少哪些条件。"],
      ["扩大之前的决定", "试点结束后只做三个选择：停止、修正后继续，或进入生产建设。决定依据应是运行记录和验收结果，而不是演示时的主观感受。"],
    ] : [
      ["Four selection criteria", "A strong starting point happens every week, has available inputs, produces verifiable outputs and has an accountable process owner."],
      ["Score instead of guessing", "Score frequency, manual effort, input readiness, verifiability and risk separately. A frequent but unverifiable task may be a worse first project than a smaller workflow with clear acceptance."],
      ["What not to choose first", "Avoid high-risk, irreversible, low-sample work or workflows spanning too many teams. They may be valuable later, but they are poor learning environments."],
      ["Build an acceptance set first", "Before developing agents, collect real inputs, acceptable outputs, common failures and cases that must escalate to a person. Without this set, quality becomes an argument about a demo."],
      ["What the pilot must answer", "The pilot should show whether the end-to-end workflow runs, why people intervene, how quality and cost are measured and what production conditions remain."],
      ["The decision before expansion", "End the pilot with one of three decisions: stop, revise and continue, or enter a production build. Use run records and acceptance evidence, not impressions from the demonstration."],
    ],
    "demo-to-production": zh ? [
      ["Demo 为什么容易", "演示可以使用干净样本、开放权限和人工兜底。生产环境必须面对信息缺失、系统失败、权限变化和长期任务。"],
      ["先定义运行边界", "明确 Agent 可以读取什么、可以调用哪些工具、哪些操作需要确认，以及任务在什么条件下必须停止。边界不清晰时，模型效果越强，运营风险反而越难判断。"],
      ["生产需要的控制", "任务状态、失败恢复、身份权限、人工审批、工具记录、质量评估和成本分析需要被一起设计。"],
      ["失败必须有去向", "系统超时、资料缺失、规则冲突和低置信结果不能只记录错误。每类失败都需要重试、降级、提问或升级人工的明确路径。"],
      ["上线之后谁负责", "生产项目需要业务负责人、系统负责人和运行负责人。模型或流程变化后，必须有人复核验收样本、权限和成本是否仍在约定范围内。"],
      ["进入生产的判断", "只有当流程边界、异常处理、验收标准和运维责任都明确时，项目才具备上线条件。"],
    ] : [
      ["Why demos are easy", "A demo can use clean samples, open access and invisible human support. Production must handle missing context, system failure, changing access and long-running work."],
      ["Define the operating boundary", "Specify what an agent may read, which tools it may call, which actions require approval and when a task must stop. Without boundaries, stronger model capability can make operational risk harder to judge."],
      ["Controls production needs", "Task state, recovery, identity, approvals, tool records, quality evaluation and cost analysis must be designed together."],
      ["Every failure needs a destination", "Timeouts, missing information, conflicting rules and low-confidence outputs cannot end as generic errors. Each needs an explicit route to retry, degrade, ask or escalate."],
      ["Name the production owners", "A live workflow needs business, system and operational owners. When models or processes change, someone must recheck acceptance samples, permissions and cost boundaries."],
      ["The production decision", "A workflow is ready only when boundaries, exceptions, acceptance and operational ownership are explicit."],
    ],
    "agents-vs-automation": zh ? [
      ["固定规则交给自动化", "字段转换、明确条件和稳定接口适合确定性自动化。它更快、更便宜，也更容易测试。"],
      ["语言和判断交给 Agent", "资料理解、语义匹配、信息综合和动态计划适合 Agent，但必须限定工具、知识和完成标准。"],
      ["责任决定交给人", "财务、法律、安全、发布和其他高风险决定需要明确负责人。Agent 可以准备依据，不能替代责任。"],
      ["把三者放在一条流程里", "确定性自动化负责搬运和校验，Agent 负责理解与草拟，人负责例外和最终决定。这样比让 Agent 承担所有步骤更稳定，也更容易解释失败原因。"],
      ["成本和时延也是设计条件", "高频、低价值步骤应优先使用规则、小模型或批处理。只有需要复杂理解时才调用更强模型，避免把每一步都变成昂贵且不可预测的推理任务。"],
      ["定期重新划分边界", "随着样本、规则和系统能力成熟，部分 Agent 判断可以转为确定性自动化；新的例外也可能需要重新交给人工。分工不是一次性决定。"],
    ] : [
      ["Use automation for stable rules", "Field transforms, explicit conditions and stable interfaces belong in deterministic automation. It is faster, cheaper and easier to test."],
      ["Use agents for language and judgment", "Document understanding, semantic matching, synthesis and dynamic planning fit agents, with bounded tools, knowledge and completion standards."],
      ["Keep accountable decisions human", "Financial, legal, security, publication and other high-risk decisions need an owner. Agents can prepare evidence but cannot replace accountability."],
      ["Put all three in one workflow", "Use deterministic automation for movement and validation, agents for interpretation and drafting, and people for exceptions and final decisions. This is more stable than asking an agent to own every step."],
      ["Treat cost and latency as design inputs", "High-volume, low-value steps should use rules, smaller models or batches. Reserve stronger models for work that needs complex interpretation instead of turning every step into expensive, unpredictable reasoning."],
      ["Revisit the boundary over time", "As samples, rules and systems mature, some agent decisions can become deterministic automation. New exceptions may need to move back to people. The division of work is not permanent."],
    ],
  };
  return (
    <main id="main" className="article-page">
      <header className="article-header"><div className="container"><span>{t(item.category, locale)}</span><h1>{t(item.title, locale)}</h1><p>{t(item.summary, locale)}</p><small>{zh ? "清松极智研究团队" : "Qingsong Research"} · 2026-07-26 · {zh ? "约 3 分钟阅读" : "About 3 min read"}</small></div></header>
      <section className="article-body"><div className="container article-body-grid"><aside><strong>{zh ? "本文回答" : "This article answers"}</strong>{bodies[slug].map(([title]) => <span key={title}>{title}</span>)}</aside><article><p className="article-lead">{leads[slug]}</p>{bodies[slug].map(([title, copy]) => <section key={title}><h2>{title}</h2><p>{copy}</p></section>)}<div className="article-next"><strong>{zh ? "下一步" : "Next step"}</strong><p>{zh ? "把一个候选流程的输入、角色、耗时、错误和系统写在一页纸上，就可以开始第一次机会判断。" : "Put one candidate workflow's inputs, roles, effort, errors and systems on one page. That is enough to begin an opportunity assessment."}</p><ArrowLink href={`/${locale}/contact`}>{zh ? "预约业务诊断" : "Book a diagnosis"}</ArrowLink></div></article></div></section>
    </main>
  );
}

export function AboutView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const meta = pageMeta.about[locale];
  return (
    <main id="main">
      <PageIntro locale={locale} label={zh ? "关于清松极智" : "About Qingsong"} title={meta[0]} copy={meta[1]} aside={<div className="intro-note"><strong>{zh ? "公司" : "Company"}</strong><p>{zh ? "北京清松极智科技有限公司，一家以企业 AI 工程交付为核心的技术服务公司。" : "Beijing Qingsong Intelligence Technology Co., Ltd., an engineering services company focused on enterprise AI delivery."}</p></div>} />
      <section className="page-section about-beliefs">
        <div className="container about-beliefs-grid">
          <div><span className="section-label">{zh ? "我们相信" : "We believe"}</span><h2>{zh ? "流程比模型重要，责任比自动化率重要。" : "Process matters more than the model. Accountability matters more than automation rate."}</h2></div>
          <div>{(zh ? ["AI 应该进入真实业务，而不是停留在演示。", "Agent 必须有明确职责、知识和权限边界。", "关键结果必须可验证，重要操作必须可追踪。", "企业应该从一个小场景逐步建立自己的 AI 能力。"] : ["AI should enter real work, not stop at a demo.", "Agents need defined duties, knowledge and access boundaries.", "Critical outputs must be verifiable and important actions traceable.", "Companies should build their own AI capability from one controlled starting point."]).map((x, i) => <p key={x}><span>{String(i + 1).padStart(2, "0")}</span>{x}</p>)}</div>
        </div>
      </section>
      <section className="page-section about-working">
        <div className="container about-working-grid">
          <figure><Image unoptimized src="/pilot-acceptance.jpg" width={1454} height={1090} sizes="(max-width: 900px) 100vw, 48vw" alt={zh ? "业务与工程人员共同评审试点验收材料" : "Business and engineering owners reviewing pilot acceptance evidence"} /></figure>
          <div><span className="section-label">{zh ? "合作方式" : "How we work"}</span><h2>{zh ? "务实、透明、共同参与，并且对生产结果负责。" : "Practical, transparent, participatory and accountable for production outcomes."}</h2><p>{zh ? "我们不为展示效果堆叠功能，不承诺完全无人化，不强迫客户替换全部系统，也不在没有业务价值时扩大范围。" : "We do not add features for presentation value, promise full autonomy, force replacement of every system or expand scope without business evidence."}</p></div>
        </div>
      </section>
      <ClosingCTA locale={locale} />
    </main>
  );
}

export function ContactView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <main id="main">
      <PageIntro locale={locale} label={zh ? "联系咨询" : "Contact"} title={pageMeta.contact[locale][0]} copy={pageMeta.contact[locale][1]} action={false} aside={<div className="intro-note"><strong>{zh ? "收到信息后" : "After you submit"}</strong><p>{zh ? "先判断是否适合、需要谁参与，以及第一次沟通应该准备什么。" : "We first assess fit, who should participate and what the first discussion should prepare."}</p></div>} />
      <section className="page-section contact-section">
        <div className="container contact-layout">
          <div className="contact-fit">
            <span className="section-label">{zh ? "适合这样的企业" : "A good fit"}</span>
            <h2>{zh ? "有明确流程，并计划在未来 3-6 个月启动。" : "You have a defined workflow and plan to begin within 3-6 months."}</h2>
            {(zh ? ["流程每周重复发生并消耗明显时间", "业务负责人愿意参与梳理与验收", "可以提供脱敏样本或受控系统接入", "接受先从小范围试点验证"] : ["The workflow repeats weekly and consumes meaningful time", "A process owner can join discovery and acceptance", "De-identified samples or controlled access are possible", "You are willing to begin with a controlled pilot"]).map(x => <p key={x}>{x}</p>)}
            <div className="direct-contact"><small>{zh ? "直接联系" : "Direct contact"}</small><a href="mailto:contact@qingsong.ai">contact@qingsong.ai</a></div>
          </div>
          <ContactForm locale={locale} />
        </div>
      </section>
      <section className="contact-next"><div className="container"><span>{zh ? "下一步通常是" : "The usual next step"}</span><div>{(zh ? ["确认问题和参与者", "准备一个流程样本", "完成 45 分钟业务访谈", "收到初步判断与建议"] : ["Confirm the problem and participants", "Prepare one workflow sample", "Run a 45-minute business interview", "Receive an initial assessment"]).map((x, i) => <p key={x}><b>{i + 1}</b>{x}</p>)}</div></div></section>
    </main>
  );
}

export function LegalView({ locale, type }: { locale: Locale; type: "privacy" | "cookies" | "terms" }) {
  const zh = locale === "zh";
  const meta = pageMeta[type][locale];
  const paragraphs = type === "privacy"
    ? (zh ? [["我们收集什么", "当你提交咨询时，我们收集姓名、公司、联系方式和你主动提供的业务背景。请勿通过公开表单提交敏感个人信息、商业秘密或受监管数据。"], ["如何使用", "信息仅用于评估需求、回复咨询、安排沟通和改进服务。未经许可，我们不会出售联系方式或用于无关营销。"], ["保留与权利", "信息按业务沟通所需期限保留。你可以通过 contact@qingsong.ai 请求访问、更正或删除。"]] : [["What we collect", "When you submit an inquiry, we collect your name, company, contact details and the business context you provide. Do not submit sensitive or confidential information through the public form."], ["How we use it", "We use the information to assess needs, respond, arrange discussions and improve services. We do not sell contact details or use them for unrelated marketing."], ["Retention and rights", "Information is kept as needed for the business discussion. Contact contact@qingsong.ai to request access, correction or deletion."]])
    : type === "cookies"
      ? (zh ? [["必要功能", "网站可使用必要存储来记住语言或隐私选择。这些功能不用于跨站追踪。"], ["可选分析", "分析工具只有在配置并获得所需同意后加载。你可以撤回同意。"], ["当前状态", "当前版本未默认启用任何第三方分析 ID。"]] : [["Essential functions", "The site may use essential storage for language or privacy preferences. It is not used for cross-site tracking."], ["Optional analytics", "Analytics load only when configured and the required consent has been obtained. Consent can be withdrawn."], ["Current status", "No third-party analytics ID is enabled by default."]])
      : (zh ? [["使用范围", "本网站内容用于介绍清松极智的一般能力与合作方式，不构成报价、服务承诺或专业意见。"], ["知识产权", "网站原创内容和品牌材料受适用法律保护。合理引用应注明来源，商业使用需获得授权。"], ["责任边界", "具体项目的范围、交付、数据处理、保密与责任以双方签署的协议为准。"]] : [["Scope", "This site describes Qingsong's general capabilities and ways of working. It is not a quote, service commitment or professional advice."], ["Intellectual property", "Original site content and brand materials are protected by applicable law. Reasonable citation requires attribution and commercial reuse needs permission."], ["Liability", "Project scope, delivery, data processing, confidentiality and liability are governed by the signed engagement agreement."]]);
  return (
    <main id="main" className="legal-page">
      <PageIntro locale={locale} label={zh ? "法律与合规" : "Legal"} title={meta[0]} copy={meta[1]} action={false} />
      <section className="legal-body"><article className="container"><p className="updated">{zh ? "最后更新：2026 年 7 月 26 日" : "Last updated: 26 July 2026"}</p>{paragraphs.map(([title, copy]) => <section key={title}><h2>{title}</h2><p>{copy}</p></section>)}<p className="legal-contact">{zh ? "相关请求：" : "Requests:"} <a href="mailto:contact@qingsong.ai">contact@qingsong.ai</a></p></article></section>
    </main>
  );
}
