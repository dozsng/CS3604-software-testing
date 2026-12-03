# WB-02 · Editing a question can remove its final tag

## Method and requirement

White-box test for **REQ-3.4 (Revise a question)**. **REQ-3.3 (Publish a question)** explicitly requires at least one tag at publication. The expectation tested here is that editing a published question preserves that minimum. REQ-3.4 describes updating tags but does not restate the minimum for edits.

In [`backend/src/api/register.ts`](../../backend/src/api/register.ts), the create handler checks the parsed tag list for emptiness. The edit handler normalizes the submitted tags, validates title and body length, then assigns the parsed list to the question. An empty input yields an empty list, which the edit handler saves. The [REQ-3.4 baseline](../baseline/REQ-3.4.spec.ts) replaces tags with two existing tags and does not remove the last tag.

## Reproduction

1. Log in as `question_creator` using the [baseline fixture](../baseline/fixtures/data.ts). Publish a question with a valid title and body and the single tag `python`.
2. Open the question's **Edit** page and clear the **Tags** field. Leave the title and body intact and click **Save edits**.
3. Reopen the original question to check its persisted tags.

**Expected** — The question retains `python` after the attempt to remove its final tag.

**Actual at `cfacdb1`** — The edit succeeds and the reopened question has no tags.

## Automation

Import [white-box-02.spec.ts](assets/white-box-02.spec.ts) as a new test in the Stack Overflow workbench. With the application and workbench dependencies installed, run this command from the repository root.

```powershell
node tools/whitebox-demo/cli.mjs run --app stackoverflow --source backend/src/api/register.ts --new-test test/team-12/assets/white-box-02.spec.ts
```

The test creates the question through the UI, checks the initial tag, clears it through the editor, and navigates back to the question to check the persisted result.
