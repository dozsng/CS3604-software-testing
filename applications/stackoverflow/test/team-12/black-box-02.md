# BB-02 · Saving an unchanged question creates a revision

## Method and requirement

Black-box test for the **REQ-3.4 (Revise a question)** workflow. Under REQ-3.4, **Save edits** records a revision and an edit reason for a question update. This case checks the no-change boundary where the author leaves all fields unchanged and leaves **Edit Summary** empty: without any modification, saving should not create a spurious revision.

The [REQ-3.4 baseline](../baseline/REQ-3.4.spec.ts) saves changed content and verifies the resulting revision. This case covers a save with the original title, body, and tags intact and an empty summary.

## Reproduction

1. Log in as `question_creator` using the [baseline fixture](../baseline/fixtures/data.ts). Publish a question using a valid title, a body of at least 220 characters, and the `python` tag.
2. Open **Timeline** and confirm it shows **No revisions yet.**
3. Click **Edit**. Leave **Title**, **Body**, and **Tags** untouched and **Edit Summary** empty. Click **Save edits**.
4. Open **Timeline** again.

**Expected** — The unchanged save leaves the revision history empty.

**Actual at `cfacdb1`** — The question is marked **edited**. The Timeline contains a **No summary provided** entry with identical **Previous** and **Updated** body text.

## Automation

Import [black-box-02.spec.ts](assets/black-box-02.spec.ts) as a new test in the Stack Overflow workbench, or run the command below from the repository root with the app and workbench dependencies installed.

```powershell
node tools/whitebox-demo/cli.mjs run --app stackoverflow --source backend/src/api/register.ts --new-test test/team-12/assets/black-box-02.spec.ts
```

The test checks the empty Timeline before saving, then checks it again after saving unchanged fields. The runner records the assertion result and a screenshot.
