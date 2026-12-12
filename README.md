# 开局搭子 TableBuddy

**一起把第一局玩起来。 / Make the first round happen.**

[中文](#中文) · [English](#english)

## 中文

中文品牌名为**开局搭子**，英文名为 **TableBuddy**。网页版中文模式同时显示两者，英文模式仅显示TableBuddy。

开局搭子（TableBuddy）是一款面向青年桌游组局者的中英双语教学助手。它把新游戏拆成简短的教学步骤，让一桌人共用一台手机，按自己的节奏了解规则、查看例子、查询疑问，再回到桌边开始游戏。

项目优先关注中国大陆青年线下聚会的场景：组局者经常需要重复解释规则，新手一次听到太多内容又容易忘记。开局搭子尝试减少这部分负担，同时把现场判断和交流留给玩家。

本仓库保留两个可以独立运行的网页版：**原生版**与**Vue版**。当前为学生课程实践原型，已实现规则检索和可配置的模型接口，真实模型效果、真人使用效果和付费意愿仍待验证。

![开局搭子 Vue 版游戏大厅](tablebuddy-vue/docs/images/desktop.png)

### 可以做什么

| 功能 | 说明 |
|---|---|
| 多游戏与零剧透导引 | Vue版内置6款桌游与剧本杀（No Thanks!、UNO、三国杀、鹅鸭杀、永世侵入：奥德赛、第七号嫌疑人），原生版保留单款基线 |
| Vue 版开局流程 | 免登录进入大厅，按人数筛选游戏。设置页自动带入人数，点击“更换游戏”可重新选择 |
| Vue 版手机教学 | 双列游戏卡片、大字模式和底部固定操作栏。打开“查规则”可查看出处，关闭后保留步骤和例子 |
| Vue 版转场 | 欢迎页的深蓝墨迹随粒子向下退去。大厅蓝色圆圈在背景内跟随鼠标或手指，移出后恢复浮动。教学台使用静态背景 |
| 轻量桌长通行证（Vue版） | 可选的无数据库昵称通行证与门店/社团冠名徽章，也支持免登录直接开局 |
| 分步带新 | 按目标、准备、行动、回合交接、计分/推理、首轮练习推进 |
| 根据经验与人数调整 | 新手查看完整解释，熟手使用简版说明；开局提示按所选游戏与本桌人数动态生成 |
| 按需举例与回看 | 举例不跳步，也可以返回上一步重新确认 |
| 人工确认 | 有争议时暂停教学，由组局者核对后继续 |
| 规则查询 | 检索当前所选游戏版本的规则条目，附出处链接 |
| 可选模型解释 | 配置服务端模型后请求解释，失败时回退到规则片段 |
| 中英切换 | 界面、玩法简介、教学、例子、规则片段和提示支持中文与英文 |
| 本机进度 | 保存未结束的教学，刷新后手动恢复；语言切换保留进度 |
| 日志导出 | 导出本机教学事件，便于复查操作过程 |

初期希望验证的收益方式包括组局者按场使用、桌游店带新辅助等，尚未实现在线支付，也没有已验证的收入数据。

Vue 版手机演示（浏览器模拟 390 × 844）。在大厅选择 6 人，进入 No Thanks!，第 2 步会提示每人发 9 枚筹码。查完规则可回到同一步。

| 按人数选游戏 | 大字教学 | 查规则 |
|:---:|:---:|:---:|
| <img src="tablebuddy-vue/docs/images/mobile-lobby.png" alt="按人数选游戏" width="240"> | <img src="tablebuddy-vue/docs/images/mobile.png" alt="大字教学" width="240"> | <img src="tablebuddy-vue/docs/images/mobile-rules.png" alt="查规则" width="240"> |

### 两个版本怎么选

| 对比项 | 原生网页版 | Vue网页版 |
|---|---|---|
| 版本 | [package.json](tablebuddy-vanilla/web/package.json) | [package.json](tablebuddy-vue/web/package.json) |
| 目录 | `tablebuddy-vanilla/web/` | `tablebuddy-vue/web/` |
| 前端 | HTML、CSS、JavaScript模块 | Vue 3单文件组件、Composition API、Vite |
| 界面更新 | JavaScript操作页面元素 | Vue模板和响应式状态 |
| 安装与编译 | 无需安装第三方npm运行依赖，无需编译 | 首次安装依赖，运行前编译 |
| 修改预览 | 修改后刷新页面 | 开发模式支持热更新 |
| 界面形态 | 单页暖白卡片基线 | 天蓝/水蓝立体毛玻璃三级界面（引入门户 → 动态大厅 → 静态教学台） |
| 规则库规模 | 1款（No Thanks!基础版） | 6款（No Thanks!、UNO、三国杀、鹅鸭杀、永世侵入：奥德赛、第七号嫌疑人） |
| 适合用途 | 学习网页基础、理解完整请求过程 | 继续增加功能、多游戏扩展与线下门店/社团演示 |

后续开发可从Vue版开始，原生版适合对照学习。两个版本分别保留自己的Node后端、规则包和教学逻辑，可以独立运行。它们通过目录指纹和版本区分服务，启动时会避让其他项目占用的端口。

浏览器进度按访问来源保存，换端口后不会自动继承另一版本的进度。两个版本也不共享多人会话。

### 快速开始

#### 环境

- 原生版：Node.js 22或以上版本。
- Vue版：Node.js 22.12或以上版本；首次安装依赖需要联网。
- 支持JavaScript模块的现代浏览器。

#### Windows双击启动

进入想运行的版本的 `web` 文件夹，双击 `start-web.cmd`。

Vue启动器会检查依赖，必要时自动安装，再编译并打开网页。两个版本默认使用 `http://127.0.0.1:3186`，端口冲突时尝试后续端口，请以终端显示的 `Local` 地址为准。

保持服务窗口打开。结束时在该窗口按 `Ctrl+C`；若出现 `Terminate batch job (Y/N)?`，输入 `Y` 并回车。关闭浏览器不会停止服务或释放端口。

#### 命令行：原生版

在仓库根目录打开终端：

```powershell
cd "tablebuddy-vanilla/web"
npm start
```

无需先执行 `npm install`。希望同时打开系统浏览器，可使用 `node server.mjs --open`。

#### 命令行：Vue版

在仓库根目录打开终端：

```powershell
cd "tablebuddy-vue/web"
npm ci
npm start
```

`npm start` 先编译再启动；希望同时打开系统浏览器时，使用 `npm start -- --open`。开发时运行（也可直接使用 `npx vite`）：

```powershell
npm run dev
```

打开终端显示的开发地址，通常是 `http://127.0.0.1:5173`。修改 `.vue` 后页面自动更新，API请求通过开发代理转发到本地后端。`npm run build` 只生成 `dist/`，已构建的页面可用 `node server.mjs` 运行。

#### 同一Wi-Fi下使用手机

在所选版本的 `web` 目录，将 `.env.example` 复制为 `.env`，设置：

```dotenv
HOST=0.0.0.0
PORT=3186
```

停止旧服务并重新启动，手机连接同一网络，访问电脑的实际局域网IP及运行端口，例如 `http://192.168.1.20:3186`。示例IP需自行替换；手机上的 `127.0.0.1` 指向手机自己。校园网隔离和防火墙可能影响连接，真机及微信内访问仍需验证。

### 模型配置与回答方式

没有密钥时，网页使用**规则检索模式**，展示匹配的规则片段，不调用外部模型。

需要模型解释时，在所选版本的 `web/.env` 中配置自己的参数：

```dotenv
LLM_API_KEY=your_api_key_here
LLM_API_URL=https://api.deepseek.com/chat/completions
LLM_MODEL=your_available_model_name
LLM_TIMEOUT_MS=12000
```

修改后先停止旧服务再启动。接口适配器采用DeepSeek Chat Completions形式，更换提供方前应核对其官方接口。密钥只放在服务端，真实 `.env` 不应提交到Git仓库。

页面显示“模型已配置”只代表读到了配置。后端会检查游戏版本、问题长度、返回格式和引用ID；缺少依据、请求失败或引用不匹配时，保留规则片段并提示人工确认。有效的引用ID不保证解释正确，仍需对照规则核查。

### 系统如何协作

```mermaid
flowchart TD
    A[Browser / 浏览器] --> B[Teaching state / 教学状态]
    B --> C[Progress and export / 本机进度与导出]
    A --> D[Node API / 规则问答接口]
    D --> E[Retrieve edition-specific rules / 检索当前版本规则]
    E --> F{Model configured? / 是否配置模型}
    F -->|No| G[Rule excerpts / 规则片段]
    F -->|Yes| H[Server-side model / 服务端模型]
    H --> I[Validate output and citations / 检查格式与引用]
    I -->|Pass| J[Explanation with sources / 解释与出处]
    I -->|Fail| G
```

教学进度由明确的状态逻辑控制，模型不决定玩家是否完成教学。原生版使用页面事件和DOM更新；Vue版由 `App.vue` 组合9个界面组件（含新访客星芒引入门户、第一级动态流光大厅与第二级静态专注教学台），并使用 `composables/` 管理语言、门户层级/轻量通行证、教学和问答状态。

### 仓库导航

```text
.
├─ README.md                         两个版本的统一介绍
├─ tablebuddy-vanilla/
│  ├─ web/                          原生网页版（单游戏基线）
│  └─ docs/images/                   界面截图
├─ tablebuddy-vue/
│  ├─ web/
│  │  ├─ src/App.vue                 Vue三级页面总装与点击水波画布
│  │  ├─ src/components/             9个界面组件（引入页、背景、大厅与教学问答）
│  │  ├─ src/composables/            语言、门户登录、教学和问答状态
│  │  ├─ src/game.mjs                默认游戏与多游戏统一检索导出
│  │  ├─ src/games-catalog.mjs       新增5款桌游与剧本杀双语规则包
│  │  ├─ src/portal-store.mjs        有界存储的访客IP摘要与轻量通行证
│  │  ├─ src/core.mjs                跨游戏教学状态与计分逻辑
│  │  ├─ src/assistant.mjs           服务端按游戏检索、模型适配与回退
│  │  ├─ scripts/                    编译启动与开发服务
│  │  ├─ tests/                      自动化与三级界面浏览器验证
│  │  └─ server.mjs                  资源、状态、轻量通行证与问答API服务
│  ├─ vue-migration.md               重构说明及修改入口
│  └─ docs/images/                   Vue版天蓝水蓝界面截图
└─ .gitignore                        排除报告、依赖与制作资料
```

- [原生版详细说明](tablebuddy-vanilla/web/README.md)
- [Vue版详细说明](tablebuddy-vue/web/README.md)
- [Vue重构说明](tablebuddy-vue/vue-migration.md)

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

### 规则范围与后续计划

原生版保留首个规则包 **No Thanks!基础玩法**（依据[AMIGO 2024英文规则](https://blog.amigo-spiele.de/content/ap/rule/02455-GB-AmigoRule.pdf)整理，不含特效卡）用于对照学习；**Vue版**在此基础上扩展为多游戏目录，内置 **No Thanks!**、**UNO 经典版**、**三国杀·标准身份局**、**鹅鸭杀**、**《永世侵入：奥德赛》序章导引**与**《第七号嫌疑人》零剧透开本助手**共6款中英双语教学与检索包。中英内容均为项目教学摘要，使用前应核对实体游戏及规则版本。

后续将继续验证真实模型回答，开展手机与微信内访问测试，再组织新手局，记录教学耗时、重复解释、规则错误、操作负担和再次使用意愿，进而探索按场使用的付费可能。

项目发起人负责目标人群、使用场景和产品路线判断，并在调研后提出从小程序转向手机网页。AI参与架构、代码、规则整理和开发验证。阶段报告反映各阶段的实现；当前代码结构以对应版本说明为准。

## English

TableBuddy is a bilingual teaching assistant for young people who host board-game nights. It breaks a new game into short steps so a table can share one phone, review examples, look up questions and return to playing.

The initial focus is on young adults gathering in mainland China. Hosts often repeat explanations, while newcomers can struggle to remember a full introduction. TableBuddy aims to reduce that burden while keeping discussion and judgment at the table.

This repository contains two independently runnable web editions: **vanilla** and **Vue**. It is a student project prototype with rule retrieval and a configurable model adapter. Live model quality, effectiveness with real players and willingness to pay still need validation.

![TableBuddy Vue game lobby](tablebuddy-vue/docs/images/desktop-en.png)

### Features

| Feature | Implementation |
|---|---|
| Multi-game catalog (Vue) | 6 bilingual packages (No Thanks!, UNO Classic, SanGuoSha, Goose Goose Duck, Aeon Trespass: Odyssey, spoiler-free Suspect No. 7); vanilla keeps the single-game baseline |
| Vue setup | Enter as a guest and filter games by group size. Setup keeps the selected count and lets you change games |
| Vue on phones | Browse a two-column catalog, enlarge lesson text and use the fixed controls. Close the rules drawer to return to the same step and example |
| Vue transitions | An ink wash recedes to reveal the lobby. The blue circle follows the pointer or touch inside the backdrop and drifts when idle. Lessons use a static background |
| Lightweight Host Pass (Vue) | Optional zero-DB, signed nickname pass and custom venue/club header badge, alongside instant guest access |
| Guided teaching | Objective, setup, actions, turn handover, scoring/deduction and a practice round |
| Experience & headcount-aware | Full or short descriptions, with dynamic setup guidance tailored to the selected game and player count |
| Examples and review | Request an example without advancing, or return to the previous step |
| Host confirmation | Pause disputed steps and resume after the host checks |
| Rule lookup | Retrieve game- and edition-specific excerpts with source links |
| Optional model explanations | Use a server-configured model and fall back to excerpts on failure |
| Chinese and English | Localized interface, game summaries, teaching steps, examples, excerpts and messages |
| Local progress | Restore an unfinished guide after a reload; language changes preserve progress |
| Event export | Download local teaching events for review |

Potential revenue experiments include per-session access for hosts and onboarding support for board-game venues. Payments and revenue have not been validated or implemented.

Vue on a simulated phone (390 × 844). Select six players, open No Thanks! and check a rule without leaving step two.

| Filter by group size | Large text | Rule lookup |
|:---:|:---:|:---:|
| <img src="tablebuddy-vue/docs/images/mobile-lobby-en.png" alt="Filter by group size" width="240"> | <img src="tablebuddy-vue/docs/images/mobile-en.png" alt="Large text" width="240"> | <img src="tablebuddy-vue/docs/images/mobile-rules-en.png" alt="Rule lookup" width="240"> |

### Choose an edition

| Item | Vanilla web edition | Vue web edition |
|---|---|---|
| Version | [package.json](tablebuddy-vanilla/web/package.json) | [package.json](tablebuddy-vue/web/package.json) |
| Directory | `tablebuddy-vanilla/web/` | `tablebuddy-vue/web/` |
| Frontend | HTML, CSS and JavaScript modules | Vue 3 SFCs, Composition API and Vite |
| UI updates | DOM manipulation and event handlers | Templates and reactive state |
| Setup | No third-party npm runtime dependencies or build step | Dependency installation and frontend build |
| Editing | Refresh after changes | Hot updates in development mode |
| Layout & visuals | Single-page warm-paper baseline | 3-stage Sky-Aqua glassmorphic UI (Intro Portal → Dynamic Lobby → Static Workspace) |
| Game catalog | 1 game (No Thanks! base game) | 6 games (No Thanks!, UNO, SanGuoSha, Goose Goose Duck, Aeon Trespass, Suspect No. 7) |
| Useful for | Learning web fundamentals and request handling | Further development, multi-game expansion and venue/club demos |

Use the Vue edition for further development and the vanilla edition for comparison. Each retains its own Node backend, rules and teaching logic. Folder fingerprints and versions distinguish running services; occupied ports trigger another port. Browser progress is origin-specific and does not automatically move between ports or editions. Neither edition shares multiplayer state.

### Quick start

Requirements: **Node.js 22+** for vanilla, or **Node.js 22.12+** for Vue, plus a modern browser. The Vue edition needs internet access for its initial dependency installation.

On Windows, open the chosen edition’s `web` folder and double-click `start-web.cmd`. The Vue launcher checks dependencies and builds the frontend before opening the browser. The default URL is `http://127.0.0.1:3186`; use the printed Local URL if that port is occupied.

Keep the service terminal open. Stop with `Ctrl+C`, then enter `Y` if Windows asks to terminate the batch job. Closing the browser does not stop the backend or release its port.

#### Vanilla edition

From the repository root:

```powershell
cd "tablebuddy-vanilla/web"
npm start
```

No `npm install` is required. Use `node server.mjs --open` to open the Windows browser as well.

#### Vue edition

From the repository root:

```powershell
cd "tablebuddy-vue/web"
npm ci
npm start
```

`npm start` builds before serving. Use `npm start -- --open` to open the Windows browser. For hot updates while editing `.vue` files (direct `npx vite` works too):

```powershell
npm run dev
```

Open the printed development URL, usually `http://127.0.0.1:5173`. API requests are proxied to the local Node backend. `npm run build` only produces `dist/`; after building, `node server.mjs` serves that output directly.

#### Phone on the same Wi-Fi

In the chosen edition’s `web` directory, copy `.env.example` to `.env`, set `HOST=0.0.0.0` and optionally `PORT=3186`, then stop the old service and restart. Use the computer’s actual LAN IP and active port on the phone, such as `http://192.168.1.20:3186`. Replace the example IP. `127.0.0.1` on a phone refers to the phone itself. Firewall rules or campus-network isolation may prevent access; physical-phone and WeChat testing remain pending.

### Model configuration and architecture

Without credentials, **Rule lookup mode** returns matching excerpts without calling an external model. For optional model explanations, configure the selected edition’s server-side `web/.env`:

```dotenv
LLM_API_KEY=your_api_key_here
LLM_API_URL=https://api.deepseek.com/chat/completions
LLM_MODEL=your_available_model_name
LLM_TIMEOUT_MS=12000
```

Restart the old service after changes. The adapter follows the DeepSeek Chat Completions format; check the selected provider’s official API before changing services. Keep credentials server-side and exclude real `.env` files from Git.

“Model configured” means configuration was found, not that live behavior has been verified. The backend validates game versions, question length, output structure and source IDs. Missing evidence, request failures and invalid citations lead to excerpts and host confirmation. Valid source IDs do not guarantee a correct explanation.

Both editions follow the architecture shown above: browser teaching state and local progress, a Node question endpoint, edition-specific retrieval, optional server-side model calls, and output validation or fallback. Explicit state logic controls teaching progress. The Vue edition composes nine UI components in `App.vue` across its three-stage Sky-Aqua interface, with composables for locale, portal/lightweight auth, teaching/storage and requests.

### Repository guide

| Path | Contents |
|---|---|
| `tablebuddy-vanilla/web/` | Vanilla single-game baseline frontend, Node API and tests |
| `tablebuddy-vue/web/` | Vue multi-game 3-stage frontend, Node API, build/start scripts and tests |
| `tablebuddy-vue/web/src/components/` | Intro portal, dynamic/static hero backdrop, Tier 1 game lobby, header, setup, lesson, completion, rule lookup and source lists |
| `tablebuddy-vue/web/src/composables/` | Locale, portal stage & Host Pass, teaching/storage and cancellable request state |
| `tablebuddy-vue/web/src/games-catalog.mjs` & `portal-store.mjs` | Additional 5 bilingual game packages and bounded visitor IP / Host Pass store |
| Each edition’s `src/game.mjs` and `src/core.mjs` | Rules, teaching steps, state transitions and scoring |
| Each edition’s `src/assistant.mjs` | Server-side retrieval, model adapter and fallback |
| Each edition’s `docs/images/` | Screenshots |

Implementation details: [vanilla guide](tablebuddy-vanilla/web/README.md#english), [Vue guide](tablebuddy-vue/web/README.md#english), and [Vue migration guide](tablebuddy-vue/vue-migration.md#english).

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

### Rules and next steps

The vanilla edition retains the initial **No Thanks!, base game** package (summarized from [AMIGO’s 2024 English rules](https://blog.amigo-spiele.de/content/ap/rule/02455-GB-AmigoRule.pdf), excluding special cards) as a baseline, while the **Vue edition** expands into a 6-game bilingual catalog adding **UNO Classic**, **SanGuoSha: Role Mode**, **Goose Goose Duck**, **Aeon Trespass: Odyssey (Prelude)** and a spoiler-free **Suspect No. 7** murder-mystery briefing. Both languages are project teaching summaries. Verify the physical game and edition before use.

Next steps are live model evaluation, phone and WeChat testing, then real newcomer sessions measuring teaching time, repeated explanations, rule mistakes, interaction burden and reuse intent, followed by payment experiments.

The project initiator defines the audience, scenarios and product direction, and proposed the mobile-web approach after research. AI contributes architecture, implementation, rule organization and development checks. Historical reports describe their own milestones; consult each edition’s documentation for its current structure.
