# BB-06 · REQ-6.5 离开 Questions 页后无法从 Saved filters 恢复筛选条件

## 测试方法与设计依据

黑盒状态迁移测试。状态序列：`Questions`（保存成功）→ `Home`（离开）→ 刷新 → 期望从 `Saved filters` 点回该条目并恢复条件。输入采用需求给定的组合：`Unanswered` 勾选、`Sort` = Newest、`Tags` = python，过滤器标题带随机后缀，避免与历史数据冲突。

白盒定位（`frontend/src/App.tsx`）：`Saved filters` 区域只在 `QuestionsPage` 内渲染（第 332–337 行）；首页使用的 `RightRail` 只有 `Custom Filters` 与 `Watched tags`（第 167–180 行），没有已保存过滤器的列表。后端的 `POST /api/filters` 与 `/api/state` 正常，数据并未丢失。

## 需求与基线差异

REQ-6.5 要求保存后「The named entry in "Saved filters"(role=region) restores these criteria after revisiting or reload」，场景步骤明确包含「Return Home, reload, select that entry from Saved filters」。 [需求](../../requirements/requirements.yaml#L1746) · [基线](../baseline/REQ-6.5.spec.ts)

基线用例走到 `Return Home` + `reload` 后直接去点 `Saved filters` 条目，在本实现上 60s 全局超时，未能给出结论；本用例把结论拆成可判定的三步：保存后条目立即可见（排除数据侧原因）、离开到 Home 并刷新后区域与条目都不存在、回到 Questions 后条目仍在（证明只是入口缺失）。

与本组已有 BB-04 的区别：BB-04 观察的是"保存筛选器按钮在普通状态下文字与背景同色"，属于样式/可辨识性问题；本用例观察的是"Saved filters 区域在 Questions 之外不存在"，属于跨页面可达性问题。两者需求 ID 相同，但缺陷位置与判定方式不同。 [BB-04](black-box-04.md)

## 前置条件与步骤

用课程提供的 `filter_user` 登录（初始无已保存过滤器）。 [课程测试账号](../baseline/fixtures/data.ts)

1. 打开 `Questions`，点 `Filter`。
2. 在 `Filter panel` 勾选 `Unanswered`，`Sort` 选 `Newest`，`Tags` 填 `python`。
3. 确认 feed 只显示 python 且 Answer count 为 0 的问题：`SO Python Unanswered Recent` 可见，`SO Python Answered Active` 与 retry 问题不出现。
4. 点 `Save custom filter`，在 `Filter title` 输入例如 `py-unanswered-01`，点 `Save filter`。
5. 观察右栏 `Saved filters`：`py-unanswered-01` 出现（这一步正常）。
6. 点左侧 `Home`，按 F5 刷新。
7. 观察首页右栏：只有 `Custom Filters`（内含 `Create a custom filter`）与 `Watched tags`，没有 `Saved filters`，也没有 `py-unanswered-01`。
8. 回到 `Questions`：条目仍在，点击可恢复 `Unanswered` + `python` + `Newest`。

## 预期与实际

- **预期**　过滤器保存后，在重新访问其他页面或刷新之后，用户仍能在 `Saved filters`(role=region) 看到该命名条目，并点击恢复 `Unanswered` / `python` / `Newest` 三项条件与对应结果。
- **实际**　`Saved filters` 只存在于 `Questions` 页；离开到 `Home` 后该区域整体消失，保存的过滤器无法被发现或恢复。用户必须先回到 `Questions` 才能恢复，与需求"after revisiting or reload"不符。
- **性质**　入口/区域缺失（可达性缺陷），不是持久化失败：回到 Questions 后条目与条件都能正确恢复。

## 自动化复现

[Playwright 用例](assets/black-box-06.spec.ts) 保存后先断言 `Questions` 页条目可见，再切到 `Home` 刷新并断言 `Saved filters` 区域存在，最后回到 `Questions` 断言条目仍在。完成工作台部署后，从仓库根目录运行：

```powershell
node tools/whitebox-demo/cli.mjs run --app stackoverflow --source frontend/src/App.tsx --new-test test/team-12/assets/black-box-06.spec.ts
```

当前实现下，Home 上的 `Saved filters` 断言失败（等待该区域超时），前后两步对照断言通过。手工证据截图：[Questions 页条目](assets/black-box-06-questions-saved-filters.png) · [Home 页缺失](assets/black-box-06-home-no-saved-filters.png)。
