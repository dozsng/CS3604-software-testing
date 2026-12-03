import { comment, createQuestion, expect, login, openQuestion, post, publishComment, test } from '../../baseline/helpers';
import type { Locator } from '@playwright/test';

async function hasClippedText(element: Locator) {
  await element.scrollIntoViewIfNeeded();
  return element.evaluate(node => {
    const range = document.createRange();
    range.selectNodeContents(node);
    return Array.from(range.getClientRects()).some(line => {
      const x = line.right - 2;
      const y = (line.top + line.bottom) / 2;
      return !node.contains(document.elementFromPoint(x, y));
    });
  });
}

// requirement: REQ-5.2
test('REQ-5.2: Keep an unbroken request identifier readable in a comment', async ({ page, browser }, info) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const title = await createQuestion(browser, info, 'question_creator', 'SO Comment Request Identifier');
  await login(page, 'question_comment_user');
  await openQuestion(page, title);

  const ordinary = 'When a server retries the same request after a timeout, how does it retain the original request identifier across each attempt?';
  const identifier = `Request ID: ${'ab12cd34ef56'.repeat(10)}`;
  const commentText = (text: string) => comment(post(page), text).getByText(text, { exact: true });

  await publishComment(post(page), ordinary);
  await publishComment(post(page), identifier);

  await expect(commentText(ordinary)).toHaveText(ordinary);
  expect(await hasClippedText(commentText(ordinary))).toBe(false);
  await expect(commentText(identifier)).toHaveText(identifier);
  expect.soft(await hasClippedText(commentText(identifier)), 'The request ID tail should be readable after posting').toBe(false);

  await page.reload();
  await expect(commentText(identifier)).toHaveText(identifier);
  expect(await hasClippedText(commentText(identifier)), 'The request ID tail should stay readable after reload').toBe(false);
});
