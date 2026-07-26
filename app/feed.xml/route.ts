const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://qingsong.ai";

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>清松极智｜企业 AI 知识中心</title><link>${base}/zh/insights</link><description>企业 AI 转型、Agent 工程与生产落地</description><language>zh-CN</language><item><title>如何选择第一个企业 AI 试点项目</title><link>${base}/zh/insights/first-ai-pilot</link><guid>${base}/zh/insights/first-ai-pilot</guid><pubDate>Sun, 26 Jul 2026 00:00:00 GMT</pubDate></item></channel></rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
