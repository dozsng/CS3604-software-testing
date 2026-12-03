# 第 12 组 · Stack Overflow

组长（课程名单用户名）`Vermilion`。完整组员名单由小组汇总时补充。

## 测试用例

| 方法 | 需求 | 复现文档 | Playwright 用例 |
| --- | --- | --- | --- |
| 白盒 | REQ-4.5 | [取消回答编辑后仍保留摘要](white-box-req4-5-cancel-summary.md) | [req4-5-cancel-summary.spec.ts](req4-5-cancel-summary.spec.ts) |
| 白盒 | REQ-5.5 | [删除回答评论后仍可见](white-box-req5-delete-answer-comment.md) | [req5-delete-answer-comment.spec.ts](req5-delete-answer-comment.spec.ts) |
| 黑盒 | REQ-5.2 | [评论中的长请求 ID 被右栏遮住](black-box-req5-2-comment-text-clipped.md) | [req5-2-comment-text-clipped.spec.ts](req5-2-comment-text-clipped.spec.ts) |
| 黑盒 | REQ-6.5 | [保存筛选器按钮在普通状态下看不到文字](black-box-req6-5-save-filter-label.md) | [req6-5-save-filter-label.spec.ts](req6-5-save-filter-label.spec.ts) |

各用例通过公开界面准备独立测试数据。可在工作台的 Stack Overflow 工作区将脚本选为新增用例，也可使用各文档内的命令运行。当前课程实现复现缺陷时，新增用例会在对应的需求断言处失败。 [工作台部署指南](../../../../tools/whitebox-demo/DEPLOYMENT.md)

## 交付验证

四条新增用例均在与复现文档对应的断言处失败。REQ-4.5、REQ-5.2、REQ-5.5 的对照基线通过。REQ-6.5 的基线完成保存后返回首页，在查找 `Saved filters` 区域时超时。按钮用例在 `Questions` 页直接验证标签及保存后的条目。 [REQ-6.5 基线](../baseline/REQ-6.5.spec.ts#L31-L36)
