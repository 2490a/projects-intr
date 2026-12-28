# 作品集 · 产品与 UI 设计（静态网站框架）

面向 **产品 / UI 设计师** 的个人作品集静态网站框架：**极简杂志风**，无框架、无构建工具、无外部字体与图片依赖，直接用浏览器打开 `index.html` 即可预览。

> 当前为框架阶段：不包含任何真实个人姓名或标识。项目名称、文案、数据、邮箱、社交链接均为示例占位内容，后续直接替换即可。

## 设计方向

- **气质**：极简杂志 / 编辑排版。暖白纸感底色、墨色文字、克制的陶土色点缀；大量留白、细分隔线、衬线英文斜体与无衬线中文搭配。
- **配色**：Ivory `#f5f2eb`、Ink `#1e1d1a`、Clay `#9f4a2d`、Sage `#d6ddd0`、Olive `#3f4a3a`。
- **页面结构**
  1. **首屏（杂志封面）**：顶部分期信息、`Less noise, more clarity.` 大标题、个人定位简介、右侧代表图。
  2. **精选项目**：4 个示例项目（移动应用 / 网页体验 / 设计系统），杂志式非对称网格，配 SVG 项目封面；支持类别筛选，点击打开项目介绍弹窗。
  3. **关于我**：左侧栏目标题 + 右侧个人陈述、基本信息、四项设计能力与常用工具。
  4. **联系**：深色收尾页，大号衬线标题、邮箱复制、合作状态与社交链接。
- **交互**：吸顶导航、当前区块高亮、移动端菜单、滚动显隐、项目筛选、项目介绍弹窗（原生 `<dialog>`）、邮箱复制、回到顶部。
- **适配与可访问性**：桌面 / 平板 / 手机响应式；键盘可操作；支持 `prefers-reduced-motion`；跳转主内容链接；Lighthouse 无障碍 / 最佳实践 / SEO 检查通过。

## 目录结构

```text
.
├── index.html          # 页面结构、内嵌 SVG 封面与首屏插画
├── styles.css          # 全部样式与响应式规则
├── script.js           # 交互逻辑与项目介绍文案数据
├── assets/
│   └── favicon.svg     # 站点图标
├── .gitignore
└── README.md
```

## 本地预览

直接双击 `index.html`，或在项目目录启动静态服务器：

```bash
python -m http.server 4173
# 然后访问 http://localhost:4173
```

## 如何替换为真实内容

### 1. 替换项目（重点）

每个项目由 **页面卡片** 与 **弹窗文案** 两部分组成：

| 要修改的内容 | 位置 |
| --- | --- |
| 项目标题、类别、简介、标签 | `index.html` 中 `#work-grid` 内对应的 `<article class="project">` |
| 项目封面图 | 将 `<figure class="project-media">` 内的 `<svg>` 替换为 `<img src="assets/项目图.jpg" alt="项目名称">`，容器比例由 `ratio-16x9 / ratio-4x3 / ratio-4x5 / ratio-16x10` 控制 |
| 项目介绍弹窗文案（角色、周期、背景、思路、成果） | `script.js` 中的 `PROJECTS` 对象，键名与卡片上的 `data-project-open` 对应 |
| 项目分类与筛选 | 卡片上的 `data-categories`（可多个，空格分隔）、筛选按钮上的 `data-filter`，以及 `index.html` 中筛选按钮的计数 |
| 增加项目 | 复制一份 `<article class="project" data-categories="...">`，在 `PROJECTS` 中增加同名条目，并补充对应的筛选/布局样式 |

> 改为真实项目图片后，可删除对应的大段内嵌 SVG 封面；`styles.css` 中 `.project-media img` 可补充 `width:100%;height:100%;object-fit:cover;`。

### 2. 替换个人信息与模块

| 要修改的内容 | 位置 |
| --- | --- |
| 网站标题与 SEO 描述 | `index.html` 的 `<title>` 与 `<meta name="description">` |
| 品牌文字（当前为「作品集 · 产品与 UI 设计」） | `index.html` 的 `.brand` |
| 首屏文案、代表图、数据 | `index.html` 的 `.hero` 区块（代表图可在 `.hero-frame` 内替换为 `<img>`） |
| 关于我、设计能力、工具 | `index.html` 的 `#about` 区块 |
| 邮箱、状态、社交链接 | `index.html` 的 `#contact` 区块（搜索 `hello@example.com`） |
| 图片比例 | `styles.css` 中的 `.ratio-*` 与 `.case-visual` |
| 主题色、字体、间距 | `styles.css` 顶部的 `:root` 变量 |

### 3. 配色修改示例

`styles.css` 顶部：

```css
:root {
  --bg: #f5f2eb;       /* 页面底色 */
  --paper: #fbf9f4;    /* 关于区块 / 弹窗底色 */
  --ink: #1e1d1a;      /* 主文字 */
  --accent: #9f4a2d;   /* 强调色（序号、悬停、链接） */
}
```

> 说明：当前页面刻意不放置任何虚构人名或个人标识；后续补充真实姓名时，替换 `.brand-name`、关于文案与页脚处的「作品集」文字即可。
