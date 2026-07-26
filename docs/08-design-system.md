# 设计系统

## 视觉方向

“业务现场的工程蓝图”：暖白纸面、墨色文字、低饱和松绿色、细线网格与明确的状态标签。整体克制、有结构、无霓虹与 3D。

## Token

- Canvas `#F4F3EE`，Surface `#FAFAF7`，Ink `#14201C`
- Muted `#66706B`，Line `#D9DDD7`
- Pine `#176B4D`，Pine dark `#0F4E38`，Mint `#DCEBE3`
- Warning `#9A5A20`
- 内容宽度 1180px；正文宽度 720px；圆角 10/16/24px
- 间距基于 4px；章节垂直间距桌面 112px、移动端 72px

## 字体

中文使用系统 CJK sans（PingFang SC、Microsoft YaHei、Noto Sans CJK）；英文/数字使用 Geist。标题以字重、尺寸与留白建立层级，不使用花体。

## 动效

仅状态流动、hover 位移与轻淡入；持续时间 160—500ms；`prefers-reduced-motion` 时关闭。

## 响应式

移动端单列、44px 最小触点、导航折叠、复杂流程横向滚动或纵向重排。正文行长 42—72 字符。
