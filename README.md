# 个人作品集 · 全栈开发与 AI 应用（多页面静态网站）

全栈开发方向的个人作品集静态网站：现代科技产品风（浅色主调 + 深色区块），无框架、无构建工具、无外部字体依赖，直接用浏览器打开 `index.html` 即可预览。

网站只保留两类内容：**个人介绍**与**项目介绍**。每个项目都有独立页面，介绍重点放在技术栈、核心功能、系统架构与部署运维。项目页中的架构图、流程图与界面示意图支持点击放大预览，预览层内可用左右方向键或按钮切换、Esc 关闭。

## 页面结构

| 页面 | 路径 | 内容 |
| --- | --- | --- |
| 个人介绍（首页） | `index.html` | 简历头部、技术栈、工作经历、教育背景、项目入口与联系方式 |
| 项目 01 · 知屿 | `projects/zhiyu.html` | 项目速览、核心功能、技术栈、系统架构、部署与运维 |
| 项目 02 · easy-agent | `projects/easy-agent.html` | 项目速览、核心功能、技术栈、系统架构、部署与运行、边界与后续 |

### 首页 · 个人介绍

- **首屏**：个人简历开头信息（求职意向、基本信息与邮箱、个人优势摘要）与两个入口按钮
- **技术栈**：后端与微服务 / 前端与终端界面 / AI 与 Agent / 数据与基础设施四张精简卡片，只保留技术列表
- **工作经历**：华为技术有限公司（OD）、青岛鼎信通讯股份有限公司两张成果卡片，用核心指标替代长段落；教育背景压缩为一行
- **项目**：2×2 项目卡片——个人项目（知屿、easy-agent，带 Vibe Coding 标签与详情页入口）与工作项目（PPM2.0、订单管理系统）各用一句话说明
- **联系**：中文标题、邮箱纯文本展示与复制、状态与所在地、项目仓库链接

### 项目页 · 知屿

1. 项目速览：定位、三个重点与关键数据
2. 核心功能：统一知识库与写作工作台、RAG 知识问答、智能体工作台、后台与可观测
3. 技术栈
4. 系统架构：请求链路、网关鉴权与身份透传、业务服务与数据层
5. 部署与运维：Docker Compose、Nginx 同源部署、增量 SQL、监控与备份

### 项目页 · easy-agent

1. 项目速览：定位、三个重点与关键数据
2. 核心功能：全屏 TUI 与 8 类工具、权限审批、长任务与扩展、Runtime 与管理台
3. 技术栈
4. 系统架构：入口层、装配与服务化、核心执行层、领域能力与适配层
5. 部署与运行：Docker Compose、管理台、健康检查与指标
6. 边界与后续：当前限制与可演进方向

## 目录结构

```text
.
├── index.html                          # 个人介绍（首页）
├── projects/
│   ├── zhiyu.html                      # 知屿项目独立页面
│   └── easy-agent.html                 # easy-agent 项目独立页面
├── styles.css                          # 公共样式与页面样式
├── script.js                           # 导航 / 显隐 / 复制邮箱 / 年份
├── assets/
│   ├── favicon.svg
│   └── projects/
│       ├── zhiyu/
│       │   ├── architecture.svg        # 系统架构图
│       │   ├── agent-workflow.svg      # 智能体执行流程图
│       │   ├── qa-redesign.png         # 知识问答界面
│       │   ├── admin-call-chain.svg    # 调用链路界面
│       │   └── admin-models.svg        # 模型管理界面
│       └── easy-agent/
│           ├── architecture.svg        # 系统架构图
│           ├── tui-preview.svg         # 全屏 TUI 示意
│           └── admin-console.svg       # 内部管理台示意
├── .gitignore
└── README.md
```

## 本地预览

直接双击 `index.html`，或在项目目录启动静态服务器：

```bash
python -m http.server 4173
# 访问 http://localhost:4173
```

## 如何修改

| 想改什么 | 改哪里 |
| --- | --- |
| 首页个人介绍、技术栈、联系方式 | `index.html` |
| 知屿项目介绍 | `projects/zhiyu.html` |
| easy-agent 项目介绍 | `projects/easy-agent.html` |
| 颜色、字体、间距 | `styles.css` 顶部的 `:root` 变量 |
| 项目图片 / 架构图 | 替换 `assets/projects/` 下对应文件 |
| 邮箱 | `index.html` 搜索 `hello@example.com` |

### 图片来源

- 知屿界面截图、后台图、架构图与流程图来自 `wl-cloud` 仓库的 `docs/assets` 与 `docs/design`；
- easy-agent 的架构图、TUI 与管理台示意图来自 `esay-agent` 仓库的 `docs/assets`。
