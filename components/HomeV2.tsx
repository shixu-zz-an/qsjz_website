import Image from "next/image";
import type { Locale } from "@/content/site";
import { solutions } from "@/content/site";

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="arrow-link" href={href}>{children}<span aria-hidden="true">↗</span></a>;
}

function WorkflowProof({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const nodes = zh
    ? [["业务任务", "真实输入"], ["Agent 执行", "知识与工具"], ["质量检查", "来源与规则"], ["人工确认", "责任节点"], ["交付结果", "记录与指标"]]
    : [["Business task", "Real input"], ["Agent execution", "Knowledge and tools"], ["Quality check", "Sources and rules"], ["Human approval", "Accountable point"], ["Delivered result", "Records and measures"]];
  return (
    <div className="workflow-proof" aria-label={zh ? "生产级 AI 工作流示意" : "Production AI workflow illustration"}>
      <div className="workflow-proof-head">
        <span>{zh ? "生产工作流" : "Production workflow"}</span>
        <strong>{zh ? "可执行 · 可验证 · 可追踪" : "Executable · verifiable · traceable"}</strong>
      </div>
      <div className="workflow-proof-track">
        {nodes.map(([title, detail], index) => (
          <div className={index === 3 ? "workflow-proof-node human" : "workflow-proof-node"} key={title}>
            <small>{String(index + 1).padStart(2, "0")}</small>
            <b>{title}</b>
            <span>{detail}</span>
          </div>
        ))}
      </div>
      <div className="workflow-proof-foot">
        <span>{zh ? "运行记录" : "Run record"}</span>
        <span>{zh ? "权限边界" : "Access boundary"}</span>
        <span>{zh ? "人工介入" : "Human intervention"}</span>
        <span>{zh ? "质量与成本" : "Quality and cost"}</span>
      </div>
    </div>
  );
}

export function HomeV2({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const solutionEntries = Object.entries(solutions);
  return (
    <main id="main" className="home">
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <span className="kicker">{zh ? "企业 AI 工程合作伙伴" : "Enterprise AI engineering partner"}</span>
            <h1>{zh ? <><span>把业务流程，建设成</span><span>真正运行的 AI 系统。</span></> : <><span>Build AI workflows</span><span>that run in production.</span></>}</h1>
            <p>{zh ? "从机会判断到生产运营，我们与客户共同完成第一批可执行、可验证的 AI 工作流。" : "From opportunity assessment to live operations, we build the first executable and verifiable AI workflows with your team."}</p>
            <div className="hero-actions">
              <a className="button" href={`/${locale}/contact`}>{zh ? "预约业务诊断" : "Book a diagnosis"}<span aria-hidden="true">↗</span></a>
              <ArrowLink href={`/${locale}/services`}>{zh ? "查看交付方法" : "See delivery method"}</ArrowLink>
            </div>
            <dl className="hero-qualifiers">
              <div><dt>{zh ? "适合" : "Built for"}</dt><dd>{zh ? "30-500 人企业" : "30-500 person companies"}</dd></div>
              <div><dt>{zh ? "起点" : "Starting point"}</dt><dd>{zh ? "一个可量化流程" : "One measurable workflow"}</dd></div>
            </dl>
          </div>
          <figure className="home-hero-media">
            <Image unoptimized src="/engineering-review.jpg" width={1536} height={1024} priority sizes="(max-width: 900px) 100vw, 52vw" alt={zh ? "工程团队评审企业 AI 工作流的系统边界与人工确认节点" : "An engineering team reviewing system boundaries and human approvals in an enterprise AI workflow"} />
            <figcaption>{zh ? "工作流评审：把系统、权限、异常和责任节点放在同一张图里。" : "Workflow review: systems, permissions, exceptions and accountable decisions on one map."}</figcaption>
          </figure>
        </div>
      </section>

      <section className="evidence-bar" aria-label={zh ? "典型交付物" : "Typical deliverables"}>
        <div className="container evidence-bar-inner">
          <strong>{zh ? "一次诊断应留下什么" : "What a diagnosis should leave behind"}</strong>
          {(zh ? ["机会优先级", "人机责任图", "系统接入清单", "试点验收矩阵"] : ["Opportunity priorities", "Responsibility map", "Integration inventory", "Pilot acceptance matrix"]).map(item => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="home-section home-thesis">
        <div className="container thesis-layout">
          <div>
            <span className="section-label">{zh ? "问题不在模型" : "The model is not the constraint"}</span>
            <h2>{zh ? "企业缺少的不是另一个 AI 工具，而是一套能够承担业务责任的运行方式。" : "Companies do not need another AI tool. They need an operating model that can carry business responsibility."}</h2>
          </div>
          <div className="thesis-findings">
            {(zh ? [
              ["方向", "不知道哪些流程值得先做，投入无法排序。"],
              ["系统", "知识、数据和操作散落在多个系统中。"],
              ["责任", "AI 输出缺少验证、审批、审计和负责人。"],
              ["运营", "Demo 上线后没有质量、成本和错误复盘机制。"],
            ] : [
              ["Priority", "No method for deciding which workflows deserve investment first."],
              ["Systems", "Knowledge, data and actions are fragmented across business systems."],
              ["Accountability", "Outputs lack validation, approval, audit and an accountable owner."],
              ["Operations", "After the demo, quality, cost and failures are not managed."],
            ]).map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="home-section home-proof-section">
        <div className="container">
          <div className="section-intro compact">
            <span className="section-label">{zh ? "工作方式" : "How the work is organized"}</span>
            <h2>{zh ? "业务、Agent、系统和人，必须在同一条责任链上。" : "Business, agents, systems and people belong on one accountable chain."}</h2>
            <p>{zh ? "每一步都要知道输入来自哪里、谁可以执行、什么标准算完成，以及何时必须交给人。" : "Every step needs a source, an execution boundary, a completion standard and a clear point for human control."}</p>
          </div>
          <WorkflowProof locale={locale} />
        </div>
      </section>

      <section className="home-section solutions-showcase">
        <div className="container">
          <div className="section-intro">
            <span className="section-label">{zh ? "从具体流程开始" : "Start with a specific workflow"}</span>
            <h2>{zh ? "六类场景，六种不同的人机分工。" : "Six use cases. Six different divisions of work."}</h2>
            <p>{zh ? "我们不把同一套 Agent 套进所有部门。每个场景都有自己的系统、风险和验收方法。" : "We do not apply one agent pattern everywhere. Each use case has its own systems, risks and acceptance method."}</p>
          </div>
          <div className="solution-index">
            {solutionEntries.map(([slug, value], index) => (
              <a href={`/${locale}/solutions/${slug}`} key={slug}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{value[locale][0]}</h3><p>{value[locale][2]}</p></div>
                <b aria-hidden="true">↗</b>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section delivery-evidence">
        <div className="container delivery-evidence-grid">
          <figure>
            <Image unoptimized src="/pilot-acceptance.jpg" width={1454} height={1090} sizes="(max-width: 900px) 100vw, 48vw" alt={zh ? "业务负责人和工程师共同评审 AI 试点验收清单" : "A business owner and engineer reviewing an AI pilot acceptance checklist"} />
            <figcaption>{zh ? "试点验收不只看输出。还要看失败、介入、权限和运行成本。" : "Pilot acceptance covers outputs, failures, interventions, access and operating cost."}</figcaption>
          </figure>
          <div>
            <span className="section-label">{zh ? "先验证，再扩大" : "Validate before expanding"}</span>
            <h2>{zh ? "试点的目标，是证明一条真实流程可以被管理。" : "The purpose of a pilot is to prove that a real workflow can be managed."}</h2>
            <div className="delivery-checkpoints">
              {(zh ? [
                ["机会诊断", "判断价值、数据条件、系统边界和风险。"],
                ["受控试点", "使用真实样本，明确 Agent 与人的责任。"],
                ["生产建设", "完成权限、集成、测试、部署和监控。"],
                ["持续运营", "用错误和介入数据改进质量与成本。"],
              ] : [
                ["Opportunity diagnosis", "Assess value, data readiness, system boundaries and risk."],
                ["Controlled pilot", "Use real samples and define the roles of agents and people."],
                ["Production build", "Deliver access, integration, testing, deployment and monitoring."],
                ["Ongoing operations", "Improve quality and cost with failure and intervention data."],
              ]).map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
            </div>
            <ArrowLink href={`/${locale}/services`}>{zh ? "查看完整合作流程" : "See the full engagement"}</ArrowLink>
          </div>
        </div>
      </section>

      <section className="home-section production-foundation">
        <div className="container production-foundation-grid">
          <div className="section-intro compact">
            <span className="section-label">{zh ? "工程底座" : "Engineering foundation"}</span>
            <h2>{zh ? "技术不是卖点。可控、可验证和可演进才是。" : "Technology is not the claim. Control, verification and evolution are."}</h2>
            <ArrowLink href={`/${locale}/platform`}>{zh ? "查看平台能力" : "Explore the platform"}</ArrowLink>
          </div>
          <div className="foundation-matrix">
            {(zh ? [
              ["执行", "知识、工具、系统与隔离环境"],
              ["控制", "身份、权限、审批与安全边界"],
              ["验证", "来源、规则、人工确认与质量评估"],
              ["追踪", "状态、工具、模型、成本与任务回放"],
              ["演进", "模型路由、流程调整与能力复用"],
            ] : [
              ["Act", "Knowledge, tools, systems and isolated execution"],
              ["Control", "Identity, access, approvals and security boundaries"],
              ["Verify", "Sources, rules, human review and quality evaluation"],
              ["Trace", "State, tools, models, cost and task replay"],
              ["Evolve", "Model routing, workflow changes and capability reuse"],
            ]).map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="home-section home-case">
        <div className="container home-case-grid">
          <div>
            <span className="section-label">{zh ? "实施证明" : "Delivery evidence"}</span>
            <h2>{zh ? "没有客户授权时，也应该展示具体方法，而不是编造结果。" : "Without client permission, show the method in detail instead of inventing results."}</h2>
            <p>{zh ? "我们用明确标注的典型场景、内部验证和脱敏过程，说明 Agent 如何工作、人在哪里负责、结果如何验收。" : "Clearly labelled scenarios, internal validation and anonymized process evidence show how agents work, where people own decisions and how results are accepted."}</p>
            <ArrowLink href={`/${locale}/cases`}>{zh ? "查看实施证明" : "View delivery evidence"}</ArrowLink>
          </div>
          <div className="case-measure-card">
            <span>{zh ? "典型场景 · 软件研发交付" : "Representative scenario · Engineering delivery"}</span>
            <h3>{zh ? "验收看四类证据" : "Acceptance uses four kinds of evidence"}</h3>
            <dl>
              <div><dt>{zh ? "周期" : "Lead time"}</dt><dd>{zh ? "从需求到可发布" : "From intake to releasable work"}</dd></div>
              <div><dt>{zh ? "质量" : "Quality"}</dt><dd>{zh ? "通过、返工与缺陷类型" : "Acceptance, rework and defect types"}</dd></div>
              <div><dt>{zh ? "介入" : "Intervention"}</dt><dd>{zh ? "人工参与的位置和原因" : "Where and why people intervene"}</dd></div>
              <div><dt>{zh ? "运行" : "Operations"}</dt><dd>{zh ? "失败、成本与恢复" : "Failure, cost and recovery"}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="container closing-cta-grid">
          <h2>{zh ? "带来一个反复发生的流程。我们先判断它是否值得做。" : "Bring one recurring workflow. We will first decide whether it is worth building."}</h2>
          <div>
            <p>{zh ? "适合已有明确业务问题，并计划在未来 3-6 个月启动 AI 项目的企业。" : "For companies with a defined business problem and plans to begin within the next 3-6 months."}</p>
            <a className="button button-light" href={`/${locale}/contact`}>{zh ? "预约业务诊断" : "Book a diagnosis"}<span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </main>
  );
}
