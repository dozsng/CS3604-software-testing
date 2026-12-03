# WB-01 · Inline code loses Python exponentiation operators

## Method and requirement

White-box test for **REQ-3.3 (Publish a question)**. The requirement calls for a live Markdown preview and a published question that displays the rendered body. In [`frontend/src/App.tsx`](../../frontend/src/App.tsx), `renderInline` replaces backtick-delimited text with a code element and then applies the bold and emphasis replacements to the same string. Both the editor preview and the published post use this renderer.

The test combines backticks with two Python exponentiation operators. A plain inline code span and a bold phrase outside the code span serve as controls. The [REQ-3.3 baseline](../baseline/REQ-3.3.spec.ts) exercises standalone bold Markdown, a valid submission, and required-field validation. It does not combine formatting delimiters with literal inline code.

## Reproduction

1. Start the course Stack Overflow application and log in as the seeded `question_creator` account from the [baseline fixture](../baseline/fixtures/data.ts).
2. Click **Ask Question**. Enter a unique title such as `How does Python group exponentiation? [WB-01]`, select the `python` tag, and enter this body (over 220 characters):

   ```text
   **Python precedence**

   I am evaluating `2 ** 3 ** 2` and comparing it with `pow(2, 3)`.

   The expression contains two exponentiation operators. I want to preserve both operators when sharing the example so that another reader can reproduce it. Which subexpression does Python evaluate first, and how can I use parentheses to make that order explicit?
   ```

3. Inspect the expression in **Preview**. Click **Post Your Question** and inspect the same expression in **Question post**.

## Expected and actual behavior

- **Expected** — Both views render the literal code `2 ** 3 ** 2`, with both exponentiation operators visible. The bold phrase and the plain code span also render normally. [CommonMark 0.31.2, §6.1 Code spans](https://spec.commonmark.org/0.31.2/#code-spans) defines the expected precedence for Markdown code spans.
- **Actual at `cfacdb1`** — Both views render the expression as `2  3  2` with the center operand in bold. The DOM inside the first code element contains `2 <strong> 3 </strong> 2`. The bold phrase and `pow(2, 3)` controls both render as expected.

## Automation

Import [the Playwright test](assets/white-box-01.spec.ts) from `test/team-12/assets/` as a new test in the Stack Overflow workbench. The same test can be run from the repository root after installing the app dependencies and Playwright Chromium as described in the [workbench setup guide](../../../../tools/whitebox-demo/DEPLOYMENT.md).

```powershell
node tools/whitebox-demo/cli.mjs run --app stackoverflow --source frontend/src/App.tsx --new-test test/team-12/assets/white-box-01.spec.ts
```

The runner starts an isolated instance and the test uses the seeded course account. Soft assertions check the exact code text in both Preview and the published Question post within the same run. On the affected version both assertions fail with `2 3 2`, while the plain code span and standalone bold controls pass.
