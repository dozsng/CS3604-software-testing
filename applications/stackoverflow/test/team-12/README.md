# Team 12 · Stack Overflow

- **Team ID:** `12`
- **Team lead (course roster):** `Vermilion`
- **Team members:** `Vermilion` (add remaining member names before opening the PR)

## Test cases

All 11 fault-revealing test cases below target independent UI/backend defects in `applications/stackoverflow` without modifying application source code or baseline tests.

| ID | Method | Requirement | Reproduction Doc | Playwright Script |
| --- | --- | --- | --- | --- |
| WB-01 | White-box | REQ-3.3 | [Inline code loses Python exponentiation operators](white-box-01.md) | [white-box-01.spec.ts](assets/white-box-01.spec.ts) |
| WB-02 | White-box | REQ-3.4 | [Editing a question can remove its final tag](white-box-02.md) | [white-box-02.spec.ts](assets/white-box-02.spec.ts) |
| WB-03 | White-box | REQ-3.4 | [Selecting an older question revision does not update the editor](white-box-03.md) | [white-box-03.spec.ts](assets/white-box-03.spec.ts) |
| WB-04 | White-box | REQ-4.5 | [取消回答编辑后仍保留未保存的摘要](white-box-04.md) | [white-box-04.spec.ts](assets/white-box-04.spec.ts) |
| WB-05 | White-box | REQ-5.5 | [删除自己发布的回答评论后，评论仍可见](white-box-05.md) | [white-box-05.spec.ts](assets/white-box-05.spec.ts) |
| BB-01 | Black-box | REQ-3.1 | [A long URL in a question excerpt overflows the Questions feed](black-box-01.md) | [black-box-01.spec.ts](assets/black-box-01.spec.ts) |
| BB-02 | Black-box | REQ-3.4 | [Saving an unchanged question creates a revision](black-box-02.md) | [black-box-02.spec.ts](assets/black-box-02.spec.ts) |
| BB-03 | Black-box | REQ-5.2 | [评论中的长请求 ID 被右栏遮住](black-box-03.md) | [black-box-03.spec.ts](assets/black-box-03.spec.ts) |
| BB-04 | Black-box | REQ-6.5 | [保存筛选器按钮在普通状态下看不到文字](black-box-04.md) | [black-box-04.spec.ts](assets/black-box-04.spec.ts) |
| BB-05 | Black-box | REQ-7.3 | [未登录时无法打开徽章目录](black-box-05.md) | [black-box-05.spec.ts](assets/black-box-05.spec.ts) |
| BB-06 | Black-box | REQ-6.5 | [离开 Questions 页后无法从 Saved filters 恢复筛选条件](black-box-06.md) | [black-box-06.spec.ts](assets/black-box-06.spec.ts) |

Each case uses isolated test data via the UI and can be imported as a new test in the Stack Overflow workbench or run via the CLI command documented in each Markdown file. See the [workbench deployment guide](../../../../tools/whitebox-demo/DEPLOYMENT.md) for setup details.
