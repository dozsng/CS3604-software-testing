import { action, expect, field, login, post, region, test, titleFor } from '../../baseline/helpers';
import { body } from '../../baseline/fixtures/data';

test('BB-02: Saving an unchanged question does not create a revision', async ({ page }, info) => {
  const title = titleFor(info, 'How should a retry budget include timeouts?');
  await login(page, 'question_creator');
  await action(region(page, 'Question feed'), 'Ask Question').click();
  await field(page, 'Title').fill(title);
  await field(page, 'Body').fill(body);
  await field(page, 'Tags').fill('python');
  await action(page, 'Post Your Question').click();
  await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();

  const history = region(page, 'Revision history');
  await action(post(page), 'Timeline').click();
  await expect(history.getByText('No revisions yet.', { exact: true })).toBeVisible();

  await action(post(page), 'Edit').click();
  await expect(field(page, 'Title')).toHaveValue(title);
  await expect(field(page, 'Body')).toHaveValue(body);
  await expect(field(page, 'Tags')).toHaveValue('python');
  await expect(field(page, 'Edit Summary')).toHaveValue('');
  await action(page, 'Save edits').click();

  await expect(post(page)).toContainText(body);
  await action(post(page), 'Timeline').click();
  await history.scrollIntoViewIfNeeded();
  await expect(history, 'An unchanged save should leave the revision history empty')
    .toContainText('No revisions yet.', { timeout: 1000 });
});
