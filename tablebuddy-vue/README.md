# 开局搭子 TableBuddy · Vue Edition

[中文](#中文) · [English](#english)

## 中文

中文品牌名为**开局搭子**，英文名为 **TableBuddy**。网页版中文模式同时显示两者，英文模式仅显示TableBuddy。

这是原项目的独立Vue重构副本。原文件夹保持不变；课程报告和早期小程序探索作为历史背景，当前Vue架构以本说明为准。重构说明见[Vue重构说明](vue-migration.md)。

面向青年桌游组局者的手机网页带新助手。

开局搭子（TableBuddy）把新游戏的学习过程拆成简短的教学步骤，支持按需举例、回看、规则查询和人工确认，帮助组局者带新人完成第一轮游戏。项目优先关注中国大陆青年线下聚会的使用场景，以一桌共用一台设备的方式降低操作负担。

当前为课程实践原型，版本号见[package.json](web/package.json)。已完成中英双语手机网页、教学状态管理、规则检索后端和可配置的模型接口；尚未公开部署，真实模型联调及真人使用效果仍待验证。

![开局搭子 Vue 版游戏大厅](docs/images/desktop.png)

### 项目目标

- 帮助新手从了解目标、准备游戏到尝试合法行动，逐步学会第一局。
- 减少组局者的重复解释，同时保留人与人交流和判断的空间。
- 通过真实试用，比较教学耗时、规则错误、操作负担与再次使用意愿，并探索按场付费的可能性。

项目的技术路线根据前期调研，从微信小程序调整为手机适配网页，以便开展现场试用和快速修改。早期小程序探索作为项目背景保留，当前仓库提供两个网页版。

### 主要功能

| 功能 | 当前实现 |
|---|---|
| Vue 版开局流程 | 免登录进入大厅，按人数筛选游戏。设置页自动带入人数，点击“更换游戏”可重新选择 |
| Vue 版手机教学 | 双列游戏卡片、大字模式和底部固定操作栏。打开“查规则”可查看出处，关闭后保留步骤和例子 |
| Vue 版转场 | 欢迎页的深蓝墨迹随粒子向下退去。大厅蓝色圆圈在背景内跟随鼠标或手指，移出后恢复浮动。教学台使用静态背景 |
| 轻量桌长通行证 | 可选的零数据库昵称口令通行证与门店/社团冠名页头徽章；支持免登录直接体验及离线本机回退 |
| 多游戏与零剧透保护 | 内置6款中英双语包（No Thanks!、UNO、三国杀、鹅鸭杀、永世侵入：奥德赛、第七号嫌疑人零剧透DM导引），按人数动态生成桌面配置 |
| 中英切换 | 顶部选择中文或English，教学进度与已展开例子保留；记住本机语言偏好 |
| 分步教学 | 依次介绍目标、准备、行动、回合交接、计分/推理和首轮练习 |
| 按经验调整说明 | 新手使用完整解释，熟手使用简版说明 |
| 教学反馈与点击动效 | 支持举例、回看、暂停与人工确认；顶层穿透式Canvas提供CSP合规的水波点击涟漪 |
| 规则检索 | 根据所选游戏检索对应版本的规则条目并显示出处链接 |
| 可选模型解释 | 配置服务端模型后请求解释；异常时回退到规则原文 |
| 本机进度 | 大厅显示最近一局未完成教学的游戏名和步骤。换游戏后仍可恢复，开始新一局会替换旧进度 |
| 记录导出 | 导出本机教学事件，便于复查操作过程 |
| 启动处理 | 同项目服务复用，端口冲突时自动尝试后续端口 |

Vue 版手机演示（浏览器模拟 390 × 844）。在大厅选择 6 人，进入 No Thanks!，第 2 步会提示每人发 9 枚筹码。查完规则可回到同一步。

| 按人数选游戏 | 大字教学 | 查规则 |
|:---:|:---:|:---:|
| <img src="docs/images/mobile-lobby.png" alt="按人数选游戏" width="240"> | <img src="docs/images/mobile.png" alt="大字教学" width="240"> | <img src="docs/images/mobile-rules.png" alt="查规则" width="240"> |

### 快速开始

#### 环境要求

- Node.js **22.12或以上版本**（建议使用较新的LTS版本）。
- 支持JavaScript模块的现代浏览器。
- 前端使用Vue 3与Vite。首次启动需要联网安装依赖，随后编译页面。

#### Windows启动

进入 `web` 文件夹，双击：

```text
start-web.cmd
```

服务准备好后会自动打开浏览器。默认访问地址为：

```text
http://127.0.0.1:3186
```

如果该端口已被其他程序占用，启动器会尝试后续端口，请以窗口显示的 `Local` 地址为准。服务运行期间保持命令窗口打开；关闭网页不会停止后端，在服务窗口按 `Ctrl+C` 可以停止服务。出现 `Terminate batch job (Y/N)?` 时，输入 `Y` 并回车。

启动脚本使用系统安装的Node。安装Node后，也可以使用下面的命令。

#### 命令行启动

在仓库根目录执行：

```powershell
cd "web"
npm ci
npm start
```

希望同时自动打开系统浏览器时，可执行：

```powershell
npm start -- --open
```

#### 修改Vue页面

在 `web` 中运行 `npm run dev` 或 `npx vite`，打开终端显示的开发地址（通常是5173端口）。修改 `.vue` 后浏览器会自动更新；开发时的API请求会转发至本地后端。`npm start` 则先编译再运行，修改后需要重新启动。

#### 手机访问

默认服务只允许本机访问。同一Wi-Fi下使用手机测试时，在 `web` 目录把 `.env.example` 复制为 `.env`，设置：

```dotenv
HOST=0.0.0.0
PORT=3186
```

重启服务后，用手机访问电脑的局域网IP和实际端口，例如 `http://192.168.1.20:3186`。请将示例IP替换为电脑的实际地址。校园网设备隔离或防火墙设置可能影响连接。

### 模型配置与运行模式

默认情况下，项目可以在没有模型密钥的环境下运行，页面显示 **规则检索模式**。该模式返回匹配的规则条目，不生成模型解释。

如需模型解释，在 `web/.env` 中配置自己的服务端参数：

```dotenv
LLM_API_KEY=your_api_key_here
LLM_API_URL=https://api.deepseek.com/chat/completions
LLM_MODEL=your_available_model_name
LLM_TIMEOUT_MS=12000
```

密钥和模型名称需要自行替换；修改配置后，先停止旧服务再启动。适配器参考DeepSeek Chat Completions接口实现，接入其他服务前应核对其官方接口要求。

后端会检查问题长度、游戏版本、模型返回格式与引用ID。没有依据、模型不可用或引用不匹配时，会保留规则原文并提示人工确认。**引用ID有效不等于解释一定正确，仍需核对规则。**

真实 `.env` 不应提交到Git仓库；仓库仅保留不含密钥的 `.env.example`。

### 系统结构

```mermaid
flowchart TD
    A[手机或电脑浏览器] --> B[教学状态与本机进度]
    B --> C[继续 举例 回看 暂停 导出]
    A --> D[问答HTTP接口]
    D --> E[当前版本规则检索]
    E --> F{是否配置模型}
    F -->|否| G[返回规则原文]
    F -->|是| H[服务端模型调用]
    H --> I[格式与引用检查]
    I -->|通过| J[解释与规则出处]
    I -->|失败| G
```

前端采用Vue 3单文件组件（`.vue`）、Composition API和Vite，后端沿用Node.js原生HTTP模块。教学进度由明确的状态数据维护，模型不直接决定玩家是否完成教学。

### 仓库目录

```text
.
├─ README.md                  项目介绍与快速开始
├─ docs/images/               GitHub首页展示图片
├─ web/                  当前主要开发版本
│  ├─ index.html              Vue挂载入口
│  ├─ vite.config.mjs         Vue编译配置
│  ├─ scripts/                 编译启动与开发服务器
│  ├─ src/
│  │  ├─ App.vue              三级页面总装与点击水波画布
│  │  ├─ components/          9个Vue单文件组件（引入门户、背景、大厅与教学问答）
│  │  ├─ composables/         语言、门户层级与通行证、教学和问答状态
│  │  ├─ i18n.mjs             中英文案
│  │  ├─ main.mjs             Vue初始化
│  │  ├─ styles.css           天蓝/水蓝立体毛玻璃手机与桌面样式
│  │  ├─ game.mjs             默认游戏与多游戏统一导出
│  │  ├─ games-catalog.mjs    新增5款桌游与剧本杀双语规则包
│  │  ├─ portal-store.mjs     有界低内存访客IP摘要与轻量桌长通行证
│  │  ├─ core.mjs             跨游戏教学状态与计分逻辑
│  │  └─ assistant.mjs        规则检索、模型适配与回退
│  ├─ tests/                  自动化测试和浏览器检查脚本
│  ├─ server.mjs              网页与API服务
│  ├─ start-web.cmd           Windows启动入口
│  └─ .env.example            配置示例
└─ references/                  课程要求等材料
```

详细配置与实现说明见[网页版说明](web/README.md)。课程报告和协作记录仅在本地保留，不上传至仓库。

### 规则与内容范围

当前Vue版内置6款中英双语规则与带新包：**No Thanks! 基础玩法**（[AMIGO 2024英文规则](https://blog.amigo-spiele.de/content/ap/rule/02455-GB-AmigoRule.pdf)）、**UNO 经典版**（Mattel 108张标准规则）、**三国杀·标准身份局**、**鹅鸭杀**、**《永世侵入：奥德赛》序章导引**以及剧本杀**《第七号嫌疑人》零剧透DM开本导引**。页面中英文说明均为本项目的简要教学整理，不代替官方规则。线下使用前，应与实际持有的游戏及规则版本核对。

项目提供教学和规则查询，不模拟完整棋盘、不记录全部玩家行动，也不替玩家作策略决定。

### 验证与当前进展

版本号以各网页版的 `package.json` 为准；服务端状态接口从该文件读取版本。检查数量、通过情况与执行日期以本次命令输出和生成的报告为准。

在所选版本的 `web` 目录执行：

```powershell
npm ci
npm test
npm run test:browser
```

Vue版另提供 `npm run test:startup`，覆盖生产启动、重复启动、端口避让、开发代理及直接运行Vite。两个版本都使用项目内的Playwright；没有可用浏览器时，先运行 `npx playwright install chromium`。可用 `TABLEBUDDY_CHROME` 指定浏览器程序。

浏览器结果保存在 `web/test-results/browser-check/`，启动结果保存在 `web/test-results/startup-check/`，均由Git忽略。`TABLEBUDDY_EVIDENCE_DIR` 可覆盖结果根目录；脚本会在其下分别建立 `browser-check/` 和 `startup-check/`。生成报告记录本次执行时间。

Vue 版浏览器检查还覆盖人数筛选、换桌恢复、大字模式、规则抽屉和鼠标移出背景后的圆圈位置。

检查覆盖教学状态、参数错误、双语提示、问答日志、重置、规则数据、限流、静态缓存和HTTP接口。模型分支使用可控模拟响应，手机布局使用浏览器尺寸模拟；真实模型、手机真机、微信内访问与真人使用效果列入后续验证。

日志覆盖开局前查询及当前教学过程，包含暂停和结束后的查询事件；导出JSON的 `setupEvents` 保存开局前事件，`session.logs` 保存教学会话事件，`phase` 标记查询阶段。重置会同时清除这些记录、问题输入和进行中的查询。

本地API支持curl等命令行工具省略Origin头。浏览器跨站来源会被拒绝；Origin校验用于浏览器来源限制。公网部署时应在网关配置身份认证和访问配额。

### 后续计划

1. 完成真实模型联调，增加不同问法与复杂规则问题的检查。
2. 核对实体游戏版本，进行手机及微信内访问测试。
3. 组织真实新手局，记录教学耗时、重复解释、规则错误和操作负担。
4. 根据反馈修订流程，再验证组局者的再次使用与按场付费意愿。

目前已提供面向本机演示的低内存可选“轻量桌长通行证”（无外部数据库，服务重启后内存状态清空，浏览器本地保留冠名偏好），暂未接入跨设备多人同步、在线支付或公网持久化账号体系。GitHub用于管理和展示源码；上传仓库不会自动启动本项目的Node后端。

### 实践与协作

项目发起人负责使用场景、目标人群和产品路线的判断，调研后提出从小程序转向手机适配网页。AI参与架构设计、代码生成与调整、规则整理和自动化检查。真人访谈、现场试玩和实际付费验证需要独立收集证据，不以代码测试替代。

### references

- [Node.js HTTP文档](https://nodejs.org/api/http.html)
- [DeepSeek Chat Completions接口](https://api-docs.deepseek.com/api/create-chat-completion/)
- [MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

## English

This is an independent Vue refactor of the original project. Earlier reports and Mini Program work provide historical context; reports are kept locally. See the [Vue migration guide](vue-migration.md#english).

TableBuddy is a mobile-friendly board-game teaching assistant for young people who host game nights.

It breaks the first game into short teaching steps, with optional examples, previous-step review, rule lookup and host confirmation. The initial focus is on young adults playing together in mainland China, sharing one device at the table.

**Student project prototype.** See [package.json](web/package.json) for the current version. A bilingual web interface, teaching-state management, rule-retrieval backend and configurable model adapter are implemented. The project has not been publicly deployed; live model integration and effectiveness with real players still need validation.

![TableBuddy Vue game lobby](docs/images/desktop-en.png)

### Goals

- Help new players move from understanding the objective and setup to trying a legal action.
- Reduce repeated explanations for the host while keeping discussion and judgment at the table.
- Evaluate teaching time, rule mistakes, interaction burden and reuse intent through real sessions, and explore payment per session.

Following the project initiator’s research, the implementation shifted from a WeChat Mini Program to a mobile-friendly website for easier field testing and iteration. This repository contains the two web editions; the earlier Mini Program work is historical context.

### Features

| Feature | Current implementation |
|---|---|
| Vue setup | Enter as a guest and filter games by group size. Setup keeps the selected count and lets you change games |
| Vue on phones | Browse a two-column catalog, enlarge lesson text and use the fixed controls. Close the rules drawer to return to the same step and example |
| Vue transitions | An ink wash recedes to reveal the lobby. The blue circle follows the pointer or touch inside the backdrop and drifts when idle. Lessons use a static background |
| Lightweight Host Pass | Optional zero-DB, signed nickname pass with custom venue/club header badge, instant guest mode and local fallback |
| 6-game bilingual catalog | No Thanks!, UNO Classic, SanGuoSha, Goose Goose Duck, Aeon Trespass: Odyssey and spoiler-free Suspect No. 7 DM briefing |
| Chinese and English | Switch languages in the header without losing the teaching step or expanded example; remember the preference in this browser |
| Guided teaching | Objective, setup, actions, turn handover, scoring/deduction and a practice round |
| Experience-aware text | Full explanations for new players and shorter text for experienced players, plus dynamic player-count setup notes |
| Teaching feedback & click FX | Examples, previous-step review, pause/resume and CSP-safe Canvas water-ripple click feedback |
| Rule lookup | Retrieve rule excerpts for the selected game and edition with source links |
| Optional model explanations | Call a server-configured model; fall back to rule excerpts when unavailable |
| Local progress | Resume the most recent unfinished guide from the lobby. Starting a new lesson replaces the saved session |
| Event export | Export local teaching events for review |
| Startup handling | Reuse a matching running service, or try another port when necessary |

Chinese and English questions can be entered in either interface language. Returned excerpts and guidance follow the selected interface language. Changing language clears a previous answer so the question can be submitted again; it does not reset teaching progress. When a model is configured, its prompt requests the selected output language, but the actual reply still needs validation.

Vue on a simulated phone (390 × 844). Select six players, open No Thanks! and check a rule without leaving step two.

| Filter by group size | Large text | Rule lookup |
|:---:|:---:|:---:|
| <img src="docs/images/mobile-lobby-en.png" alt="Filter by group size" width="240"> | <img src="docs/images/mobile-en.png" alt="Large text" width="240"> | <img src="docs/images/mobile-rules-en.png" alt="Rule lookup" width="240"> |

### Quick start

Requirements: **Node.js 22.12 or later** and a modern browser. This edition uses Vue 3 and Vite; the first launch needs an internet connection to install dependencies.

On Windows, open the `web` folder and double-click `start-web.cmd`. The browser opens after the service is ready. The default address is:

```text
http://127.0.0.1:3186
```

If the port is occupied, the launcher tries later ports. Use the actual `Local` address printed in the window. Keep the service window open. Closing the browser does not stop the backend; press `Ctrl+C` in the service window to stop it. If Windows asks `Terminate batch job (Y/N)?`, type `Y` and press Enter.

The Windows launcher uses the system Node installation. From the repository root, run:

```powershell
cd "web"
npm ci
npm start
```

To also open the system browser automatically:

```powershell
npm start -- --open
```

For a phone on the same Wi-Fi network, copy `web/.env.example` to `web/.env`, set `HOST=0.0.0.0`, and restart the old service. Open the computer’s actual LAN IP and active port on the phone, for example `http://192.168.1.20:3186`. Replace this example IP with your computer’s address. Campus-network isolation and firewall rules may prevent the connection. `127.0.0.1` on a phone refers to the phone itself, not your computer.

### Model setup and operating modes

Without model credentials, the website runs in **Rule lookup mode**. It returns matching excerpts without generating a model explanation.

For optional model explanations, configure your own server-side values in `web/.env`:

```dotenv
LLM_API_KEY=your_api_key_here
LLM_API_URL=https://api.deepseek.com/chat/completions
LLM_MODEL=your_available_model_name
LLM_TIMEOUT_MS=12000
```

Replace the placeholders with your own credentials and an available model name. Stop the old service before restarting after configuration changes. The adapter follows DeepSeek’s Chat Completions interface; check the provider’s official documentation before using another service.

The backend checks question length, game version, output structure and source IDs. Missing evidence, model failures or invalid citations trigger a fallback to excerpts and host confirmation. **A valid source ID does not guarantee that the explanation is correct.**

Never commit your real `.env`. The repository keeps only `.env.example`, without working credentials.

### Architecture

```mermaid
flowchart TD
    A[Phone or desktop browser] --> B[Teaching state and local progress]
    B --> C[Continue Example Review Pause Export]
    A --> D[Question HTTP endpoint]
    D --> E[Retrieve current-edition rules]
    E --> F{Model configured?}
    F -->|No| G[Return rule excerpts]
    F -->|Yes| H[Server-side model call]
    H --> I[Validate structure and source IDs]
    I -->|Valid| J[Explanation with sources]
    I -->|Invalid| G
```

The frontend uses Vue 3 Single-File Components (`.vue`), the Composition API and Vite. The backend uses Node.js’s native HTTP module. Explicit state data controls teaching progress; the model does not decide whether players have completed the guide. UI text is centralized in `src/i18n.mjs`.

### Repository guide

| Path | Purpose |
|---|---|
| `README.md` | Bilingual project overview and quick start |
| `docs/images/` | Screenshots displayed on the repository homepage |
| `web/src/App.vue` | Three-stage application shell, click-ripple canvas and component composition |
| `web/src/components/` | Intro portal, dynamic/static backdrop, Tier 1 lobby, header, setup, lesson, completion, sources and rule lookup |
| `web/src/composables/` | Reactive language, portal/Host Pass, teaching and request state |
| `web/vite.config.mjs` | Vue build configuration |
| `web/scripts/` | Build-and-start launcher and development server |
| `web/src/game.mjs` & `games-catalog.mjs` | Six versioned bilingual game packages, summaries, teaching steps and sources |
| `web/src/portal-store.mjs` | Bounded visitor IP hash tracker and signed Host Pass store |
| `web/src/core.mjs` | Teaching state and scoring logic |
| `web/src/assistant.mjs` | Rule retrieval, model adapter and fallbacks |
| `web/server.mjs` | Web assets and API service |
| `web/tests/` | Logic, HTTP, localization and browser checks |
| `references/` | Course requirements and supporting materials |

See the [web implementation guide](web/README.md) for implementation details. Course reports and collaboration records are kept locally and excluded from the repository.

### Game and content scope

The Vue edition includes a 6-game bilingual onboarding catalog: **No Thanks!, base game** ([AMIGO’s 2024 English rules](https://blog.amigo-spiele.de/content/ap/rule/02455-GB-AmigoRule.pdf)), **UNO Classic** (Mattel 108-card rules), **SanGuoSha: Role Mode**, **Goose Goose Duck**, **Aeon Trespass: Odyssey (Prelude)** and a spoiler-free **Suspect No. 7** murder-mystery briefing. Both language versions are concise teaching summaries prepared for this project, not replacements for the official rulebooks. Check the edition of the physical game before using the guide.

The project teaches and looks up rules. It does not simulate the whole game, record every player’s move or choose strategies for players.

### Validation and current status

Each web project's `package.json` is the version source; the server derives its status version from it. Test totals, results and execution dates come from the current run and generated reports.

From the selected edition's `web` directory:

```powershell
npm ci
npm test
npm run test:browser
```

The Vue edition also provides `npm run test:startup`, covering production startup, reuse, occupied ports, the development proxy and direct Vite invocation. Both browser suites use project-local Playwright. Run `npx playwright install chromium` if no suitable browser is installed, or set `TABLEBUDDY_CHROME` to a browser executable.

Browser evidence is written to `web/test-results/browser-check/`, and startup evidence to `web/test-results/startup-check/`. Both are ignored by Git. `TABLEBUDDY_EVIDENCE_DIR` overrides the output base; scripts create separate `browser-check/` and `startup-check/` subdirectories. Reports record their actual execution time.

Vue browser checks include group-size filtering, session recovery after changing games, large text, the rules drawer and idle spotlight placement.

Checks cover state, invalid inputs, localized feedback, question logs, reset, rule data, rolling rate limits, asset caching and HTTP behavior. Model responses are mocked and mobile layouts use viewport simulation; live models, physical phones, WeChat and real-player outcomes remain evaluation tasks.

Exports include setup queries in `setupEvents` and teaching-session events in `session.logs`, including paused and completed-session queries. Query events carry a `phase` field. Reset clears these records, the typed question and any pending request.

Local command-line clients may omit Origin. Browser cross-site requests are rejected; Origin checks restrict browser sources. Public deployments should configure authentication and access quotas at the gateway.

### Next steps

1. Connect and evaluate a real model, including varied phrasings and more complex questions.
2. Verify the physical game edition and test phones and WeChat’s in-app browser.
3. Run real newcomer sessions and record teaching time, repeated explanations, rule mistakes and interaction burden.
4. Refine the guide and test hosts’ willingness to reuse or pay per session.

An optional in-memory Lightweight Host Pass (no external database) is included for local demos and venue/club title badges; cross-device synchronization, online payments, persistent cloud accounts and public deployment are not implemented. GitHub hosts the repository; pushing this code does not automatically run its Node backend.

### Practice and collaboration

The project initiator defines the audience and product direction and proposed the mobile-web route after research. AI contributes architecture proposals, code generation and revisions, rule organization and automated checks. Interviews, field sessions and payment validation require their own real-world evidence.

### References

- [Node.js HTTP documentation](https://nodejs.org/api/http.html)
- [DeepSeek Chat Completions API](https://api-docs.deepseek.com/api/create-chat-completion/)
- [MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
