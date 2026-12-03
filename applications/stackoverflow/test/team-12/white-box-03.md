# WB-03 · Selecting an older question revision does not update the editor

## Method and requirement

White-box test for **REQ-3.4 (Revise a question)**, which describes the `Rev` combobox as a control for selecting prior revisions. In [`frontend/src/App.tsx`](../../frontend/src/App.tsx), the combobox lists saved revisions, but changing the selection does not update the editor's title, body, or tags. The live preview reads the editor's body.

The [REQ-3.4 baseline](../baseline/REQ-3.4.spec.ts) verifies that saving an edit updates the question and records the edit in Timeline. This case covers the subsequent selection of an earlier version in the editor.

## Reproduction

1. Sign in as `question_editor` using the [baseline fixture](../baseline/fixtures/data.ts) and publish a valid question with a unique title.
2. Click **Edit**. Append `First revision` to the title, append `Use a shared timeout budget for every retry.` to the body, set the tag to `http`, and enter an edit summary. Click **Save edits**.
3. Edit the question again. Replace the title suffix with `Second revision`, replace the appended sentence with `Cap the longest retry delay at five seconds.`, and replace the tag with `retry`. Enter another edit summary and save.
4. Open **Timeline** to confirm both revisions were recorded. Reopen **Edit** and select **Revision 1** from **Rev**.

**Expected** — The editor shows the first saved title, body, and `http` tag. Preview renders the first saved body.

**Actual at `cfacdb1`** — The combobox displays **Revision 1** as selected. Title, Body, Tags, and Preview still show the second revision.

## Automation

Import [white-box-03.spec.ts](assets/white-box-03.spec.ts) as a new test in the Stack Overflow workbench, or run this command from the repository root with the application and workbench dependencies installed.

```powershell
node tools/whitebox-demo/cli.mjs run --app stackoverflow --source frontend/src/App.tsx --new-test test/team-12/assets/white-box-03.spec.ts
```

The test checks that both revisions exist and the older option is selected before checking the four editor outputs.
