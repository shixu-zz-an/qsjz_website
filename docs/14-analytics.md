# 分析与埋点

## 工具

支持 GA4、GTM、百度统计和 Plausible，均通过环境变量独立启用。非必要追踪必须等待同意；默认不加载营销脚本。

## 事件规范

`cta_click`（position、target）、`form_start`、`form_step_complete`、`form_submit`、`meeting_click`、`wechat_view`、`content_to_solution`、`scroll_depth`（25/50/75/90）。

## 归因

在首次会话保存 `utm_source/medium/campaign/content/term`、referrer、landing_path、locale；随表单提交。不得采集输入内容到分析工具。

## 报表

按语言、来源、落地页、方案、行业与设备查看：访问 → 方案阅读 → 表单开始 → 提交 → 合格线索 → 会议。
