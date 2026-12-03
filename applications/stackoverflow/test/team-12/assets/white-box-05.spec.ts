import {
  action, answer, comment, createAnswer, createQuestion, expect, login,
  openQuestion, post, publishComment, test,
} from '../../baseline/helpers';

// requirement: REQ-5.5
test('Team 12 REQ-5.5 removes an own answer comment immediately', async ({ page, browser }, info) => {
  const title = await createQuestion(browser, info, 'question_creator', 'Team 12 Answer Comment Deletion');
  await createAnswer(browser, title);
  await login(page, 'answer_comment_user');
  await openQuestion(page, title);

  const retainedText = 'Please clarify the overall retry deadline.';
  const deletedText = 'Please explain how this answer handles duplicate requests.';
  await publishComment(post(page), retainedText);
  await publishComment(answer(page), deletedText);
  const target = comment(answer(page), deletedText);

  const deletionResponse = page.waitForResponse(response =>
    response.request().method() === 'DELETE' && new URL(response.url()).pathname.startsWith('/api/comments/'),
  );
  await action(target, 'Delete').click();
  expect((await deletionResponse).ok()).toBe(true);

  await expect.soft(target, 'The deleted answer comment should disappear after the successful Delete').toHaveCount(0);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(answer(page)).toBeVisible();
  await expect(comment(post(page), retainedText)).toBeVisible();
  await page.reload();
  await expect(answer(page)).toBeVisible();
  await expect(comment(post(page), retainedText)).toBeVisible();
  await expect(target, 'The deleted answer comment should stay absent after reloading').toHaveCount(0);
});
