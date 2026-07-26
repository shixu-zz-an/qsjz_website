# 信息架构与 Sitemap

## 主导航

首页、解决方案、行业方案、平台能力、服务与交付、案例、知识中心、关于我们；右侧固定“预约 AI 诊断”。

## 路由

每个页面同时存在 `/zh/...` 与 `/en/...`，根路径跳转 `/zh`。

```text
/{locale}
├── solutions
│   ├── ai-rd
│   ├── knowledge-work
│   ├── workflow-automation
│   ├── customer-service
│   ├── finance-automation
│   └── enterprise-agent
├── industries
│   ├── software
│   ├── manufacturing
│   ├── healthcare
│   ├── education
│   ├── retail
│   └── professional-services
├── platform
├── services
├── cases
├── insights
│   └── first-ai-pilot
├── about
├── contact
├── privacy
├── cookies
└── terms
```

## 内容关系

首页负责定位；解决方案页承接场景意图；行业页结合行业约束；平台页证明生产能力；服务页解释合作风险；案例页提供可验证场景；知识中心承接认知与决策搜索；所有路径最终连接诊断表单。
