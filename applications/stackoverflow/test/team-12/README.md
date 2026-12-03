# Team 12 · Stack Overflow

- **Team ID:** `12`
- **Team lead (course roster):** `Vermilion`
- **Team members:** `Vermilion` (add remaining member names before opening the PR)

## Test cases

All 9 fault-revealing test cases below target independent UI/backend defects in `applications/stackoverflow` without modifying application source code or baseline tests.

| ID / Label | Method | Requirement | Reproduction Doc | Playwright Script |
| --- | --- | --- | --- | --- |
| WB-01 | White-box | REQ-3.3 | [Inline code loses Python exponentiation operators](white-box-01.md) | [white-box-01.spec.ts](white-box-01.spec.ts) |
| WB-02 | White-box | REQ-3.4 | [Editing a question can remove its final tag](white-box-02.md) | [white-box-02.spec.ts](white-box-02.spec.ts) |
| WB-03 | White-box | REQ-3.4 | [Selecting an older question revision does not update the editor](white-box-03.md) | [white-box-03.spec.ts](white-box-03.spec.ts) |
| BB-01 | Black-box | REQ-3.1 | [A long URL in a question excerpt overflows the Questions feed](black-box-01.md) | [black-box-01.spec.ts](black-box-01.spec.ts) |
| BB-02 | Black-box | REQ-3.4 | [Saving an unchanged question creates a revision](black-box-02.md) | [black-box-02.spec.ts](black-box-02.spec.ts) |
| REQ-4.5 | White-box | REQ-4.5 | [取消回答编辑后仍保留未保存的摘要](white-box-req4-5-cancel-summary.md) | [req4-5-cancel-summary.spec.ts](req4-5-cancel-summary.spec.ts) |
| REQ-5.2 | Black-box | REQ-5.2 | [评论中的长请求 ID 被右栏遮住](black-box-req5-2-comment-text-clipped.md) | [req5-2-comment-text-clipped.spec.ts](req5-2-comment-text-clipped.spec.ts) |
| REQ-5.5 | White-box | REQ-5.5 | [删除回答评论后仍可见](white-box-req5-delete-answer-comment.md) | [req5-delete-answer-comment.spec.ts](req5-delete-answer-comment.spec.ts) |
| REQ-6.5 | Black-box | REQ-6.5 | [保存筛选器按钮在普通状态下看不到文字](black-box-req6-5-save-filter-label.md) | [req6-5-save-filter-label.spec.ts](req6-5-save-filter-label.spec.ts) |

Each case uses isolated test data via the UI and can be imported as a new test in the Stack Overflow workbench or run via the CLI command documented in each Markdown file. See the [workbench deployment guide](../../../../tools/whitebox-demo/DEPLOYMENT.md) for setup details.
