const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://qingsong-enterprise-ai.shixuan-lzq.chatgpt.site";

export function GET() {
  const items = [
    ["如何选择第一个企业 AI 试点项目", "first-ai-pilot"],
    ["为什么 AI Demo 很难进入生产环境", "demo-to-production"],
    ["什么时候应该用 Agent，什么时候应该用传统自动化", "agents-vs-automation"],
  ].map(([title, slug]) => `<item><title>${title}</title><link>${base}/zh/insights/${slug}</link><guid>${base}/zh/insights/${slug}</guid><pubDate>Sun, 26 Jul 2026 00:00:00 GMT</pubDate></item>`).join("");
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>清松极智｜企业 AI 知识中心</title><link>${base}/zh/insights</link><description>企业 AI 转型、Agent 工程与生产落地</description><language>zh-CN</language>${items}</channel></rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
