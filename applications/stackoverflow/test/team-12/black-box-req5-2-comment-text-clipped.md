# REQ-5.2 评论中的长请求 ID 被右栏遮住

## 测试方法与设计依据

黑盒输入组合测试。分别提交一条含分隔空格的普通英文评论和一条包含 120 字符连续请求 ID 的评论。两条评论总长度相近，用来区分总长度和连续片段对可读性的影响。

## 需求与基线差异

REQ-5.2 要求问题的 `Comments` 区域显示提交的评论正文、署名和时间，并在刷新后保留。基线发布短句 `Can you share what you tried so far?`，验证文本存在和刷新后留存。本用例验证合法评论正文的尾部能否在页面上完整阅读。 [需求](../../requirements/requirements.yaml#L1296) · [基线](../baseline/REQ-5.2.spec.ts)

## 前置条件与步骤

使用初始测试数据和 1280 × 900 的 Chromium 浏览器视口。通过 `question_creator` 新建问题，通过 `question_comment_user` 打开该问题。 [课程测试账号](../baseline/fixtures/data.ts)

1. 在 `Question post` 点击 `Add a comment`，输入 `When a server retries the same request after a timeout, how does it retain the original request identifier across each attempt?`，按 Enter。确认句子可完整阅读。
2. 再次点击 `Add a comment`，输入 `Request ID: `，紧接着输入 10 组相连的 `ab12cd34ef56`，中间不插入分隔符。按 Enter。
3. 查看请求 ID 的末尾，再刷新页面重复观察。

## 预期与实际

- **预期**　提交后及刷新后，评论正文都能完整阅读，包括请求 ID 的末尾。
- **实际**　普通句子可读。连续 ID 所在行超出评论区约 151 px，右栏遮住其尾部，刷新后仍可见同样的遮挡。 [复现截图](assets/req5-2-comment-text-clipped.png)

## 自动化复现

[Playwright 用例](req5-2-comment-text-clipped.spec.ts) 通过评论文本的屏幕位置和命中元素检测遮挡，分别验证提交后和刷新后的结果。完成工作台部署后，从仓库根目录运行。

```powershell
node tools/whitebox-demo/cli.mjs run --app stackoverflow --source frontend/src/App.tsx --new-test test/team-12/req5-2-comment-text-clipped.spec.ts
```
