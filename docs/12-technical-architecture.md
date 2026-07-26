# 技术架构与数据模型

## 应用

Next.js 16、React 19、TypeScript、Tailwind CSS 4；默认服务端渲染与静态内容，交互仅用于导航、表单和同意管理。当前构建使用 vinext 生成 Cloudflare Worker 兼容 ESM。

## 目录

```text
app/                 路由、布局、metadata、sitemap、robots、RSS
components/          layout、sections、forms、ui
content/             双语结构化内容与后续 MDX
lib/                 i18n、seo、analytics、content
docs/                产品与工程规格
public/              图标、OG、静态资源
```

## 内容模型

`PageMeta`：locale、slug、title、description、canonical、schema。
`Solution`：name、summary、problems、workflow、roles、systems、risks、metrics、faq。
`Industry`：work、fit、highRisk、start、systems、security、related。
`Article`：slug、title、summary、category、tags、author、publishedAt、updatedAt、seo、relatedSolutions、body。
`Case`：type、size、industry、process、problem、solution、roles、validation、result、anonymous。

## 可替换边界

页面只依赖内容查询接口，首版数据在 TypeScript/MDX；未来 CMS 适配器返回相同模型。分析、表单通知和预约链接均由独立模块与环境变量配置。
