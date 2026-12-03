# BB-05 · REQ-7.3 未登录时无法打开徽章目录

## 测试方法与设计依据

黑盒可达性测试。按"访问身份"划分等价类：匿名访客 / 其他账号的公开主页 / 资源所有者本人；对每一类检查需求声明的入口 `Badges` 是否可操作、`Badge catalog` 是否可见。

白盒定位（`frontend/src/App.tsx`）：`BadgeCatalog` 只在 `ActivityContent` 的 `view === "Badges"` 分支渲染（第 594 行），而 `activity-nav` 只在该用户自己的 profile 页出现（第 638–643 行）；`MainNav` 固定为 Home / Questions / Tags / Users（第 134 行）；页头 `Achievements` 按钮没有 `onClick`（第 124 行）。因此匿名访问者没有任何路径能渲染徽章目录。

## 需求与基线差异

REQ-7.3 的 Given 是匿名世界（只提供 badge catalog 种子，不含任何账号），When 要求「Click Badges and inspect Badge catalog」，Then 要求看到 Gold / Silver / Bronze 三组及 `Earn count`。 [需求](../../requirements/requirements.yaml#L1957) · [基线](../baseline/REQ-7.3.spec.ts)

基线用例从首页直接点 `Badges`，在本实现上 60s 全局超时，没有给出任何可判定的结论；本用例把结论显式化为"公开入口必须存在"，并补上基线没有的身份对照：他人公开主页同样不可达、登录本人后目录可达（证明组件存在，缺陷在公开入口）。队内现有 9 条用例均不涉及 REQ-7。

## 前置条件与步骤

匿名打开应用根地址，无需登录。对照组使用课程种子账号 `activity_user`。 [课程测试账号](../baseline/fixtures/data.ts)

1. 打开首页，检查左侧 `Main navigation`：只有 Home、Questions、Tags、Users。
2. 检查页头右侧图标按钮：Inbox、Achievements、Help；点 `Achievements`。
3. 检查右侧栏：The Overflow Blog、Meta、Hot Network Questions、Custom Filters、Watched tags。
4. 观察页面上不存在任何名为 `Badges` 的按钮或链接，`Badge catalog` 无法出现。
5. 对照（他人主页）：`Users` → `Stack User activity_user@example.com` → `Activity`，`Activity navigation` 里虽然出现 `Badges`，但它属于他人主页的 Activity 语境，不是 REQ-7.3 要求的公开入口。
6. 对照（本人）：用 `activity_user@example.com` / `Password123!` 登录 → 点头像 → `Activity` → `Badges`，`Badge catalog` 正常显示三组徽章。

## 预期与实际

- **预期**　匿名访客能点击 `Badges` 打开 `Badge catalog`，看到 Great Answer（Earn count 2）、Good Answer（3）、Teacher（5）及各自描述。
- **实际**　匿名状态下不存在 `Badges` 入口，`Badge catalog` 只能通过"登录 → 自己的 profile → Activity → Badges"到达。REQ-7.3 要求的公开发现路径在未登录时不可用。
- **性质**　入口缺失（可达性缺陷），不是渲染或数据错误：种子徽章与计数在登录态下显示正确。

## 自动化复现

[Playwright 用例](assets/black-box-05.spec.ts) 先以匿名身份断言公开入口存在，再登录 `activity_user` 作为对照断言目录可达。完成工作台部署后，从仓库根目录运行：

```powershell
node tools/whitebox-demo/cli.mjs run --app stackoverflow --source frontend/src/App.tsx --new-test test/team-12/assets/black-box-05.spec.ts
```

当前实现下匿名断言失败（等待 `Badges` 超时），对照组断言通过。手工证据截图：[匿名首页](assets/black-box-05-anonymous-home.png) · [登录后目录](assets/black-box-05-logged-in-catalog.png)。
