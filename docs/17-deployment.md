# 部署方案

## 环境

开发、预发布、生产分别使用独立变量、域名和分析配置。生产开启 HTTPS、CDN、压缩、缓存和安全响应头。

## 目标

- Sites/Cloudflare：vinext Worker ESM 为首要可运行目标
- Vercel：保留标准 Next.js 页面与无平台绑定内容
- Docker/Nginx：后续使用 Node standalone 产物；Nginx 终止 TLS、压缩并代理

## 发布流程

内容/代码审查 → 构建与自动检查 → 预发布验收 → 保存版本 → 生产部署 → 健康检查 → 提交 sitemap。保留上一稳定版本和回滚说明。

## 环境变量

`NEXT_PUBLIC_SITE_URL`、各分析 ID、`NEXT_PUBLIC_MEETING_URL`、`LEAD_WEBHOOK_URL`、邮件/CRM 凭据、搜索站长验证值。`.env.example` 只列键，不含秘密。
