# 个人作品集 · 全栈开发与 AI 应用（多页面静态网站）

全栈开发方向的个人作品集静态网站：现代科技产品风（浅色主调 + 深色区块），无框架、无构建工具、无外部字体依赖，直接用浏览器打开 `index.html` 即可预览。

网站只保留两类内容：**个人介绍**与**项目介绍**。每个项目都有独立页面，介绍重点放在系统架构、核心模块实现、工程难点与部署运维。

## 页面结构

| 页面 | 路径 | 内容 |
| --- | --- | --- |
| 个人介绍（首页） | `index.html` | 开发定位、技术栈、工作经历、教育背景、项目入口与联系方式 |
| 项目 01 · 知屿 | `projects/zhiyu.html` | 微服务架构、核心模块实现、RAG 链路、工程难点、部署运维 |
| 项目 02 · easy-agent | `projects/easy-agent.html` | Agent 回合循环、权限审批、上下文工程、Runtime 服务化、部署与边界 |

### 首页 · 个人介绍

- **首屏**：全栈开发定位、个人简介（4 年 Java 后端与全栈开发经验）、开发者概览卡片
- **技术栈**：按后端与微服务 / 前端与终端界面 / AI 与 Agent / 数据与基础设施四行的清单式展示
- **工作经历**：华为技术有限公司（OD）、青岛鼎信通讯股份有限公司，含职责与关键成果
- **教育背景**：独立于工作经历的单独区块（中北大学 · 软件工程 · 本科 · 2018—2022，含主修课程）
- **项目**：分「个人项目」与「工作项目」两组——个人项目（知屿、easy-agent，均带 Vibe Coding 标签）为带独立详情页的入口卡片；工作项目（PPM2.0、订单管理系统）为概览卡片，记录职责范围与关键成果
- **联系**：纯文本邮箱展示与复制、状态信息、项目仓库链接

### 项目页 · 知屿

1. 项目概览：服务拆分、端口与数据分布
2. 技术栈
3. 系统架构：请求链路、网关鉴权与身份透传、数据与中间件
4. 核心模块与实现：统一知识库、写作工作台、RAG 知识问答、智能体运行时、后台管理、文件与摘抄
5. 工程难点与解决方案：多服务鉴权、多类型内容建模、用户隔离、SSE 流式、写操作安全
6. 部署与运维：Docker Compose、Nginx 同源部署、增量 SQL、监控与备份

### 项目页 · easy-agent

1. 项目概览：TUI / `ea -p` / Runtime 三种形态
2. 技术栈
3. 系统架构：入口层、装配层、核心执行层、领域能力层、端口适配层
4. 核心模块与实现：AgentController、权限审批、上下文工程、SKILL / MCP / 插件、Runtime 服务池、管理台与可观测性
5. 工程难点与解决方案：流式一致性、多层权限、长上下文、多副本边界、部署隔离
6. 部署与运行：Docker Compose、管理台、健康检查与指标
7. 边界与后续：当前限制与可演进方向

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
