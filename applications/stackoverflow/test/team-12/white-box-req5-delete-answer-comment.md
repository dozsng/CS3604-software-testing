# REQ-5.5 删除自己发布的回答评论后，评论仍可见

## 测试方法与设计依据

使用白盒分支测试。删除处理程序把目标评论的 `deleted` 设为 `true`，然后返回更新后的公开状态。公开状态在输出问题时过滤 `question.comments` 中已删除的评论，在输出回答时只过滤已删除的回答，直接保留了各回答原有的 `comments`。因此选择回答评论触发这条分支，并保留一条问题评论作为对照。

- [删除处理与状态返回](../../backend/src/api/register.ts#L347-L357)
- [公开状态的两条过滤路径](../../backend/src/api/state.ts#L278-L286)
- [回答将其评论数组交给评论组件](../../frontend/src/App.tsx#L873)
- [评论组件逐项渲染](../../frontend/src/App.tsx#L701-L743)

## 需求编号

[REQ-5.5](../../requirements/requirements.yaml#L1399) 要求点击自己评论中的 **Delete** 后，评论立即消失、无需确认，且父级帖子内容保留。该条的共享约定同时适用于问题评论和回答评论。[REQ-5.7](../../requirements/requirements.yaml#L1464) 与 [REQ-5.10](../../requirements/requirements.yaml#L1564) 明确回答评论位于独立的评论区。

## 与现有测试的区别

[REQ-5.5 基线](../baseline/REQ-5.5.spec.ts) 只删除问题评论。[REQ-5.7 基线](../baseline/REQ-5.7.spec.ts) 和 [REQ-5.10 基线](../baseline/REQ-5.10.spec.ts) 只发布回答评论并检查归属。本用例删除回答评论，同时检查父级回答、问题评论及刷新后的可见状态。

## 前置条件与复现步骤

使用隔离的 Stack Overflow 实例和课程提供的 `question_creator`、`helpful_user`、`answer_comment_user` 三个账号。自动化用例为每次运行创建独立的问题。

1. 用 `question_creator` 新建一个问题，例如 **Team 12 Answer Comment Deletion**，填写有效正文和 `node.js,http,retry` 标签。
2. 用 `helpful_user` 打开该问题，提交一条有效回答。
3. 用 `answer_comment_user` 打开问题，在 **Question post** 中发布 `Please clarify the overall retry deadline.`。
4. 在 **Answer by Helpful User** 中发布 `Please explain how this answer handles duplicate requests.`，确认它显示在该回答的 **Comments** 区域。
5. 单击该回答评论内的 **Delete**。观察回答评论区、父级回答及问题评论，再刷新页面。

## 预期与实际结果

- **预期**　点击后直接移除回答评论，刷新后该评论仍处于隐藏状态。父级回答及问题评论继续显示。
- **实际**　删除请求成功。点击后和刷新后，回答下仍显示该评论。父级回答和问题评论继续显示。

## 自动化证据

[Playwright 用例](req5-delete-answer-comment.spec.ts) 复用课程基线中的 UI 辅助函数。需要 Stack Overflow 的 npm 依赖、白盒工作台依赖和工作台可用的 Playwright Chromium。从仓库根目录运行以下命令，或在工作台选择同名用例作为新增用例运行。

```powershell
node tools/whitebox-demo/cli.mjs run --app stackoverflow --source backend/src/api/state.ts --source frontend/src/App.tsx --new-test test/team-12/req5-delete-answer-comment.spec.ts
```

同批工作台评测中，删除问题评论的基线通过。新增用例确认父级回答和问题评论仍可见，对目标评论的两次断言均失败。两个用例均生成覆盖结果。

```text
The deleted answer comment should disappear after the successful Delete
Expected: 0
Received: 1

The deleted answer comment should stay absent after reloading
Expected: 0
Received: 1
```
