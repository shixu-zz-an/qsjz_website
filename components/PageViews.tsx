import type { Locale } from "@/content/site";
import { industries, pageMeta, solutions } from "@/content/site";
import { ContactForm } from "./ContactForm";

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="section-heading"><span>{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="text-link" href={href}>{children}<span aria-hidden="true">↗</span></a>;
}

function CTA({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <section className="final-cta">
      <div className="container cta-inner">
        <div><span className="eyebrow">{zh ? "从一个流程开始" : "START WITH ONE WORKFLOW"}</span><h2>{zh ? "不知道第一个 AI 项目应该做什么？" : "Not sure which AI project should come first?"}</h2></div>
        <div><p>{zh ? "我们可以先判断哪些场景适合 AI、哪些暂时不值得做，以及第一个试点应该如何设计。" : "We can identify what is suitable, what is not worth doing yet, and how the first pilot should be designed."}</p><a className="button button-light" href={`/${locale}/contact`}>{zh ? "预约 AI 机会诊断" : "Book an AI diagnosis"}<span>↗</span></a><small>{zh ? "适合已有明确流程、希望未来 3–6 个月启动项目的企业" : "For companies with a defined process and a 3–6 month start horizon"}</small></div>
      </div>
    </section>
  );
}

function WorkflowDiagram({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <div className="workflow-panel" aria-label={zh ? "Agent 工作流示意" : "Agent workflow diagram"}>
      <div className="workflow-top"><span><i className="live" />{zh ? "流程运行中" : "Workflow running"}</span><code>QS-0248</code></div>
      <div className="task-source"><small>{zh ? "业务任务" : "BUSINESS TASK"}</small><strong>{zh ? "整理客户需求并生成交付计划" : "Turn client requirements into a delivery plan"}</strong><span>{zh ? "来自 CRM · 权限已验证" : "From CRM · Access verified"}</span></div>
      <div className="agent-row">
        <div><span>01</span><strong>{zh ? "规划 Agent" : "Planning agent"}</strong><small>{zh ? "拆解任务与依赖" : "Break down work"}</small></div>
        <b>→</b>
        <div><span>02</span><strong>{zh ? "执行 Agent" : "Execution agent"}</strong><small>{zh ? "检索知识并起草" : "Retrieve and draft"}</small></div>
        <b>→</b>
        <div className="human"><span>03</span><strong>{zh ? "人工确认" : "Human review"}</strong><small>{zh ? "确认范围与风险" : "Approve scope and risk"}</small></div>
      </div>
      <div className="workflow-result"><span>✓</span><div><small>{zh ? "已生成" : "DELIVERED"}</small><strong>{zh ? "交付计划 · 引用 12 项来源 · 完整运行记录" : "Delivery plan · 12 cited sources · Full run log"}</strong></div><em>4m 36s</em></div>
    </div>
  );
}

export function HomeView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const problems = zh ? [
    ["01", "不知道从哪里开始", "场景很多，却无法判断业务价值、实施成本和优先级。"],
    ["02", "Demo 无法进入生产", "演示可用，但没有权限、异常处理、监控和验收标准。"],
    ["03", "知识与系统分散", "Agent 找不到正确资料，也无法在现有系统中完成任务。"],
    ["04", "结果不够稳定", "缺少引用、验证、重试和人工确认，业务不敢真正使用。"],
    ["05", "流程跨越多个部门", "任务在消息、表格和系统之间流转，责任和状态难以追踪。"],
    ["06", "没有持续维护团队", "一次性项目上线后，无人分析错误、更新知识和优化成本。"],
  ] : [
    ["01", "No clear starting point", "There are many ideas, but no way to rank value, cost and feasibility."],
    ["02", "The demo cannot ship", "It works in a demo but lacks permissions, exception handling, monitoring and acceptance criteria."],
    ["03", "Knowledge and systems are fragmented", "Agents cannot find trusted information or complete work in existing systems."],
    ["04", "Results are not dependable", "Without citations, validation, retries and review, the business cannot rely on outputs."],
    ["05", "Work crosses departments", "Tasks move through messages, sheets and systems with unclear ownership and status."],
    ["06", "No team to operate it", "After launch, nobody reviews errors, maintains knowledge or optimizes cost."],
  ];
  const stages = zh ? ["AI 机会诊断", "业务与流程梳理", "方案与原型设计", "小范围试点", "生产部署", "持续运营与优化"] : ["Opportunity diagnosis", "Process discovery", "Solution design", "Controlled pilot", "Production deployment", "Operate & improve"];
  return (
    <>
      <main id="main">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow"><i />{zh ? "企业 AI 工程合作伙伴" : "ENTERPRISE AI ENGINEERING PARTNER"}</span>
              <h1>{zh ? <>帮助中小企业，<br />把 <em>AI</em> 真正放进业务流程</> : <>Build AI workflows<br />that work in <em>production</em></>}</h1>
              <p>{zh ? "从业务梳理、流程设计到 Agent 建设和生产部署，我们帮助企业完成第一批可运行、可管理、可持续优化的 AI 工作流。" : "From process discovery and workflow design to agent engineering and production deployment, we help growing companies launch their first governed AI workflows."}</p>
              <div className="hero-actions"><a className="button" href={`/${locale}/contact`}>{zh ? "预约 AI 机会诊断" : "Book an AI diagnosis"}<span>↗</span></a><a className="button button-secondary" href={`/${locale}/services`}>{zh ? "查看我们如何交付" : "See how we deliver"}<span>→</span></a></div>
              <div className="hero-note"><span>01</span><p>{zh ? "先验证一个边界清晰、结果可衡量的流程，再决定是否扩大投入。" : "Validate one bounded, measurable workflow before expanding the investment."}</p></div>
            </div>
            <WorkflowDiagram locale={locale} />
          </div>
        </section>

        <section className="thesis section">
          <div className="container thesis-grid">
            <span className="section-index">01 / {zh ? "判断" : "POINT OF VIEW"}</span>
            <div><h2>{zh ? <>企业不缺 AI 工具，缺的是<br /><em>能进入生产环境</em>的 AI 流程</> : <>Tools are abundant.<br /><em>Production workflows</em> are not.</>}</h2><p>{zh ? "ChatGPT、Claude 和 Copilot 已经提升了个人效率。但企业级 AI 还必须连接知识、系统、身份、权限和责任。模型只是其中一个组件；真正困难的是让每一步可执行、可验证、可追踪。" : "Assistants already improve individual productivity. Enterprise AI must also connect knowledge, systems, identity, permissions and accountability. The model is one component; the hard part is making every step executable, verifiable and traceable."}</p></div>
          </div>
        </section>

        <section className="section problems">
          <div className="container">
            <SectionHeading eyebrow={zh ? "企业正在遇到的现实阻力" : "WHERE PROJECTS STALL"} title={zh ? "从“AI 能做什么”转向“这个流程如何落地”" : "Move from what AI can do to how this workflow can work"} copy={zh ? "这些问题通常不是更换一个模型就能解决。" : "A different model rarely solves these issues on its own."} />
            <div className="problem-grid">{problems.map(([n, title, copy]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
          </div>
        </section>

        <section className="section approach">
          <div className="container">
            <SectionHeading eyebrow={zh ? "我们的工作范围" : "HOW WE WORK"} title={zh ? "从业务判断到生产运营，保持同一条责任链" : "One accountable path from business case to production"} />
            <div className="layer-grid">
              {(zh ? [
                ["01", "业务与流程", ["AI 机会识别", "业务访谈与流程梳理", "任务拆解与 ROI 判断"], "先回答为什么做、从哪里做。"],
                ["02", "Agent 与平台建设", ["Agent 角色与协作", "知识、工具与系统接入", "人工确认与权限设计"], "把流程翻译成可执行系统。"],
                ["03", "生产交付", ["部署、验证与监控", "成本、日志与质量评估", "持续运营与扩展"], "让系统能长期安全运行。"],
              ] : [
                ["01", "Business & process", ["Opportunity mapping", "Interviews and process discovery", "Task decomposition and ROI"], "Decide why to build and where to begin."],
                ["02", "Agents & platform", ["Agent roles and collaboration", "Knowledge, tools and integrations", "Human review and permissions"], "Translate the workflow into an executable system."],
                ["03", "Production delivery", ["Deploy, validate and monitor", "Cost, logs and quality", "Operate and expand"], "Keep it safe and useful over time."],
              ]).map(([n, title, items, copy]) => <article key={n as string}><span>{n as string}</span><h3>{title as string}</h3><ul>{(items as string[]).map(item => <li key={item}>{item}</li>)}</ul><p>{copy as string}</p></article>)}
            </div>
          </div>
        </section>

        <section className="section solutions-section">
          <div className="container">
            <SectionHeading eyebrow={zh ? "核心解决方案" : "SOLUTIONS"} title={zh ? "选择一个业务结果明确的起点" : "Choose a starting point with a clear business outcome"} copy={zh ? "每个方案都从现有流程、人机分工与验收方式开始。" : "Each solution begins with the current workflow, accountable roles and a way to measure the result."} />
            <div className="solution-grid">{Object.entries(solutions).map(([slug, data], index) => <a className="solution-card" href={`/${locale}/solutions/${slug}`} key={slug}><span>0{index + 1}</span><h3>{data[locale][0]}</h3><p>{data[locale][2]}</p><b>{zh ? "查看方案" : "Explore solution"} ↗</b></a>)}</div>
          </div>
        </section>

        <section className="section delivery">
          <div className="container">
            <SectionHeading eyebrow={zh ? "标准交付方法" : "DELIVERY METHOD"} title={zh ? "先验证价值，再扩大投入" : "Prove value before expanding the investment"} copy={zh ? "多数项目从一个边界清晰、能够量化结果的业务流程开始，不承诺用固定周期套用所有项目。" : "Most engagements begin with one bounded, measurable workflow. We do not force every project into the same timeline."} />
            <ol className="timeline">{stages.map((stage, index) => <li key={stage}><span>0{index + 1}</span><h3>{stage}</h3><p>{zh ? ["判断价值与实施条件", "确认现状、角色与边界", "设计流程与验收标准", "用真实数据验证闭环", "接入权限、监控与运维", "基于运行数据持续改进"][index] : ["Assess value and readiness", "Map roles, systems and boundaries", "Design workflow and acceptance", "Validate with real business data", "Add governance and operations", "Improve from production evidence"][index]}</p></li>)}</ol>
            <div className="delivery-note"><span>✦</span><p>{zh ? "每个阶段都明确：客户需要参与什么、我们交付什么、完成标准是什么。" : "Every stage defines client involvement, our deliverables and the completion criteria."}</p><ArrowLink href={`/${locale}/services`}>{zh ? "查看完整交付方式" : "Explore delivery"}</ArrowLink></div>
          </div>
        </section>

        <section className="section platform-preview">
          <div className="container platform-grid">
            <div><SectionHeading eyebrow={zh ? "平台能力" : "PLATFORM CAPABILITIES"} title={zh ? "技术底座服务于控制、复用和持续运营" : "An engineering foundation for control, reuse and operations"} copy={zh ? "不是把术语堆进项目，而是为每个生产要求提供机制。" : "Technology is only useful when it satisfies a production requirement."} /><ArrowLink href={`/${locale}/platform`}>{zh ? "了解平台能力" : "View platform capabilities"}</ArrowLink></div>
            <div className="capability-list">
              {(zh ? [["Agent 运行与编排", "让任务状态、重试与长周期执行可管理"], ["企业知识与记忆", "在权限范围内检索、引用并更新"], ["隔离执行环境", "控制代码、文件和工具的访问范围"], ["人工介入与审批", "让高风险操作保留明确责任人"], ["权限、日志与审计", "每次调用、决定和人工确认都有记录"], ["模型路由与成本", "按效果、速度、敏感性和成本选择模型"]] : [["Agent runtime & orchestration", "Manage state, retries and long-running tasks"], ["Knowledge & memory", "Retrieve, cite and update within access policies"], ["Isolated execution", "Control access to code, files and tools"], ["Human review", "Keep accountable people on high-risk actions"], ["Permissions & audit", "Record calls, decisions and approvals"], ["Model routing & cost", "Choose by quality, latency, sensitivity and cost"]]).map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div><b>↗</b></article>)}
            </div>
          </div>
        </section>

        <section className="section proof">
          <div className="container">
            <SectionHeading eyebrow={zh ? "典型项目场景 · 示例" : "REPRESENTATIVE SCENARIO · EXAMPLE"} title={zh ? "某 200 人软件企业：从需求输入到发布检查" : "A 200-person software company: from intake to release checks"} copy={zh ? "以下为典型场景示例，不代表已授权客户案例，不包含虚构收益数据。" : "This is a representative scenario, not an approved client case, and contains no invented outcome claims."} />
            <div className="proof-grid">
              <div className="proof-flow">{(zh ? ["需求进入", "规划与拆解", "开发与测试", "人工评审", "发布检查"] : ["Intake", "Plan", "Build & test", "Human review", "Release check"]).map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong>{index < 4 && <b>→</b>}</div>)}</div>
              <div className="proof-facts"><div><small>{zh ? "原有问题" : "BEFORE"}</small><p>{zh ? "需求在聊天与文档中反复流转，任务、验证和项目知识彼此断开。" : "Requirements moved across chats and documents while tasks, validation and knowledge stayed disconnected."}</p></div><div><small>{zh ? "改造重点" : "DESIGN"}</small><p>{zh ? "Agent 负责整理、拆解、执行与检查；产品和研发负责人确认范围、设计与发布。" : "Agents organize, decompose, execute and check; product and engineering owners approve scope, design and release."}</p></div><div><small>{zh ? "验收指标" : "MEASUREMENT"}</small><p>{zh ? "需求到任务的周期、返工次数、测试覆盖、人工介入原因和发布缺陷。" : "Lead time, rework, test coverage, reasons for intervention and release defects."}</p></div></div>
            </div>
          </div>
        </section>
      </main>
      <CTA locale={locale} />
    </>
  );
}

export function IndexView({ locale, type }: { locale: Locale; type: "solutions" | "industries" }) {
  const zh = locale === "zh";
  const meta = pageMeta[type][locale];
  const entries = type === "solutions" ? Object.entries(solutions) : Object.entries(industries);
  return <>
    <PageHero locale={locale} eyebrow={type === "solutions" ? (zh ? "解决方案" : "SOLUTIONS") : (zh ? "行业方案" : "INDUSTRIES")} title={meta[0]} copy={meta[1]} />
    <main className="section"><div className="container"><div className="directory-grid">{entries.map(([slug, value], index) => {
      const data = value[locale] as readonly string[];
      return <a key={slug} href={`/${locale}/${type}/${slug}`}><span>0{index + 1}</span><h2>{data[0]}</h2><p>{data[type === "solutions" ? 2 : 1]}</p><b>{zh ? "查看详情" : "Explore"} ↗</b></a>;
    })}</div></div></main><CTA locale={locale} />
  </>;
}

export function SolutionView({ locale, slug }: { locale: Locale; slug: keyof typeof solutions }) {
  const zh = locale === "zh";
  const data = solutions[slug][locale];
  const steps = zh ? ["接收业务任务与上下文", "检索企业知识并调用系统", "Agent 分工执行与相互检查", "在关键节点请求人工确认", "交付结果、来源与完整记录"] : ["Receive the task and context", "Retrieve knowledge and use systems", "Agents execute and check each other", "Request approval at critical points", "Deliver outputs, sources and a full record"];
  return <>
    <PageHero locale={locale} eyebrow={zh ? "企业 AI 解决方案" : "ENTERPRISE AI SOLUTION"} title={data[0]} copy={data[1]} detail={data[2]} />
    <main>
      <section className="section"><div className="container split-copy"><SectionHeading eyebrow={zh ? "为什么适合 AI 改造" : "WHY THIS WORKFLOW"} title={zh ? "它包含大量可重复的知识工作，同时保留清晰的人类责任" : "It contains repeatable knowledge work with clear human accountability"} /><div><p>{zh ? "传统流程往往依赖个人经验，在消息、文档和多个系统之间切换。AI 适合处理信息理解、资料检索、内容草拟和跨系统任务；涉及责任、财务、安全或对外发布的决定仍由人完成。" : "Traditional processes rely on individual knowledge and switching across messages, documents and systems. AI can understand information, retrieve evidence, draft and act across tools; accountable, financial, safety or publication decisions stay with people."}</p><ul className="check-list">{(zh ? ["高频且输入相对稳定", "结果可以抽样或规则验证", "存在明确流程负责人", "可以限定知识和工具范围"] : ["Frequent with reasonably stable inputs", "Outputs can be sampled or checked", "A process owner is accountable", "Knowledge and tool access can be bounded"]).map(x => <li key={x}>{x}</li>)}</ul></div></div></section>
      <section className="section alt"><div className="container"><SectionHeading eyebrow={zh ? "改造后的流程" : "TARGET WORKFLOW"} title={zh ? "Agent 执行，人负责目标、例外和关键决定" : "Agents execute; people own goals, exceptions and decisions"} /><ol className="process-list">{steps.map((step, index) => <li key={step}><span>0{index + 1}</span><h3>{step}</h3><p>{zh ? ["明确任务、数据范围与完成标准。", "所有资料按身份和权限过滤。", "规划、执行与验证角色各自留痕。", "信息不足、异常或高风险时暂停。", "输出可追溯，并进入质量评估。"][index] : ["Define scope, data and completion criteria.", "Filter all sources through identity and access.", "Planning, execution and validation leave evidence.", "Pause for missing information, exceptions or risk.", "Make outputs traceable and evaluate quality."][index]}</p></li>)}</ol></div></section>
      <section className="section"><div className="container detail-grid"><InfoBlock title={zh ? "常见系统接入" : "Typical integrations"} items={zh ? ["企业文档与知识库", "CRM / ERP / 工单系统", "邮件与协作工具", "数据库和内部 API"] : ["Knowledge and document systems", "CRM, ERP and ticketing", "Email and collaboration", "Databases and internal APIs"]} /><InfoBlock title={zh ? "风险与控制" : "Risks and controls"} items={zh ? ["权限越界：最小权限与审批", "结果错误：引用、验证与抽检", "流程中断：重试、超时与升级", "成本波动：模型路由与预算"] : ["Overreach: least privilege and approvals", "Incorrect output: citations and validation", "Failure: retries, timeouts and escalation", "Cost: model routing and budgets"]} /><InfoBlock title={zh ? "项目衡量" : "How to measure"} items={zh ? ["单次任务处理时间", "人工返工与介入原因", "输出通过率与错误类型", "运行成本与业务周期"] : ["Cycle time per task", "Rework and intervention reasons", "Acceptance rate and error types", "Run cost and business lead time"]} /></div></section>
      <FAQ locale={locale} />
    </main><CTA locale={locale} />
  </>;
}

function InfoBlock({ title, items }: { title: string; items: string[] }) {
  return <article className="info-block"><h3>{title}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></article>;
}

function FAQ({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const items = zh ? [["第一个试点应该做多大？", "优先选择一个流程、一个责任团队和一组可量化指标。试点需要接近真实业务，但不同时覆盖所有部门。"], ["是否必须更换现有系统？", "通常不需要。我们优先通过 API、数据库或受控工具接入现有系统，再判断哪些环节确实需要调整。"], ["Agent 的结果如何保证？", "不承诺 100% 准确。通过范围限制、来源引用、规则验证、抽样评估和关键节点人工审核共同控制。"]] : [["How large should the first pilot be?", "Prefer one workflow, one accountable team and a measurable set of outcomes. It should be close to real work without spanning every department."], ["Do we need to replace current systems?", "Usually not. We integrate through APIs, databases or governed tools before deciding what truly needs to change."], ["How do you make agent output dependable?", "We do not promise 100% accuracy. Boundaries, citations, validation, evaluation and human review work together."]];
  return <section className="section faq-section"><div className="container faq-grid"><SectionHeading eyebrow="FAQ" title={zh ? "开始前常见问题" : "Questions before you begin"} /><div>{items.map(([q, a], index) => <details key={q} open={index === 0}><summary>{q}<span>＋</span></summary><p>{a}</p></details>)}</div></div></section>;
}

export function IndustryView({ locale, slug }: { locale: Locale; slug: keyof typeof industries }) {
  const zh = locale === "zh";
  const data = industries[slug][locale];
  return <>
    <PageHero locale={locale} eyebrow={zh ? "行业 AI 方案" : "AI BY INDUSTRY"} title={data[0]} copy={data[1]} />
    <main>
      <section className="section"><div className="container"><SectionHeading eyebrow={zh ? "场景选择" : "USE-CASE SELECTION"} title={zh ? "优先改造高频、资料密集且可以验证的流程" : "Prioritize frequent, information-heavy and verifiable workflows"} /><div className="detail-grid"><InfoBlock title={zh ? "适合起步" : "Good starting points"} items={zh ? ["知识检索与资料整理", "工单、消息和表单分类", "报告与交付物草拟", "跨系统查询与任务跟进"] : ["Knowledge retrieval and research", "Ticket, message and form classification", "Drafting reports and deliverables", "Cross-system queries and follow-up"]} /><InfoBlock title={zh ? "谨慎处理" : "Higher-risk areas"} items={zh ? ["影响人身安全的决定", "高金额或不可逆操作", "缺少责任人的对外发布", "无法获得合法权限的数据"] : ["Safety-critical decisions", "High-value or irreversible actions", "External publication without an owner", "Data without legitimate access"]} /><InfoBlock title={zh ? "常见基础" : "Typical foundations"} items={zh ? ["文档与业务知识", "身份、角色与权限体系", "现有业务系统 API", "历史任务与质量样本"] : ["Documents and business knowledge", "Identity, roles and permissions", "Existing system APIs", "Historical tasks and quality samples"]} /></div></div></section>
      <section className="section alt"><div className="container split-copy"><SectionHeading eyebrow={zh ? "交付原则" : "DELIVERY"} title={zh ? "行业经验不能替代业务现场的流程梳理" : "Industry patterns do not replace discovery in your operation"} /><div><p>{zh ? "同一行业中的两家公司，也可能拥有完全不同的数据基础、审批责任和系统边界。我们会用行业方案缩短判断时间，但试点范围仍由真实流程、风险和验收条件决定。" : "Two companies in the same industry can have very different data, approval ownership and system boundaries. Industry patterns accelerate discovery, but the real workflow and acceptance criteria define the pilot."}</p><ArrowLink href={`/${locale}/services`}>{zh ? "查看诊断与试点方法" : "See diagnosis and pilot method"}</ArrowLink></div></div></section>
      <FAQ locale={locale} />
    </main><CTA locale={locale} />
  </>;
}

export function PlatformView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const caps = zh ? [
    ["01", "Agent Runtime", "接收任务、管理上下文、调用工具并返回可验证结果。"],
    ["02", "多 Agent 协作", "让规划、执行、验证、审核和汇报角色分工，而非让一个 Agent 包办。"],
    ["03", "工作流编排", "支持顺序、并行、分支、重试、超时、定时、长任务和状态恢复。"],
    ["04", "企业知识与记忆", "按权限检索、引用和更新知识，保留会话、任务与长期业务记忆。"],
    ["05", "独立执行环境", "每项任务在隔离环境处理文件、代码、数据和浏览器操作，限制资源与访问。"],
    ["06", "模型路由", "按效果、速度、成本和数据敏感性选择模型，兼容国内外与私有模型。"],
    ["07", "工具与系统接入", "连接 API、数据库、CRM、ERP、工单、代码仓库、协作与文档系统。"],
    ["08", "Human in the Loop", "信息不足时提问，高风险操作确认，异常升级，发布前审批。"],
    ["09", "权限与安全", "身份映射、最小权限、工具授权、数据隔离、敏感操作审批和日志审计。"],
    ["10", "可观测性", "查看状态、工具与模型调用、成本、耗时、失败原因、人工记录和质量评估。"],
  ] : [
    ["01", "Agent runtime", "Receive tasks, manage context, use tools and return verifiable results."],
    ["02", "Multi-agent collaboration", "Separate planning, execution, validation, review and reporting instead of one agent doing everything."],
    ["03", "Workflow orchestration", "Sequence, parallelism, branches, retries, timeouts, schedules, long jobs and recovery."],
    ["04", "Knowledge & memory", "Retrieve, cite and update governed knowledge with conversation, task and long-term memory."],
    ["05", "Isolated execution", "Process code, files, data and browser work in resource-limited environments."],
    ["06", "Model routing", "Choose models by quality, speed, cost and sensitivity across providers and private deployments."],
    ["07", "Systems & tools", "Connect APIs, databases, CRM, ERP, tickets, code, collaboration and document systems."],
    ["08", "Human in the loop", "Ask for missing context, approve risk, escalate exceptions and sign off releases."],
    ["09", "Permissions & security", "Identity mapping, least privilege, tool grants, isolation, approvals and audit logs."],
    ["10", "Observability", "Inspect state, calls, cost, latency, failures, interventions and quality evaluations."],
  ];
  const meta = pageMeta.platform[locale];
  return <><PageHero locale={locale} eyebrow={zh ? "平台能力" : "PLATFORM"} title={meta[0]} copy={meta[1]} /><main className="section"><div className="container capability-catalog">{caps.map(([n, title, copy]) => <article key={n}><span>{n}</span><div><h2>{title}</h2><p>{copy}</p></div><em>{zh ? "业务价值" : "BUSINESS VALUE"} · {zh ? "控制与复用" : "CONTROL & REUSE"}</em></article>)}</div></main><CTA locale={locale} /></>;
}

export function ServicesView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const meta = pageMeta.services[locale];
  const phases = zh ? [["AI 机会诊断", "形成机会清单、场景优先级、风险判断和首个试点建议。", "完成：确认一个值得验证且条件具备的流程"], ["AI 试点项目", "用真实数据和参与者验证流程、系统接入、人工分工与指标。", "完成：证明闭环可运行并估算生产化成本"], ["生产建设", "完成架构、Agent、工作流、权限、集成、测试、部署与培训。", "完成：通过验收并具备监控和运维责任"], ["持续优化", "分析错误、维护知识、调整流程和模型、控制成本并扩展能力。", "完成：按周期复盘指标与改进清单"]] : [["Opportunity diagnosis", "Produce an opportunity map, priorities, risks and a recommended first pilot.", "Complete: one valuable and feasible workflow is selected"], ["AI pilot", "Validate the process, systems, human roles and measures with real business data.", "Complete: the loop works and production cost is understood"], ["Production build", "Deliver architecture, agents, workflows, access, integrations, testing, deployment and training.", "Complete: acceptance is met with monitoring and ownership"], ["Continuous improvement", "Review errors, maintain knowledge, adjust flows and models, manage cost and expand.", "Complete: periodic measures and improvement backlog"]];
  return <><PageHero locale={locale} eyebrow={zh ? "服务与交付" : "SERVICES & DELIVERY"} title={meta[0]} copy={meta[1]} /><main><section className="section"><div className="container service-stack">{phases.map(([title, copy, done], index) => <article key={title}><span>0{index + 1}</span><div><h2>{title}</h2><p>{copy}</p></div><strong>{done}</strong></article>)}</div></section><section className="section alt"><div className="container"><SectionHeading eyebrow={zh ? "合作方式" : "ENGAGEMENT MODELS"} title={zh ? "按问题边界与合作阶段选择，而非套用虚假固定报价" : "Choose by scope and stage—not a fabricated fixed price"} /><div className="detail-grid"><InfoBlock title={zh ? "固定范围试点" : "Fixed-scope pilot"} items={[zh ? "适合单一流程价值验证" : "For a single workflow validation", zh ? "明确范围、数据和验收" : "Defined scope, data and acceptance"]} /><InfoBlock title={zh ? "项目制交付" : "Project delivery"} items={[zh ? "适合生产系统建设" : "For production system delivery", zh ? "分阶段里程碑和责任" : "Staged milestones and ownership"]} /><InfoBlock title={zh ? "长期工程合作" : "Ongoing engineering"} items={[zh ? "适合持续建设多个流程" : "For expanding across workflows", zh ? "运营、平台与顾问支持" : "Operations, platform and advisory"]} /></div></div></section></main><CTA locale={locale} /></>;
}

export function CasesView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const meta = pageMeta.cases[locale];
  const cases = zh ? [["典型场景", "某 200 人软件企业", "研发交付流程", "需求到任务、开发、测试和发布检查由多个 Agent 协作，产品与研发负责人保留关键评审。"], ["内部验证", "企业知识任务", "知识检索与报告生成", "Agent 在权限范围内引用多份资料，验证 Agent 检查来源与冲突，人工确认最终结论。"], ["典型场景", "零售运营团队", "工单与客户反馈", "自动分类、检索和起草，异常与敏感回复升级人工；衡量周期、通过率与升级原因。"]] : [["Representative scenario", "200-person software company", "Engineering delivery", "Multiple agents connect intake, planning, development, testing and release checks while accountable owners review key steps."], ["Internal validation", "Enterprise knowledge work", "Research and report generation", "Agents cite governed sources, a validation agent checks evidence and conflicts, and a person approves the conclusion."], ["Representative scenario", "Retail operations team", "Tickets and feedback", "Classify, retrieve and draft automatically; escalate exceptions and sensitive responses; measure cycle time, acceptance and escalation." ]];
  return <><PageHero locale={locale} eyebrow={zh ? "案例" : "CASES"} title={meta[0]} copy={meta[1]} /><main className="section"><div className="container case-list">{cases.map(([label, company, title, copy], index) => <article key={title}><span>{label} · 0{index + 1}</span><div><small>{company}</small><h2>{title}</h2><p>{copy}</p></div><em>{zh ? "不含虚构客户与收益数据" : "No invented client or outcome data"}</em></article>)}</div></main><CTA locale={locale} /></>;
}

export function InsightsView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const meta = pageMeta.insights[locale];
  const articles = zh ? [["企业 AI 转型", "如何选择第一个企业 AI 试点项目", "从业务频率、可验证性、数据条件和责任边界判断一个场景是否适合先做。", "2026-07-26"], ["Agent 工程", "Demo 到生产环境之间，真正缺少什么", "模型之外，权限、系统接入、状态、验证、人工介入和运维决定项目能否上线。", "2026-07-20"], ["AI 工作流", "Agent 与传统自动化应该如何分工", "规则稳定的步骤交给自动化，语言理解与动态判断交给 Agent，高风险决定交给人。", "2026-07-12"]] : [["Enterprise AI", "How to choose your first enterprise AI pilot", "Assess frequency, verifiability, data readiness and accountability before selecting a first use case.", "26 Jul 2026"], ["Agent engineering", "What is missing between a demo and production", "Beyond the model, permissions, integrations, state, validation, human review and operations decide whether it ships.", "20 Jul 2026"], ["AI workflows", "How agents and traditional automation should work together", "Use deterministic automation for stable rules, agents for language and judgment, and people for accountable decisions.", "12 Jul 2026"]];
  return <><PageHero locale={locale} eyebrow={zh ? "知识中心" : "INSIGHTS"} title={meta[0]} copy={meta[1]} /><main className="section"><div className="container insight-layout"><aside><strong>{zh ? "主题" : "TOPICS"}</strong>{(zh ? ["企业 AI 转型", "Agent", "AI 工作流", "AI 研发", "企业知识", "工程实践"] : ["Enterprise AI", "Agents", "AI workflows", "AI engineering", "Knowledge", "Engineering practice"]).map(x => <span key={x}>{x}</span>)}</aside><div className="article-list">{articles.map(([cat, title, copy, date], index) => <a href={index === 0 ? `/${locale}/insights/first-ai-pilot` : "#"} key={title}><span>{cat}</span><h2>{title}</h2><p>{copy}</p><small>{date} · {zh ? "8 分钟阅读" : "8 min read"} <b>↗</b></small></a>)}</div></div></main><CTA locale={locale} /></>;
}

export function ArticleView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return <main className="article-page"><div className="article-hero container"><span>{zh ? "企业 AI 转型" : "ENTERPRISE AI"} · 2026-07-26</span><h1>{zh ? "如何选择第一个企业 AI 试点项目" : "How to choose your first enterprise AI pilot"}</h1><p>{zh ? "第一个项目不应该选择最炫目的场景，而应该选择边界清晰、能接近真实业务、结果可以量化并且有明确负责人的流程。" : "Your first project should not be the most impressive demo. It should be bounded, close to real work, measurable and owned by an accountable person."}<br /><small>{zh ? "清松极智研究团队 · 8 分钟阅读" : "Qingsong Research · 8 min read"}</small></p></div><div className="container article-layout"><aside><strong>{zh ? "目录" : "CONTENTS"}</strong><a href="#criteria">{zh ? "四个选择标准" : "Four criteria"}</a><a href="#avoid">{zh ? "不适合先做的场景" : "What to avoid"}</a><a href="#pilot">{zh ? "试点如何设计" : "Pilot design"}</a></aside><article><p className="lead">{zh ? "选择第一个场景的目标不是证明 AI 很强，而是让企业学会如何用真实流程、真实数据和真实责任建立一套可复制的交付方法。" : "The goal is not to prove that AI is impressive. It is to learn a repeatable delivery method with real workflows, data and accountability."}</p><h2 id="criteria">{zh ? "四个选择标准" : "Four selection criteria"}</h2><h3>{zh ? "1. 发生频率足够高" : "1. It happens often enough"}</h3><p>{zh ? "低频任务很难积累样本，也难以验证投入。优先观察团队每周都在重复处理的资料、消息、工单、报告和跨系统任务。" : "Infrequent work produces little evidence and makes investment hard to assess. Look for documents, messages, tickets, reports and cross-system tasks repeated every week."}</p><h3>{zh ? "2. 输出可以验证" : "2. Output can be verified"}</h3><p>{zh ? "好的试点能够定义通过标准：来源是否正确、字段是否齐全、规则是否满足、人工是否接受、周期是否缩短。" : "A good pilot has acceptance criteria: correct sources, complete fields, satisfied rules, human acceptance and measurable lead time."}</p><h3>{zh ? "3. 数据和权限可以获得" : "3. Data and access are available"}</h3><p>{zh ? "没有合法、稳定的数据来源，Agent 只能停留在演示。开始前确认知识范围、系统接口、身份映射和敏感信息边界。" : "Without legitimate, stable data, an agent remains a demo. Confirm knowledge scope, system access, identity mapping and sensitive-data boundaries."}</p><h3>{zh ? "4. 有明确流程负责人" : "4. There is an accountable process owner"}</h3><p>{zh ? "负责人定义目标、提供样本、解释例外并参与验收。没有负责人，项目容易不断扩展范围，却无法确认结果是否真正有用。" : "The owner defines the goal, provides samples, explains exceptions and accepts results. Without one, scope expands while value remains unclear."}</p><h2 id="avoid">{zh ? "不适合优先选择的场景" : "What not to choose first"}</h2><p>{zh ? "不要把高风险、不可逆、样本极少或依赖大量隐性经验的任务作为第一个项目，也不要同时跨越过多部门和系统。它们可能有价值，但不适合作为组织学习 AI 工程方法的起点。" : "Avoid starting with high-risk, irreversible, low-sample work or tasks dominated by tacit knowledge. Also avoid spanning too many teams and systems. These may be valuable later, but are poor first learning environments."}</p><h2 id="pilot">{zh ? "一个合格试点应该回答什么" : "What a credible pilot should answer"}</h2><ul><li>{zh ? "在真实输入下，端到端流程能否稳定完成？" : "Can the end-to-end workflow complete with real inputs?"}</li><li>{zh ? "哪些节点必须由人确认，原因是什么？" : "Where must people intervene, and why?"}</li><li>{zh ? "输出质量、周期和成本如何衡量？" : "How are quality, lead time and cost measured?"}</li><li>{zh ? "进入生产还缺少哪些权限、系统和运维条件？" : "What access, integrations and operational controls are missing for production?"}</li></ul><div className="article-callout"><strong>{zh ? "下一步" : "NEXT STEP"}</strong><p>{zh ? "把一个候选流程的输入、参与角色、当前耗时和错误类型写在一页纸上，通常就能开始第一次机会判断。" : "Put one candidate workflow’s inputs, roles, current effort and error types on a single page. That is usually enough to begin an opportunity assessment."}</p><ArrowLink href={`/${locale}/contact`}>{zh ? "预约 AI 机会诊断" : "Book an AI diagnosis"}</ArrowLink></div></article></div></main>;
}

export function AboutView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const meta = pageMeta.about[locale];
  return <><PageHero locale={locale} eyebrow={zh ? "关于清松极智" : "ABOUT QINGSONG"} title={meta[0]} copy={meta[1]} /><main><section className="section"><div className="container belief-grid"><div><SectionHeading eyebrow={zh ? "我们相信" : "WE BELIEVE"} title={zh ? "流程比模型更重要，责任比自动化率更重要" : "Process matters more than the model; accountability more than automation rate"} /></div><div className="belief-list">{(zh ? ["AI 应该进入真实业务，而不是停留在 Demo", "Agent 必须有明确职责、知识和权限边界", "关键结果必须可验证，重要操作必须可追踪", "企业应该从小场景逐步建立自己的 AI 能力"] : ["AI should enter real work, not stop at demos", "Agents need defined duties, knowledge and permissions", "Critical outputs must be verifiable and actions traceable", "Companies should build AI capability from a small starting point"]).map((x, i) => <p key={x}><span>0{i + 1}</span>{x}</p>)}</div></div></section><section className="section alt"><div className="container split-copy"><SectionHeading eyebrow={zh ? "我们不做" : "WHAT WE DO NOT DO"} title={zh ? "不为展示效果扩大承诺" : "We do not expand promises for presentation value"} /><ul className="plain-list">{(zh ? ["不承诺完全无人化或无法验证的效率数字", "不强迫客户更换全部现有系统", "不把所有问题归结为模型能力", "没有明确业务价值时不扩大项目范围"] : ["No promises of full autonomy or unverifiable efficiency", "No forced replacement of every existing system", "No blaming every problem on model capability", "No scope expansion without demonstrated value"]).map(x => <li key={x}>{x}</li>)}</ul></div></section></main><CTA locale={locale} /></>;
}

export function ContactView({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const meta = pageMeta.contact[locale];
  return <main className="contact-page"><PageHero locale={locale} eyebrow={zh ? "联系咨询" : "CONTACT"} title={meta[0]} copy={meta[1]} /><section className="section"><div className="container contact-grid"><div><span className="section-index">{zh ? "适合这样的企业" : "A GOOD FIT"}</span><h2>{zh ? "有明确流程，希望在未来 3–6 个月启动" : "You have a defined workflow and plan to start in 3–6 months"}</h2><ul className="check-list">{(zh ? ["流程每周重复发生并消耗明显时间", "业务负责人愿意参与梳理与验收", "可以提供脱敏样本或系统接入条件", "接受从小范围试点开始验证"] : ["The workflow repeats weekly and consumes meaningful time", "A process owner can join discovery and acceptance", "De-identified samples or system access are possible", "You are willing to begin with a controlled pilot"]).map(x => <li key={x}>{x}</li>)}</ul><div className="contact-direct"><small>{zh ? "也可以直接邮件联系" : "OR EMAIL US"}</small><a href="mailto:contact@qingsong.ai">contact@qingsong.ai ↗</a></div></div><ContactForm locale={locale} /></div></section></main>;
}

export function LegalView({ locale, type }: { locale: Locale; type: "privacy" | "cookies" | "terms" }) {
  const zh = locale === "zh";
  const meta = pageMeta[type][locale];
  const paragraphs = type === "privacy" ? (zh ? [["我们收集什么", "当你提交咨询时，我们收集姓名、公司、联系方式和你主动提供的业务背景。请勿通过公开表单提交敏感个人信息、商业秘密或受监管数据。"], ["如何使用", "信息仅用于评估需求、回复咨询、安排沟通和改进服务。未经许可，我们不会出售联系方式或用于无关营销。"], ["保留与权利", "信息按业务沟通所需期限保留。你可以通过 contact@qingsong.ai 请求访问、更正或删除。生产上线前将根据实际数据处理方补充完整说明。"]] : [["What we collect", "When you submit an inquiry, we collect your name, company, contact details and the business context you provide. Do not submit sensitive personal data or confidential information through the public form."], ["How we use it", "We use the information to assess needs, respond, arrange discussions and improve services. We do not sell contact details or use them for unrelated marketing."], ["Retention and rights", "Information is kept as needed for the business discussion. Contact contact@qingsong.ai to request access, correction or deletion. Production launch requires a final policy reflecting actual processors."]]) : type === "cookies" ? (zh ? [["必要功能", "网站可使用必要存储来记住语言或隐私选择。这些功能不用于跨站追踪。"], ["可选分析", "GA4、百度统计或 Plausible 只有在配置并获得所需同意后加载。你可以撤回同意。"], ["当前状态", "首版未默认启用任何第三方分析 ID；上线负责人需要根据部署地区完成配置。"]] : [["Essential functions", "The site may use essential storage for language or privacy preferences. It is not used for cross-site tracking."], ["Optional analytics", "GA4, Baidu Analytics or Plausible load only when configured and the required consent has been obtained. Consent can be withdrawn."], ["Current status", "No third-party analytics ID is enabled by default. The production owner must configure this for the deployment region."]]) : (zh ? [["使用范围", "本网站内容用于介绍清松极智的一般能力与合作方式，不构成报价、服务承诺或专业意见。"], ["知识产权", "网站原创内容和品牌材料受适用法律保护。合理引用应注明来源，商业使用需获得授权。"], ["责任边界", "具体项目的范围、交付、数据处理、保密与责任以双方签署的协议为准。"]] : [["Scope", "This site describes Qingsong’s general capabilities and ways of working. It is not a quote, service commitment or professional advice."], ["Intellectual property", "Original site content and brand materials are protected by applicable law. Reasonable citation requires attribution; commercial reuse needs permission."], ["Liability", "Project scope, delivery, data processing, confidentiality and liability are governed by the agreement signed for that engagement."]]);
  return <main className="legal-page"><PageHero locale={locale} eyebrow={zh ? "法律与合规" : "LEGAL"} title={meta[0]} copy={meta[1]} /><section className="section"><article className="container legal-copy"><p className="updated">{zh ? "最后更新：2026 年 7 月 26 日" : "Last updated: 26 July 2026"}</p>{paragraphs.map(([title, copy]) => <section key={title}><h2>{title}</h2><p>{copy}</p></section>)}</article></section></main>;
}

function PageHero({ locale, eyebrow, title, copy, detail }: { locale: Locale; eyebrow: string; title: string; copy: string; detail?: string }) {
  const zh = locale === "zh";
  return <header className="page-hero"><div className="container"><span className="eyebrow"><i />{eyebrow}</span><h1>{title}</h1><p>{copy}</p>{detail && <small>{detail}</small>}<div className="page-hero-actions"><a className="button" href={`/${locale}/contact`}>{zh ? "预约 AI 诊断" : "Book AI diagnosis"} ↗</a>{detail && <a className="text-link" href="#main-content">{zh ? "查看方案结构" : "Explore workflow"} ↓</a>}</div></div></header>;
}
