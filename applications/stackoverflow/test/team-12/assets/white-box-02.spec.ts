import { action, expect, field, login, post, region, test, titleFor } from '../../baseline/helpers';
import { body } from '../../baseline/fixtures/data';

test('WB-02: Editing a question cannot remove its final tag', async ({ page }, info) => {
  const title = titleFor(info, 'How do I measure the total duration of retries?');
  await login(page, 'question_creator');
  await action(region(page, 'Question feed'), 'Ask Question').click();
  await field(page, 'Title').fill(title);
  await field(page, 'Body').fill(body);
  await field(page, 'Tags').fill('python');
  await action(page, 'Post Your Question').click();
  const heading = page.getByRole('heading', { name: title, exact: true });
  await expect(heading).toBeVisible();
  await expect(action(post(page), 'python')).toBeVisible();
  const questionUrl = page.url();

  await action(post(page), 'Edit').click();
  const tags = field(page, 'Tags');
  await expect(tags).toHaveValue('python');
  await tags.clear();
  await expect(tags).toHaveValue('');

  const save = action(page, 'Save edits');
  if (await save.isEnabled()) {
    await save.click();
    await expect(heading.or(page.getByRole('alert'))).toBeVisible();
  }

  await page.goto(questionUrl);
  await expect(heading).toBeVisible();
  await expect(action(post(page), 'python'), 'Reopening the post should show its original tag')
    .toBeVisible({ timeout: 1000 });
});
