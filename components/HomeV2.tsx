import Image from "next/image";
import type { Locale } from "@/content/site";
import { solutions } from "@/content/site";

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="text-link" href={href}>{children}<span aria-hidden="true">↗</span></a>;
}

export function HomeV2({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const solutionEntries = Object.entries(solutions);

  return (
    <>
      <main id="main" className="home-v2">
        <section className="hero-v2">
          <div className="container hero-v2-grid">
            <div className="hero-v2-copy">
              <span className="hero-v2-kicker">{zh ? "企业 AI 工程合作伙伴" : "Enterprise AI engineering partner"}</span>
              <h1>{zh ? <>把 AI 做进业务，<br />而不是做成演示。</> : <>Put AI into the work,<br />not another demo.</>}</h1>
              <p>{zh ? "从一个值得改造的流程开始，完成业务梳理、系统接入、生产交付和持续运营。" : "Start with one worthwhile process, then take it through discovery, integration, production and operation."}</p>
              <div className="hero-v2-actions">
                <a className="button" href={`/${locale}/contact`}>{zh ? "预约业务诊断" : "Book a diagnosis"}<span aria-hidden="true">↗</span></a>
                <a className="hero-v2-secondary" href={`/${locale}/services`}>{zh ? "了解交付方法" : "How we deliver"}<span aria-hidden="true">→</span></a>
              </div>
            </div>
            <figure className="hero-v2-photo">
              <Image src="/workshop-v2.jpg" width={1536} height={1024} priority alt={zh ? "团队围绕业务流程图进行工作坊讨论" : "A team reviewing a business process during a working session"} />
              <figcaption>{zh ? "业务流程工作坊：先把真实工作看清楚，再决定 AI 应该出现在哪里。" : "Process workshop: understand the work before deciding where AI belongs."}</figcaption>
            </figure>
          </div>
        </section>

        <section className="principle-strip" aria-label={zh ? "项目原则" : "Project principles"}>
          <div className="container">
            <p>{zh ? "从业务问题开始" : "Start with the business problem"}</p>
            <p>{zh ? "用真实数据验证" : "Validate with real data"}</p>
            <p>{zh ? "关键责任保留给人" : "Keep accountable decisions human"}</p>
          </div>
        </section>

        <section className="v2-section diagnosis-v2">
          <div className="container diagnosis-v2-grid">
            <div className="diagnosis-v2-statement">
              <h2>{zh ? "大多数企业 AI 项目，卡住的不是模型。" : "Most enterprise AI projects are not blocked by the model."}</h2>
              <p>{zh ? "真正的问题通常在流程、数据、权限和责任。演示可以绕开这些问题，生产环境不行。" : "The real constraints are process, data, permissions and accountability. A demo can avoid them. Production cannot."}</p>
            </div>
            <div className="diagnosis-v2-findings">
              {(zh ? [
                ["方向不清", "想法很多，但没有一套方法判断什么值得先做。"],
                ["流程断裂", "AI 能给答案，却无法接入系统、推动任务和处理例外。"],
                ["责任缺位", "没有验证、审批和运行记录，业务负责人无法放心使用。"],
              ] : [
                ["Unclear priorities", "There are many ideas, but no method for deciding what is worth doing first."],
                ["Broken workflow", "AI can answer, but cannot reliably act across systems and exceptions."],
                ["Missing accountability", "Without validation, approval and records, the business cannot rely on it."],
              ]).map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
            </div>
          </div>
        </section>

        <section className="v2-section operating-v2">
          <div className="container operating-v2-grid">
            <div className="operating-v2-intro">
              <span className="plain-label">{zh ? "我们的工作" : "What we do"}</span>
              <h2>{zh ? "把咨询、产品和工程放在同一条责任链里。" : "Keep consulting, product and engineering on one accountable path."}</h2>
              <p>{zh ? "不把方案留在 PPT，也不把工程交给不了解业务的人。我们和客户团队一起定义问题、设计流程、完成建设并对上线结果负责。" : "We do not leave the answer in a slide deck or hand implementation to a team that never understood the work."}</p>
              <ArrowLink href={`/${locale}/services`}>{zh ? "查看合作方式" : "See how we work"}</ArrowLink>
            </div>
            <div className="operating-v2-services">
              {(zh ? [
                ["判断", "识别值得改造的流程，明确业务价值、数据条件和风险边界。"],
                ["设计", "重新划分人、Agent 和现有系统之间的职责与交接。"],
                ["建设", "完成知识、工具、权限、工作流和运行环境的工程实现。"],
                ["运营", "用真实运行数据评估质量、成本和下一步改进。"],
              ] : [
                ["Assess", "Find workflows worth changing and clarify value, data readiness and risk."],
                ["Design", "Redefine responsibilities and handoffs across people, agents and systems."],
                ["Build", "Engineer the knowledge, tools, permissions, workflow and runtime."],
                ["Operate", "Use real operating evidence to improve quality, cost and scope."],
              ]).map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
            </div>
          </div>
        </section>

        <section className="v2-section solutions-v2">
          <div className="container">
            <div className="simple-heading">
              <h2>{zh ? "从一个结果明确的业务场景开始。" : "Start with a business outcome you can define."}</h2>
              <p>{zh ? "不同场景需要不同的人机分工和验收方法。选择方案时，我们先看流程，不先看技术名词。" : "Each use case needs its own division of work and acceptance method. We begin with the process, not the terminology."}</p>
            </div>
            <div className="solution-v2-grid">
              {solutionEntries.map(([slug, data], index) => (
                <a className={index < 2 ? "solution-v2-featured" : "solution-v2-compact"} href={`/${locale}/solutions/${slug}`} key={slug}>
                  <div><h3>{data[locale][0]}</h3><p>{data[locale][2]}</p></div><b aria-hidden="true">↗</b>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="v2-section delivery-v2">
          <div className="container delivery-v2-grid">
            <blockquote>{zh ? "试点不是做一个好看的 Demo。它要用真实流程回答：能否稳定运行，哪里必须由人负责。" : "A pilot is not a polished demo. It must show whether the real workflow can run, and where people remain accountable."}</blockquote>
            <div className="delivery-v2-steps">
              {(zh ? [
                ["诊断机会", "访谈流程负责人，确认重复工作、业务成本、数据与系统条件。"],
                ["设计试点", "限定范围，定义 Agent 和人的分工、风险控制与验收指标。"],
                ["进入生产", "完成系统接入、权限、测试、监控、培训和上线支持。"],
                ["持续改进", "复盘错误与介入原因，维护知识，优化质量和运行成本。"],
              ] : [
                ["Diagnose", "Interview the owner and assess recurring work, cost, data and systems."],
                ["Design the pilot", "Bound the scope and define roles, controls and acceptance measures."],
                ["Move to production", "Integrate, govern, test, monitor, train and support launch."],
                ["Improve", "Review failures and interventions, maintain knowledge and optimize operation."],
              ]).map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
              <ArrowLink href={`/${locale}/services`}>{zh ? "了解完整交付方法" : "Explore delivery"}</ArrowLink>
            </div>
          </div>
        </section>

        <section className="v2-section platform-v2">
          <div className="container">
            <div className="platform-v2-title">
              <h2>{zh ? "所有技术，最终只回答五个生产问题。" : "Every technical choice must answer five production questions."}</h2>
              <ArrowLink href={`/${locale}/platform`}>{zh ? "查看工程底座" : "View the engineering foundation"}</ArrowLink>
            </div>
            <div className="production-questions">
              {(zh ? [
                ["能否执行", "连接企业知识、工具和系统，而不止回答问题。"],
                ["能否控制", "按身份、权限和任务范围限制每一次操作。"],
                ["能否验证", "保留来源、检查结果，并在关键节点请求人工确认。"],
                ["能否追踪", "记录模型、工具、耗时、成本、错误和人工介入。"],
                ["能否演进", "支持替换模型、调整流程和复用已经建设的能力。"],
              ] : [
                ["Can it act?", "Connect governed knowledge, tools and systems instead of stopping at answers."],
                ["Can it be controlled?", "Limit each action by identity, permission and task scope."],
                ["Can it be verified?", "Keep sources, check outcomes and request approval at critical points."],
                ["Can it be traced?", "Record models, tools, time, cost, failures and interventions."],
                ["Can it evolve?", "Change models, improve workflows and reuse what has already been built."],
              ]).map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
            </div>
          </div>
        </section>

        <section className="v2-section case-v2">
          <div className="container case-v2-grid">
            <div>
              <span className="plain-label">{zh ? "典型场景示例" : "Representative scenario"}</span>
              <h2>{zh ? "一家软件企业，想缩短从需求到发布的周期。" : "A software company needs a shorter path from requirements to release."}</h2>
              <p className="case-v2-disclosure">{zh ? "这是用于说明方法的典型场景，不是未经授权的客户案例，也不包含虚构收益数据。" : "This scenario explains the method. It is not an unapproved client story and contains no invented results."}</p>
            </div>
            <div className="case-v2-narrative">
              <article><h3>{zh ? "原来的流程" : "Before"}</h3><p>{zh ? "需求散落在会议、聊天和文档里。产品、研发和测试各自整理信息，返工原因很难追踪。" : "Requirements sit across meetings, messages and documents. Product, engineering and QA reconstruct the context separately."}</p></article>
              <article><h3>{zh ? "改造后的分工" : "New division of work"}</h3><p>{zh ? "Agent 负责整理、拆解、起草和检查。产品与研发负责人确认范围、技术判断和发布决定。" : "Agents organize, decompose, draft and check. Product and engineering owners approve scope, technical judgment and release."}</p></article>
              <article><h3>{zh ? "如何验收" : "Acceptance"}</h3><p>{zh ? "观察需求到任务的周期、返工、测试覆盖、人工介入原因和发布缺陷，不使用无法核验的宣传数字。" : "Measure lead time, rework, test coverage, intervention reasons and release defects without unverifiable claims."}</p></article>
              <ArrowLink href={`/${locale}/cases`}>{zh ? "查看更多场景" : "View more scenarios"}</ArrowLink>
            </div>
          </div>
        </section>
      </main>

      <section className="final-cta final-cta-v2">
        <div className="container cta-v2-inner">
          <h2>{zh ? "先判断什么值得做，再讨论怎么做。" : "Decide what is worth building before deciding how."}</h2>
          <div><p>{zh ? "带来一个反复发生的业务流程。我们会一起判断价值、风险和试点边界。" : "Bring one recurring process. We will assess its value, risk and a sensible pilot boundary."}</p><a className="button button-light" href={`/${locale}/contact`}>{zh ? "预约业务诊断" : "Book a diagnosis"}<span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
    </>
  );
}
