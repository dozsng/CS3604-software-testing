# WB-04 · REQ-4.5 取消回答编辑后仍保留未保存的摘要

## 测试方法与设计依据

白盒测试。`AnswerCard` 分别用 `body` 和 `summary` 保存两项表单输入。`Cancel` 关闭编辑器、恢复正文并清除错误，`Edit` 再次打开编辑器时也只恢复正文。这两个处理函数都保留了 `summary`。因此先填写两项，再执行 `Edit → Cancel → Edit`，对比两个字段。 [表单状态与事件处理](../../frontend/src/App.tsx#L811-L862)

## 需求编号

`REQ-4.5` 规定回答编辑器包含 `Body` 和 `Edit Summary`，点击 `Cancel` 应丢弃待保存的修改。 [REQ-4.5](../../requirements/requirements.yaml#L1039)

## 与基线的区别

基线 `REQ-4.5: Cancel answer edit` 只修改正文，取消后检查编辑器关闭和原答可见。本用例还填写摘要并重新打开同一回答的编辑器，验证被取消的摘要草稿已清除。 [REQ-4.5 基线](../baseline/REQ-4.5.spec.ts)

## 前置条件与复现步骤

使用独立测试数据。用 `question_creator` 发布一个新问题，再以 `answer_validation_user` 发布标准示例回答。 [基线账号和标准回答](../baseline/fixtures/data.ts)

1. 以回答作者打开该问题，在自己的回答内点击 `Edit`。确认 `Body` 显示原正文，`Edit Summary` 初始为空。
2. 在 `Body` 填入 `Unsaved answer body draft for the cancel test.`，在 `Edit Summary` 填入 `Unsaved answer summary draft for the cancel test.`。
3. 点击 `Cancel`，确认编辑器关闭且公开回答仍显示原正文。
4. 在当前页面再次点击同一回答的 `Edit`，检查两个输入框。

## 预期与实际结果

**预期**　依据 `REQ-4.5` 的取消语义，重新打开时 `Body` 恢复原正文，`Edit Summary` 为空。

**实际**　`Body` 恢复原正文，`Edit Summary` 仍显示 `Unsaved answer summary draft for the cancel test.`。

## 自动化复现

依赖 Stack Overflow 应用、白盒工作台和可运行的 Playwright Chromium。完成工作台部署后，从仓库根目录执行以下命令。复现时末尾的摘要断言会失败，工作台报告会记录该字段的实际值。 [部署指南](../../../../tools/whitebox-demo/DEPLOYMENT.md) [Playwright 用例](assets/white-box-04.spec.ts)

```powershell
node tools/whitebox-demo/cli.mjs run --app stackoverflow --source frontend/src/App.tsx --new-test test/team-12/assets/white-box-04.spec.ts
```

同一批工作台评测中，基线 `Cancel answer edit` 通过，新用例在重新打开后的摘要断言失败。两个用例均生成覆盖结果。

```text
Expected: ""
Received: "Unsaved answer summary draft for the cancel test."
```
