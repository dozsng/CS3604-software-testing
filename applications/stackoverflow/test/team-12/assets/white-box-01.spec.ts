import { action, expect, field, login, post, region, test, titleFor } from '../../baseline/helpers';

test('WB-01: Preserve Python exponentiation operators in inline code', async ({ page }, info) => {
  const expression = '2 ** 3 ** 2';
  const plainCode = 'pow(2, 3)';
  const title = titleFor(info, 'How does Python group exponentiation?');
  const body = [
    '**Python precedence**',
    `I am evaluating \`${expression}\` and comparing it with \`${plainCode}\`.`,
    'The expression contains two exponentiation operators. I want to preserve both operators when sharing the example so that another reader can reproduce it. Which subexpression does Python evaluate first, and how can I use parentheses to make that order explicit?',
  ].join('\n\n');

  await login(page, 'question_creator');
  await action(region(page, 'Question feed'), 'Ask Question').click();
  await field(page, 'Title').fill(title);
  await field(page, 'Body').fill(body);
  await field(page, 'Tags').fill('python');

  await test.step('Preview preserves the literal inline expression', async () => {
    const preview = region(page, 'Preview');
    await expect(preview.locator('strong').filter({ hasText: 'Python precedence' })).toBeVisible();
    await expect(preview.locator('code').nth(1)).toHaveText(plainCode);
    await expect.soft(preview.locator('code').first(), 'Preview keeps both ** operators')
      .toHaveText(expression, { timeout: 1000 });
  });

  await action(page, 'Post Your Question').click();
  await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();

  await test.step('Published question preserves the literal inline expression', async () => {
    const question = post(page);
    await expect(question.locator('strong').filter({ hasText: 'Python precedence' })).toBeVisible();
    await expect(question.locator('code').nth(1)).toHaveText(plainCode);
    await expect.soft(question.locator('code').first(), 'Published body keeps both ** operators')
      .toHaveText(expression, { timeout: 1000 });
  });
});
