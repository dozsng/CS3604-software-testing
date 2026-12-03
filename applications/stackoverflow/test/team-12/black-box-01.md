# BB-01 · A long URL in a question excerpt overflows the Questions feed

## Method and requirement

Black-box test for **REQ-3.1 (Open public Questions listing)**. The requirement calls for published question summaries and links to the [Questions page reference](../../requirements/reference/questions-page.jpeg), which shows the summaries contained in the feed and the right sidebar in a separate column. **REQ-3.3 (Publish a question)** defines the valid publishing flow used to prepare the input. The long URL is plain text with no spaces, as can occur in an ordinary technical question.

The [REQ-3.1 baseline](../baseline/REQ-3.1.spec.ts) opens the feed and checks that Ask Question is visible. This case publishes a new question through the UI and checks whether its summary fits the desktop layout.

## Reproduction

1. Start the course Stack Overflow app in a 1440 × 900 browser viewport. Log in as `question_creator` using the [baseline fixture](../baseline/fixtures/data.ts). Open **Questions** and confirm the page fits the viewport horizontally.
2. Click **Ask Question**. Enter a unique title such as `How should I handle a long URL in a Python client? [BB-01]` and add the `python` tag.
3. Begin the body with `https://example.com/articles/` followed immediately by 160 lowercase `m` characters. Insert a blank line and append this paragraph:

   > My Python client receives URLs with a generated path segment. The URL works when I request it directly. What is the recommended way to validate this input while preserving the full path?

4. Click **Post Your Question**, then open **Questions** from the main navigation and inspect the new question's excerpt.

## Expected and actual behavior

- **Expected** — The summary stays within the feed area and the new post does not add horizontal page scrolling. Wrapping or clipping within the summary can satisfy the layout check.
- **Actual at `cfacdb1`** — The URL excerpt extends past the question summary and behind the right sidebar. At a 1440 × 900 viewport, the visible text extended 1,353 CSS pixels past the summary's right edge and the page acquired 954 CSS pixels of horizontal overflow. The feed fit horizontally before the post was published.

## Automation

Import [black-box-01.spec.ts](assets/black-box-01.spec.ts) from `test/team-12/assets/` as a new test in the official Stack Overflow workbench. With Stack Overflow dependencies and the workbench's Playwright Chromium installed, run from the repository root:

```powershell
node tools/whitebox-demo/cli.mjs run --app stackoverflow --source frontend/src/App.tsx --new-test test/team-12/assets/black-box-01.spec.ts
```

The case uses a fresh isolated app instance, signs in through the UI, publishes unique test data, and verifies both layout conditions. The official runner produces a failure screenshot and a report on the affected version.
