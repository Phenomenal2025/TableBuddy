# TableBuddy Vue重构说明 / Vue Migration Guide

[中文](#中文) · [English](#english)

## 中文

### 这份副本是什么

`tablebuddy-vue` 是从原项目复制出来的独立版本。两个网页版分别保留自己的实现；课程报告在仓库外的本地材料中保留。复制时排除了Git历史、实际 `.env`、依赖目录和构建缓存；需要模型配置时，在副本中自行填写 `.env`。

当前网页版本见[package.json](web/package.json)。之前的报告和“第5至6周”记录描述当时的实现，未改写为Vue版本；当前实现以本说明及两个README为准。

### `.vue` 到底改变了什么

原来的页面在HTML里放好元素，再由 `app.mjs` 查找按钮、监听点击、修改文字。现在一个界面区域对应一个 `.vue` 文件：

```vue
<script setup>
// 数据、导入、事件处理
</script>

<template>
  <!-- 界面；根据数据自动更新 -->
</template>
```

布局沿用原来的全局 `styles.css`。需要单个组件专用样式时，可以在该组件中增加 `<style scoped>`。

例如 `SetupPanel.vue` 里的 `v-model.number="players"` 让人数选择与变量绑定；`@submit.prevent` 处理表单提交；`emit('start', players, experience)` 把选择交给父组件。`App.vue` 接到事件后创建教学状态，页面就从开局设置切换到教学组件。

这不是给旧文件改后缀：界面现在由Vue模板渲染，组件之间用属性和事件传递信息，状态通过响应式数据更新。

### 现在的结构

```text
web/
├─ index.html                 浏览器入口，只留Vue挂载点
├─ vite.config.mjs            .vue编译配置
├─ package.json               依赖和运行命令
├─ package-lock.json          锁定安装版本
├─ scripts/
│  ├─ start.mjs               安装检查、编译、启动
│  └─ dev.mjs                 Vue开发服务及API代理
├─ src/
│  ├─ main.mjs                把App.vue挂到页面上
│  ├─ App.vue                 组合三级页面与点击水波画布
│  ├─ components/             9个界面组件（引入门户、背景、大厅与教学问答）
│  ├─ composables/            语言、门户登录、教学和问答状态
│  ├─ i18n.mjs                中英界面文案
│  ├─ styles.css              天蓝/水蓝立体毛玻璃配色与手机适配
│  ├─ game.mjs                默认游戏与多游戏检索导出
│  ├─ games-catalog.mjs       新增5款桌游与剧本杀双语规则包
│  ├─ portal-store.mjs        有界低内存访客IP摘要与轻量桌长通行证
│  ├─ core.mjs                跨游戏教学状态与计分逻辑
│  └─ assistant.mjs           服务端规则检索及模型适配
├─ server.mjs                 编译资源和API服务
├─ start-web.cmd              Windows双击入口
└─ tests/                     自动化、浏览器、启动检查
```

### 常见修改去哪里

| 想改什么 | 主要文件 |
|---|---|
| 标题、按钮、中英提示 | `src/i18n.mjs` |
| 新访客引入动画与轻量登录面板 | `src/components/IntroPortal.vue`、`src/portal-store.mjs` |
| 第一级双层蓝白圆形遮罩背景与玩法大厅 | `src/components/HeroBackdrop.vue`、`src/components/GameLobby.vue` |
| 第二级开局表单 | `src/components/SetupPanel.vue` |
| 教学区域 | `src/components/LessonPanel.vue` |
| 查询框和回复 | `src/components/RuleAssistant.vue` |
| 三级页面切换、触摸跟随与点击涟漪 | `src/App.vue`、`src/composables/usePortal.mjs` |
| 颜色、中英近花体字、悬浮阴影、手机布局 | `src/styles.css` |
| 6款游戏的教学步骤、简介与依据 | `src/game.mjs`、`src/games-catalog.mjs` |
| 下一步、暂停等行为 | `src/core.mjs` |
| 保存和恢复进度 | `src/composables/useTeaching.mjs` |
| 请求超时与语言切换取消 | `src/composables/useAssistant.mjs` |

`ref` 表示会影响界面的数据，`computed` 表示从现有数据计算出来的内容，`watch` 用来处理语言改变等副作用。教学会话使用 `shallowRef`：每次状态切换生成一个新对象，同时避免把Vue代理对象交给原逻辑中的 `structuredClone`。

### 启动后怎么运转

1. 双击 `start-web.cmd`，找到Node，再运行 `scripts/start.mjs`。
2. 缺少依赖时运行 `npm ci`；随后Vite把 `.vue` 编译成浏览器能执行的JavaScript和CSS，放进 `dist/`。
3. Node服务从 `dist/` 返回页面和资源，同时提供 `/api/status` 与 `/api/assistant`。
4. 浏览器加载Vue，显示 `App.vue` 组合的界面。点击教学按钮主要在浏览器本地处理；规则查询才请求后端。
5. 后端检索当前规则，按配置选择是否调用模型；模型密钥不发送给浏览器。

`npm run dev` 则启动Vite开发服务，通常使用5173端口，API代理连接本地Node后端。它适合边改边看。`npm start` 适合实际演示，修改代码后重新启动才会编译新页面。

运行中的原项目与Vue副本通过文件夹指纹和版本区分。端口冲突时Vue副本尝试后续端口，不会误用原项目服务。浏览器进度按访问来源（协议、主机、端口）存储；换到另一个端口，通常需要重新开始，两个版本不会自动同步进度。

### 验证方式

在web目录运行 `npm test`、`npm run test:browser` 和 `npm run test:startup`。检查结果和数量以当前运行输出为准。浏览器证据位于 `web/test-results/browser-check/`，启动证据位于 `web/test-results/startup-check/`；报告使用实际执行时间。

`TABLEBUDDY_EVIDENCE_DIR` 可以覆盖证据根目录。模型分支采用模拟响应，手机页面采用尺寸模拟；后续开展真实服务和现场验证。

### 开发参考

- [Vue单文件组件](https://cn.vuejs.org/guide/scaling-up/sfc.html)
- [Vue响应式基础](https://cn.vuejs.org/guide/essentials/reactivity-fundamentals.html)
- [Vite入门](https://vite.dev/guide/)

## English

### Scope

This is an independent Vue edition copied from the original project. Original files are unchanged. Course reports are kept locally; reference materials remain in references/. Earlier Mini Program work provides historical context. Git metadata, actual `.env` files, installed dependencies and build caches were excluded from copying. Configure model credentials separately if needed.

The current web version is in [package.json](web/package.json). Historical reports describe their original milestones; current behavior is documented here and in the READMEs.

### What changed

The original HTML plus manual DOM updates were replaced with real Vue 3 Single-File Components, and subsequently expanded into a 6-game, three-stage Sky-Aqua interface. `App.vue` composes nine components across the new-visitor starlight intro portal (`IntroPortal.vue`), dual-layer floral/blue-calligraphy spotlight hero backdrop (`HeroBackdrop.vue`, driven by mouse movement on desktop and finger sliding on mobile, switching to static mode in Tier 2), Tier 1 gameplay lobby (`GameLobby.vue`), header, setup, lesson, completion, rule lookup and source lists. Templates render reactive state, `v-model` binds form inputs, and component events send actions to the parent.

Shared Sky-Aqua glassmorphic styling lives in `src/styles.css`. Language, portal stage & lightweight Host Pass (`<64KB` memory, zero database), teaching/storage and cancellable requests are managed in `src/composables/`. The framework-independent 6-game catalog (`src/game.mjs`, `src/games-catalog.mjs`), state machine and server-side retrieval adapter are retained. Session data uses `shallowRef` to preserve immutable transitions and avoid passing Vue proxies into `structuredClone`.

### Running and editing

Install Node.js 22.12 or newer. Double-click `web/start-web.cmd`, or run `npm ci` and `npm start` from `web`. The launcher checks dependencies, builds `.vue` files with Vite, and starts the Node server. The browser receives compiled files from `dist/`; model credentials remain on the server.

Use `npm run dev` for hot updates while editing. Open the printed Vite URL, usually on port5173; API requests are forwarded to the local Node backend. `npm start` rebuilds before serving, so restart it after source changes.

Edit UI wording in `src/i18n.mjs`, layout in `src/App.vue` or `src/components/`, styling in `src/styles.css`, rule content in `src/game.mjs`, and transition behavior in `src/core.mjs`.

Folder fingerprints and versions distinguish the original and Vue services. Occupied ports trigger another port rather than reusing an unrelated instance. Browser progress is origin-specific; changing ports does not automatically transfer progress between versions.

### Validation

Run `npm test`, `npm run test:browser` and `npm run test:startup` from `web`. Current command output supplies test totals and results. Browser evidence is in `web/test-results/browser-check/`; startup evidence is in `web/test-results/startup-check/`. Reports use the actual execution time. `TABLEBUDDY_EVIDENCE_DIR` overrides the output base.

Model checks use controlled mocks and mobile screenshots simulate viewport sizes. Live services and real-world evaluation are subsequent tasks.

References: [Vue SFCs](https://vuejs.org/guide/scaling-up/sfc.html), [Vue reactivity](https://vuejs.org/guide/essentials/reactivity-fundamentals.html), [Vite guide](https://vite.dev/guide/).
