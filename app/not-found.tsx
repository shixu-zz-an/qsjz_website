import Link from "next/link";

export default function NotFound() {
  return <main className="page-intro"><div className="container page-intro-grid"><div><span className="kicker">404</span><h1>这个页面暂时不存在</h1><p>The page you requested could not be found.</p><div className="page-intro-action"><Link className="button" href="/zh">返回首页 / Home <span aria-hidden="true">→</span></Link></div></div></div></main>;
}
