# Gruvbox 主题

给 DeepSeek Harness 加一组 Gruvbox 暖色复古主题。Gruvbox 是 2012 年从 Vim 社区长出来的配色，底色偏暖，强调色是橙、黄、红、绿。

## 当前内容

暗色四档：

| 主题 id | 名称 | 背景 | 面板 | 侧栏 |
|---|---|---|---|---|
| `gruvbox-dark-hard` | Dark Hard | `#1d2021` | `#282828` | `#32302f` |
| `gruvbox-dark` | Dark Medium | `#282828` | `#32302f` | `#3c3836` |
| `gruvbox-dark-soft` | Dark Soft | `#32302f` | `#32302f` | `#3c3836` |
| `gruvbox-material-dark-soft` | Material Soft | `#32302f` | `#32302f` | `#3c3836` |

经典三档共用：

- 主文字 `#ebdbb2`，次文字 `#a89984`
- 品牌橙 `#fe8019`
- 错误 `#fb4934`、成功 `#b8bb26`、警告 `#fabd2f`、空闲 `#928374`
- 边框 `#504945` / `#665c54`

Material Soft：

- 主文字 `#ddc7a1`，次文字 `#bdae93`
- 品牌橙 `#e78a4e`
- 错误 `#ea6962`、成功 `#a9b665`、警告 `#d8a657`、空闲 `#928374`
- 边框 `#5a524c` / `#7c6f64`

## 组件底色

输入框和聊天框不覆盖，保持 DSH 默认；代码区、文件编辑卡片按当前档背景混黑，比背景深一档：

| 区域 | 规则 | Hard | Medium | Soft / Material |
|---|---|---|---|---|
| 输入框 / 聊天框 | DSH 默认 | `#2c2c2e` | `#2c2c2e` | `#2c2c2e` |
| 代码块 / 文件编辑卡片 | 背景 + 16% 黑 | `#181b1c` | `#222222` | `#2a2827` |
| 卡片悬停 | 背景 + 20% 黑 | `#171a1a` | `#202020` | `#282625` |
| 行内代码 | 背景 + 8% 黑 | `#1b1d1e` | `#252525` | `#2e2c2b` |
| 代码块标题栏 | 背景 + 14% 黑 | `#191c1c` | `#222222` | `#2b2928` |

代码块标题栏是代码块顶部的语言标签 / 复制按钮条；DSH 的代码块如果没渲染这一条，这个 token 不会有可见效果。

## 成本面板峰谷条

- 进度条：平价 `#a3d194`（Material `#9fc98f`），峰时 `#ff9800`；
- 细条 / 分段：峰段保持原生橙，平价段绿色；marker 是当前时间；
- 预算条不使用峰谷色，保持品牌橙。

## 第三方插件适配

主题对以下第三方插件有显式覆盖。这些类名是插件的内部实现，不是公开接口；插件改类名后规则会静默失效（不报错，那一块回到插件默认配色）。

| 插件 | 选择器 | 覆盖 |
|---|---|---|
| `dsh-cost-meter` | `.cm-peak-progress:not(.peak)` | `--peak-color` 平价色：`#a3d194`，Material 档 `#9fc98f` |
| `dsh-cost-meter` | `:is(.cm-peak-strip,.cm-peak-classic):not(.peak)` 下的 `.cm-peak-low`、`.cm-peak-track`、`.cm-peak-chip`、`.cm-peak-classic-chip` | 平价段绿色；`.peak` 峰时段不动，保持插件原生橙 |
| `dsh-deepseek-chat` | `.dsh-chat-modes button[aria-pressed="true"]` 及 `:active` | 插件默认写死白底，这里改成内嵌橙色凹槽：`#b9500a → #a84508 → #963c07`、文字 `#ffc27a`；Material 档 `#c9540f → #b34d0d → #a1440b`、文字 `#ffd0a0` |

通用品牌选择器 `[class*="logo"|"wordmark"|"brand"]` 加了 `:not([class*="dsh-" i])`：只命中 DSH 自身品牌组件，类名以 `dsh-` 开头的第三方插件元素（如 `dsh-chat-brand-name`）被排除。

已验证版本：`dsh-cost-meter 1.9.x`、`dsh-deepseek-chat 0.2.x / 0.3.x`。

## 安装与卸载

- 安装：在 DSH 插件管理器里把本目录作为 bundle 安装（`install_bundle`），然后刷新页面。
- 卸载：`remove_bundle`。源码目录、localStorage 里的选项会保留；插件不写 DSH 安装目录。
- 本地使用不需要打包；`npm pack` 或 zip 只用于分发和备份。

## 使用

设置 → Gruvbox 主题：

- 四张色卡切换主题；
- 「语法高亮」四个选项：跟随主题 / DSH 默认 / Gruvbox 经典 / Gruvbox Material；
- 「跟随内置主题」返回 DSH 自带的浅色、深色或跟随系统；
- 选择存在 `localStorage`（`dsh-theme-gruvbox:active`、`dsh-theme-gruvbox:syntax`），刷新后恢复。

## 语法高亮

覆盖 shiki 的 `--shiki-token-*` 变量：

| token | Gruvbox 经典 | Gruvbox Material |
|---|---|---|
| keyword | `#fb4934` | `#ea6962` |
| string / string-expression | `#b8bb26` | `#a9b665` |
| constant | `#d3869b` | `#d3869b` |
| parameter | `#fe8019` | `#e78a4e` |
| function | `#fabd2f` | `#d8a657` |
| punctuation | `#ebdbb2` | `#ddc7a1` |
| comment | `#928374` | `#7c6f64` |
| link | `#83a598` | `#7daea3` |

「跟随主题」按当前色档自动选经典或 Material；「DSH 默认」移除覆盖，代码块回到内置配色。

## 字体快捷键

Ctrl/Cmd + `+`、`=`、`-`、`_` 调整字体时，DSH 会把字体写入内置设置；第三方主题 id 不进入内置设置，主题可能被读回内置值。

插件在按键后 3 秒内每 150ms 检查一次，发现主题被覆盖就恢复存储的 Gruvbox 档，同时监听 `theme/change`。主动在「外观」里切内置主题（字体没变）不会被拉回。

## 实现

- 每个档注册一个 `ThemeDefinition`（`colorScheme: 'dark'`），只覆盖 alias token。
- `html[data-dsh-gruvbox]` 标记当前激活；`data-dsh-gruvbox-variant` 记录档位；`data-dsh-gruvbox-syntax` 控制语法高亮。
- 装饰只有 `color-scheme` 和选中文字色（`rgba(189,111,62,.55)` + `#fbf1c7`），没有动画、没有 `backdrop-filter`、没有 DOM 观察器。
- 主题切换是一次 CSS 变量重算，静态样式，不持续占资源。
- 终端选中色由 xterm 自绘，CSS 覆盖无效，保持 DSH 默认。

## 限制

- 第三方主题是进程内扩展，不进入 DSH 内置设置 schema，切换入口由插件自带。
- 只覆盖 alias 层和部分组件 token；个别组件内部颜色可能仍保持内置深色。
- 终端选中色没有统一（xterm 自绘）。
- 没有 light 档。曾做过 light soft / light hard，因为多处偏白已移除。
- 不改布局、字号、字体；这些仍走 DSH 设置。

## 版本与回退

插件目录有 git 仓库，关键节点：

| commit | 内容 |
|---|---|
| `f3b1d8c` | 初始版（4 暗色档、语法选项、字体守卫） |
| `ada27bc` | 方案 3：输入框亮、代码块深 |
| `3a9f679` | Medium/Soft 加深 |
| `7226ec0` | 回到最初 A：组件走 DSH 默认 |
| `e2d3426` | 只提亮代码区 |
| `8d0427c` | 代码区加深 + 文件编辑卡片对齐 |
| `c597417` | 代码块 / 卡片最终加深到 84% |
| `3d7a0f9` | 设置页 / 面板 / 嵌套面加深一档 |
| `9395c13` | 思考中 / 轨迹 / 活动色统一为品牌橙 |
| `fac2fdc` | 成本面板平价段改绿，峰段保持橙 |
| `5880a15` | 粗体强制 700，配合鸿蒙黑体 |

要回退：在 `Work/dsh-theme-gruvbox` 里 `git checkout <commit> -- client.js`，然后重新安装 bundle。

## 文件

| 文件 | 作用 |
|---|---|
| `client.js` | 主题注册、设置页、语法选项、字体恢复、CSS |
| `index.js` | Host 空壳，仅为 bundle 安装 |
| `cordis.patch.yml` | bundle patch |
| `locale/*.json` | 插件详情页中英文案 |
| `icon.svg` | 插件图标 |
| `docs/DETAIL.md` | 本文档 |
