# BB-04 · REQ-6.5 保存筛选器按钮在普通状态下看不到文字

## 测试方法与设计依据

黑盒界面状态测试。使用同一组合法筛选条件和标题，对比保存按钮在鼠标未悬停和悬停时的显示，并以正常保存和刷新后的条目作为对照。

## 需求与基线差异

REQ-6.5 指定 `Save custom filter` 弹窗须提供 `Filter title` 输入和名为 `Save filter` 的按钮。基线通过自动化定位并点击该按钮，检查筛选结果和重用行为。本用例观察普通状态下用户能否辨认该按钮。 [需求](../../requirements/requirements.yaml#L1746) · [基线](../baseline/REQ-6.5.spec.ts)

## 前置条件与步骤

用课程提供的 `filter_user` 登录。 [课程测试账号](../baseline/fixtures/data.ts)

1. 打开 `Questions` → `Filter`，勾选 `Unanswered`，将 `Sort` 设为 `Newest`，在 `Tags` 输入 `python`。
2. 点击 `Save custom filter`，在 `Filter title` 输入一个尚未使用的标题，如 `Python unanswered filter Team 12`。
3. 将鼠标移出左下角按钮区域，观察 `Cancel` 左侧的按钮；再把鼠标移到该按钮上。
4. 点击该按钮。确认弹窗关闭，并在刷新后观察 `Saved filters` 中的条目。

## 预期与实际

- **预期**　鼠标未悬停时，用户能够读到 `Save filter` 按钮标签；保存后可在 `Saved filters` 找到该项。
- **实际**　普通状态下文字和背景都是 `rgb(255, 255, 255)`，视觉上只有空白按钮。悬停后背景变为 `rgb(0, 116, 204)`，标签可读。点击可以保存，刷新后条目仍存在。 [普通状态截图](assets/black-box-04-save-filter-idle.png) · [悬停状态截图](assets/black-box-04-save-filter-hover.png)

## 自动化复现

[Playwright 用例](assets/black-box-04.spec.ts) 比较浏览器实际渲染的前景色和背景色，并验证保存和刷新。完成工作台部署后，从仓库根目录运行。

```powershell
node tools/whitebox-demo/cli.mjs run --app stackoverflow --source frontend/src/App.tsx --new-test test/team-12/assets/black-box-04.spec.ts
```
