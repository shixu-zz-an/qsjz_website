import Link from "next/link";

export default function NotFound() {
  return <main className="page-hero"><div className="container"><span className="eyebrow"><i />404</span><h1>这个页面暂时不存在</h1><p>The page you requested could not be found.</p><div className="page-hero-actions"><Link className="button" href="/zh">返回首页 / Home →</Link></div></div></main>;
}
