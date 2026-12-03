import { action, createQuestion, expect, field, login, openQuestion, post, region, test } from '../../baseline/helpers';
import { body } from '../../baseline/fixtures/data';

test('WB-03: Selecting an older question revision loads that revision in the editor', async ({ page, browser }, info) => {
  const title = await createQuestion(browser, info, 'question_editor', 'How do retries share a timeout budget?');
  const earlier = { title: `${title} First revision`, note: 'Use a shared timeout budget for every retry.', tag: 'http' };
  const latest = { title: `${title} Second revision`, note: 'Cap the longest retry delay at five seconds.', tag: 'retry' };
  await login(page, 'question_editor');
  await openQuestion(page, title);

  for (const revision of [earlier, latest]) {
    await action(post(page), 'Edit').click();
    await field(page, 'Title').fill(revision.title);
    await field(page, 'Body').fill(`${body}\n\n${revision.note}`);
    await field(page, 'Tags').fill(revision.tag);
    await field(page, 'Edit Summary').fill(revision.note);
    await action(page, 'Save edits').click();
    await expect(page.getByRole('heading', { name: revision.title, exact: true })).toBeVisible();
  }

  await action(post(page), 'Timeline').click();
  const history = region(page, 'Revision history');
  await expect(history).toContainText(earlier.note);
  await expect(history).toContainText(latest.note);
  await action(post(page), 'Edit').click();

  const preview = region(page, 'Preview');
  await expect(field(page, 'Body')).toHaveValue(`${body}\n\n${latest.note}`);
  await expect(preview).toContainText(latest.note);
  const revisions = page.getByRole('combobox', { name: 'Rev', exact: true });
  await revisions.selectOption({ label: 'Revision 1' });
  await expect(revisions.getByRole('option', { selected: true })).toHaveText('Revision 1');

  await expect.soft(field(page, 'Title'), 'Editor loads the older title')
    .toHaveValue(earlier.title, { timeout: 1000 });
  await expect.soft(field(page, 'Body'), 'Editor loads the older body')
    .toHaveValue(`${body}\n\n${earlier.note}`, { timeout: 1000 });
  await expect.soft(field(page, 'Tags'), 'Editor loads the older tag')
    .toHaveValue(earlier.tag, { timeout: 1000 });
  await expect.soft(preview, 'Preview shows the older body')
    .toContainText(earlier.note, { timeout: 1000 });
});
