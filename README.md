# 作品集 · 知屿 & easy-agent（静态网站）

产品与 UI 设计方向的个人作品集静态网站：**极简杂志风**，无框架、无构建工具、无外部字体依赖，直接用浏览器打开 `index.html` 即可预览。

当前收录两个真实项目：

| 项目 | 定位 | 展示重点 |
| --- | --- | --- |
| **知屿**（wl-cloud） | 个人知识管理与 AI 创作平台 | 首页工作台、知识库目录、文章工作台、知识问答 |
| **easy-agent** | 终端 AI 编程 Agent + Agent Runtime | 可控执行、权限审批、子代理、Runtime 服务池与管理台 |

> 页面不包含任何虚构人名或个人标识，品牌位为「作品集 · 产品与 UI 设计」。项目中的「角色 / 时间 / 亮点」等为示例文案，可根据真实情况调整。

## 设计说明

- **气质**：极简杂志 / 编辑排版。暖白纸感底色、墨色文字、陶土色点缀，大量留白与细分隔线。
- **配色**：Ivory `#f5f2eb`、Ink `#1e1d19`、Clay `#9f4a2d`、Sage `#d7ded1`、Olive `#3f4a3a`。
- **首屏**：`Less noise, more clarity.` 大标题 + 知屿首页工作台实拍图 + 项目说明。
- **精选项目**：两个项目各占一个完整杂志跨页；知屿使用真实产品截图 + 暖沙色衬底，easy-agent 使用定制的 editorial 封面插画；点击任意项目打开详情弹窗。
- **项目详情弹窗**：项目简介、基本信息、封面、真实界面画廊、挑战与产品思路、项目亮点、仓库链接与联系入口。
- **关于 / 联系**：个人定位、基本信息、四项设计能力、工具列表；深色收尾页与邮箱复制。
- **交互与适配**：吸顶导航、当前区块高亮、移动端菜单、滚动显隐、原生 `<dialog>` 弹窗、复制邮箱；桌面 / 平板 / 手机响应式，支持键盘操作与 `prefers-reduced-motion`。

## 目录结构

```text
.
├── index.html                          # 页面结构
├── styles.css                          # 全部样式与响应式规则
├── script.js                           # 交互逻辑与两个项目的详情数据
├── assets/
│   ├── favicon.svg
│   └── projects/
│       ├── zhiyu/                      # 知屿界面截图（来自项目 docs 目录）
│       │   ├── home.png                # 首页工作台（首屏 + 项目封面）
│       │   ├── directories.png         # 知识库
│       │   ├── article-editor.png      # 文章工作台
│       │   └── ai.png                  # 知识问答
│       └── easy-agent/
│           ├── cover.svg               # 项目列表封面（定制排版插画）
│           ├── tui-preview.svg         # TUI 界面示意（详情画廊）
│           └── admin-console.svg       # 内部管理台示意（详情画廊）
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
| 首屏文案、个人定位 | `index.html` 的 `.hero` |
| 项目卡片标题、简介、关键词 | `index.html` 的 `#work-grid` 内对应 `<article class="project">` |
| 项目详情弹窗文案（角色、背景、思路、亮点、仓库链接） | `script.js` 的 `PROJECTS` 对象 |
| 项目封面 / 截图 | 替换 `assets/projects/` 下对应文件，或在 `PROJECTS` 里修改 `cover` / `gallery` 路径 |
| 关于我、设计能力、工具 | `index.html` 的 `#about` |
| 邮箱、状态、社交链接 | `index.html` 的 `#contact`（搜索 `hello@example.com`） |
| 主题色、字体、间距 | `styles.css` 顶部的 `:root` 变量 |

### 增加第三个项目

1. 在 `index.html` 的 `#work-grid` 中复制一份 `<article class="project">`，修改 `id`、`data-project-open`、封面图与文案；
2. 在 `script.js` 的 `PROJECTS` 对象中增加同名条目（含 `facts`、`cover`、`gallery`、`challenge`、`approach`、`results`、`repo`）；
3. 新截图放入 `assets/projects/<项目名>/`。

## 图片来源

- 知屿截图复制自 `wl-cloud/docs/assets/screenshots/`（`home.png`、`directories.png`、`article-editor.png`、`ai.png`）；
- easy-agent 画廊图片复制自 `esay-agent/docs/assets/`（`tui-preview.svg`、`admin-console.svg`）；
- `easy-agent/cover.svg` 是为本作品集定制的封面插画，配色与页面保持一致。
