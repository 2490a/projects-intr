# 作品集 · 知屿 & easy-agent（单页静态网站）

产品与 UI 设计方向的个人作品集静态网站：**极简杂志风**，无框架、无构建工具、无外部字体依赖，直接用浏览器打开 `index.html` 即可预览。

网站采用「**一个首页 + 两个嵌入式的完整项目页面**」结构：首页先展示项目索引，随后是两个项目各自独立的完整介绍章节（各自拥有封面、项目概览、设计策略 / 原则、产品体验、业务流程、系统与实现、复盘与亮点），最后是关于与联系。

> 页面不包含任何虚构人名或个人标识，品牌位为「作品集 · 产品与 UI 设计」。项目中的「角色 / 时间」等为示例文案，可根据真实情况调整。

## 页面结构

1. **首屏 / 封面**：`Less noise, more clarity.` 大标题 + 知屿首页工作台实拍图 + 项目定位说明。
2. **项目索引（#work）**：两个项目的封面、简介、关键数据、关键词，点击可跳转到对应完整介绍；下方 `chapter-jump` 提供两个项目的快捷锚点。
3. **项目 01 · 知屿（#zhiyu，嵌入首页）**
   - 项目头图 + 基本信息
   - 01 项目概览
   - 02 设计策略：一个知识底座 / 专注优先的写作体验 / 可控、可追溯的 AI
   - 03 产品体验：首页工作台、知识库、文章工作台、知识问答、知识范围与索引 5 组实拍图文
   - 04 智能体与知识问答：RAG 工作流程 5 步、五类智能体、执行流程图
   - 05 后台与系统：运行概览 / 模型管理 / 调用链路 3 张后台图、系统架构图、技术栈
   - 06 迭代与复盘：4 次真实发版记录 + 两条设计复盘
4. **项目 02 · easy-agent（#easy-agent，嵌入首页）**
   - 项目主视觉 + 基本信息
   - 01 项目概览
   - 02 设计原则：可控优先 / 过程可见 / 为长任务设计 / 一套内核多种形态
   - 03 界面与体验：全屏 TUI、三种执行模式与权限、内部管理台
   - 04 任务如何被执行：6 步任务流程
   - 05 运行时与服务化：系统架构图、Runtime 能力、技术栈
   - 06 扩展、安全与边界：扩展能力、权限安全、当前边界说明
   - 07 复盘与亮点
5. **关于（#about）**：个人定位、基本信息、四项设计能力、常用工具。
6. **联系（#contact）**：深色收尾页、邮箱复制、当前状态、社交链接与回到顶部。

## 交互与适配

- 吸顶导航、当前区块高亮（滚动经过项目章节时保持「项目」高亮）、移动端菜单
- 滚动显隐动画、复制邮箱、页脚年份
- 桌面 / 平板 / 手机响应式；支持键盘操作与 `prefers-reduced-motion`

## 目录结构

```text
.
├── index.html                          # 首页 + 两个嵌入式项目完整介绍
├── styles.css                          # 全部样式与响应式规则
├── script.js                           # 导航 / 显隐 / 复制邮箱 / 年份
├── assets/
│   ├── favicon.svg
│   └── projects/
│       ├── zhiyu/                      # 知屿项目图片
│       │   ├── home.png                # 首页工作台
│       │   ├── directories.png         # 知识库
│       │   ├── article-editor.png      # 文章工作台
│       │   ├── qa-redesign.png         # 知识问答（改版设计图）
│       │   ├── qa-index-drawer.png     # 知识范围与索引抽屉
│       │   ├── admin-overview.svg      # 后台运行概览
│       │   ├── admin-models.svg        # 后台模型管理
│       │   ├── admin-call-chain.svg    # 后台调用链路
│       │   ├── architecture.svg        # 系统架构图
│       │   └── agent-workflow.svg      # 智能体执行流程图
│       └── easy-agent/
│           ├── cover.svg               # 项目封面（定制插画）
│           ├── tui-preview.svg         # 全屏 TUI 界面示意
│           ├── admin-console.svg       # 内部管理台示意
│           └── architecture.svg        # 系统架构图
├── .gitignore
└── README.md
```

## 本地预览

直接双击 `index.html`，或在项目目录启动静态服务器：

```bash
python -m http.server 4173
# 访问 http://localhost:4173
```

## 如何继续修改

| 想改什么 | 改哪里 |
| --- | --- |
| 首屏文案 | `index.html` 的 `.hero` |
| 项目索引卡片 | `index.html` 的 `#work-grid` |
| 知屿完整介绍（文字、图片、时间线） | `index.html` 中 `<article id="zhiyu">` |
| easy-agent 完整介绍 | `index.html` 中 `<article id="easy-agent">` |
| 项目头图 / 截图 | 替换 `assets/projects/` 下对应文件，或修改 `index.html` 中对应 `<img>` 路径 |
| 关于 / 联系 / 社交链接 | `index.html` 的 `#about`、`#contact` |
| 主题色、字体、间距 | `styles.css` 顶部的 `:root` 变量 |

### 图片来源

- 知屿界面截图与后台 / 架构 / 流程图来自 `wl-cloud` 仓库的 `docs/assets` 与 `docs/design`；
- easy-agent 的 TUI 与管理台示意图来自 `esay-agent` 仓库的 `docs/assets`；
- `easy-agent/cover.svg` 为本作品集定制的封面插画，配色与页面保持一致。
