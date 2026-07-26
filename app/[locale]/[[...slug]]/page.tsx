import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  AboutView,
  ArticleView,
  CasesView,
  ContactView,
  IndexView,
  IndustryView,
  InsightsView,
  LegalView,
  PlatformView,
  ServicesView,
  SolutionView,
} from "@/components/PageViews";
import { HomeV2 } from "@/components/HomeV2";
import { industries, locales, pageMeta, solutions } from "@/content/site";
import type { Locale } from "@/content/site";
import { insightArticles, t } from "@/content/experience";

type Params = Promise<{ locale: string; slug?: string[] }>;

function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

function getTitle(locale: Locale, path: string) {
  if (!path) return locale === "zh" ? "企业 AI 工程合作伙伴" : "Enterprise AI Engineering Partner";
  const [top, detail] = path.split("/");
  if (top === "solutions" && detail && detail in solutions) return solutions[detail as keyof typeof solutions][locale][0];
  if (top === "industries" && detail && detail in industries) return industries[detail as keyof typeof industries][locale][0];
  if (top === "insights" && detail && detail in insightArticles) return t(insightArticles[detail as keyof typeof insightArticles].title, locale);
  return pageMeta[top]?.[locale]?.[0] ?? (locale === "zh" ? "页面未找到" : "Page not found");
}

function getDescription(locale: Locale, path: string) {
  if (!path) return locale === "zh" ? "从业务梳理、流程设计到 Agent 建设和生产部署，帮助中小企业完成真正可运行、可管理的 AI 工作流。" : "From process discovery and workflow design to agent engineering and production deployment for growing companies.";
  const [top, detail] = path.split("/");
  if (top === "solutions" && detail && detail in solutions) return solutions[detail as keyof typeof solutions][locale][2];
  if (top === "industries" && detail && detail in industries) return industries[detail as keyof typeof industries][locale][1];
  if (top === "insights" && detail && detail in insightArticles) return t(insightArticles[detail as keyof typeof insightArticles].summary, locale);
  return pageMeta[top]?.[locale]?.[1] ?? "";
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: rawLocale, slug = [] } = await params;
  if (!isLocale(rawLocale)) return {};
  const path = slug.join("/");
  const title = getTitle(rawLocale, path);
  const description = getDescription(rawLocale, path);
  const canonical = `/${rawLocale}${path ? `/${path}` : ""}`;
  const altPath = path ? `/${path}` : "";
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { "zh-CN": `/zh${altPath}`, en: `/en${altPath}`, "x-default": `/zh${altPath}` },
    },
    openGraph: { title, description, url: canonical, locale: rawLocale === "zh" ? "zh_CN" : "en_US" },
    twitter: { title, description },
  };
}

function renderView(locale: Locale, path: string) {
  if (!path) return <HomeV2 locale={locale} />;
  const [top, detail, extra] = path.split("/");
  if (extra) notFound();
  if (top === "solutions" && !detail) return <IndexView locale={locale} type="solutions" />;
  if (top === "solutions" && detail && detail in solutions) return <SolutionView locale={locale} slug={detail as keyof typeof solutions} />;
  if (top === "industries" && !detail) return <IndexView locale={locale} type="industries" />;
  if (top === "industries" && detail && detail in industries) return <IndustryView locale={locale} slug={detail as keyof typeof industries} />;
  if (top === "platform" && !detail) return <PlatformView locale={locale} />;
  if (top === "services" && !detail) return <ServicesView locale={locale} />;
  if (top === "cases" && !detail) return <CasesView locale={locale} />;
  if (top === "insights" && !detail) return <InsightsView locale={locale} />;
  if (top === "insights" && detail && detail in insightArticles) return <ArticleView locale={locale} slug={detail as keyof typeof insightArticles} />;
  if (top === "about" && !detail) return <AboutView locale={locale} />;
  if (top === "contact" && !detail) return <ContactView locale={locale} />;
  if ((top === "privacy" || top === "cookies" || top === "terms") && !detail) return <LegalView locale={locale} type={top} />;
  notFound();
}

export default async function Page({ params }: { params: Params }) {
  const { locale: rawLocale, slug = [] } = await params;
  if (!isLocale(rawLocale)) notFound();
  const path = slug.join("/");
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: rawLocale === "zh" ? "北京清松极智科技有限公司" : "Beijing Qingsong Intelligence Technology Co., Ltd.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://qingsong-enterprise-ai.shixuan-lzq.chatgpt.site",
    email: "contact@qingsong.ai",
  };
  return (
    <>
      <a className="skip-link" href="#main">{rawLocale === "zh" ? "跳到主要内容" : "Skip to content"}</a>
      <SiteHeader locale={rawLocale} path={path} />
      {renderView(rawLocale, path)}
      <SiteFooter locale={rawLocale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }} />
    </>
  );
}
