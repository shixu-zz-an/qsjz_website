import type { Locale } from "@/content/site";
import { nav } from "@/content/site";

export function Logo({ locale }: { locale: Locale }) {
  return (
    <a className="logo" href={`/${locale}`} aria-label={locale === "zh" ? "清松极智首页" : "Qingsong home"}>
      <span className="logo-monogram" aria-hidden="true">QS</span>
      <span>清松极智<small>ENTERPRISE AI ENGINEERING</small></span>
    </a>
  );
}

export function SiteHeader({ locale, path }: { locale: Locale; path: string }) {
  const other = locale === "zh" ? "en" : "zh";
  const diagnostic = locale === "zh" ? "预约业务诊断" : "Book a diagnosis";
  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Logo locale={locale} />
        <nav className="desktop-nav" aria-label={locale === "zh" ? "主导航" : "Main navigation"}>
          {nav[locale].map(([label, href]) => (
            <a key={href} className={path === href || (href && path.startsWith(href)) ? "active" : ""} href={`/${locale}${href ? `/${href}` : ""}`}>{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="language" href={`/${other}${path ? `/${path}` : ""}`} lang={other}>{other === "zh" ? "中文" : "EN"}</a>
          <a className="button button-small" href={`/${locale}/contact`}>{diagnostic}<span aria-hidden="true">↗</span></a>
        </div>
        <details className="mobile-menu">
          <summary aria-label={locale === "zh" ? "打开导航" : "Open navigation"}><span /><span /></summary>
          <nav>
            {nav[locale].map(([label, href]) => <a key={href} href={`/${locale}${href ? `/${href}` : ""}`}>{label}</a>)}
            <a href={`/${other}${path ? `/${path}` : ""}`}>{other === "zh" ? "中文" : "English"}</a>
            <a className="button" href={`/${locale}/contact`}>{diagnostic}</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo locale={locale} />
          <p>{zh ? "从业务判断到生产运营，把企业流程建设成可执行、可验证、可持续改进的 AI 工作流。" : "From business assessment to live operations, build executable, verifiable and continuously improvable AI workflows."}</p>
        </div>
        <div><strong>{zh ? "业务" : "Explore"}</strong><a href={`/${locale}/solutions`}>{zh ? "解决方案" : "Solutions"}</a><a href={`/${locale}/industries`}>{zh ? "行业方案" : "Industries"}</a><a href={`/${locale}/services`}>{zh ? "服务与交付" : "Services"}</a></div>
        <div><strong>{zh ? "资源" : "Resources"}</strong><a href={`/${locale}/platform`}>{zh ? "平台能力" : "Platform"}</a><a href={`/${locale}/cases`}>{zh ? "案例" : "Cases"}</a><a href={`/${locale}/insights`}>{zh ? "知识中心" : "Insights"}</a></div>
        <div><strong>{zh ? "公司" : "Company"}</strong><a href={`/${locale}/about`}>{zh ? "关于我们" : "About"}</a><a href={`/${locale}/contact`}>{zh ? "联系咨询" : "Contact"}</a><a href="mailto:contact@qingsong.ai">contact@qingsong.ai</a></div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Beijing Qingsong Intelligence Technology Co., Ltd.</span>
        <span><a href={`/${locale}/privacy`}>{zh ? "隐私" : "Privacy"}</a><a href={`/${locale}/cookies`}>Cookie</a><a href={`/${locale}/terms`}>{zh ? "条款" : "Terms"}</a></span>
      </div>
    </footer>
  );
}
