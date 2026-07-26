# 清松极智企业 AI 官网

北京清松极智科技有限公司的双语获客网站。网站围绕企业 AI 机会诊断、解决方案、行业方案、平台能力、交付方法、案例与知识中心构建。

## 本地运行

要求 Node.js `>=22.13.0`。

```bash
npm install
cp .env.example .env.local
npm run dev
```

构建与检查：

```bash
npm run build
npm run lint
```

## 内容与路由

- 中文：`/zh`
- 英文：`/en`
- 解决方案与行业数据：`content/site.ts`
- 页面模板：`components/PageViews.tsx`
- 产品、设计和技术规格：`docs/`

增加解决方案或行业页时，先在 `content/site.ts` 中补齐双语模型，再更新 sitemap 与内链。长文章首版使用结构化组件；扩展运营时可在 `content/zh`、`content/en` 引入 MDX，并保持当前内容接口不变。

## 线索表单

`POST /api/leads` 会做字段长度、必填项与来源校验。配置 `LEAD_WEBHOOK_URL` 后，线索将以 JSON 发送到邮件自动化或 CRM Webhook。未配置时仅返回演示成功，不持久化数据；生产上线前必须配置真实接收端、限流与垃圾提交防护。

## SEO

页面自动生成独立 metadata、canonical 和中英文 hreflang。`/sitemap.xml`、`/robots.txt`、`/feed.xml` 已提供。生产环境必须设置 `NEXT_PUBLIC_SITE_URL`，并在上线前补充真实域名、站长验证、ICP备案与公安备案信息。

## 分析与隐私

`.env.example` 预留 GA4、GTM、百度统计和 Plausible。当前版本不默认加载第三方分析脚本。接入时必须先完成 Cookie 同意管理，不得将表单内容发送给分析平台。

## 部署

项目使用 vinext 生成 Cloudflare Worker 兼容 ESM，可通过 Sites/Cloudflare 部署。Vercel 或独立 Node/Docker 部署前，应在目标环境验证 Next.js 16 兼容性、API Route 和环境变量。

典型发布流程：

1. 设置生产环境变量。
2. 运行构建和 lint。
3. 在预发布环境检查双语、表单、移动端与结构化数据。
4. 部署后检查 sitemap、robots、法律页和 Webhook。

## 常见问题

- 构建期无法访问 Google 字体：当前 `next/font` 可能需要网络；受限环境可切换为纯系统字体。
- 表单显示成功但没有通知：检查 `LEAD_WEBHOOK_URL` 是否配置，以及接收端是否返回 2xx。
- canonical 仍指向示例域名：设置 `NEXT_PUBLIC_SITE_URL` 并重新构建。
- 新页面未出现在 sitemap：同步更新 `app/sitemap.ts`。
