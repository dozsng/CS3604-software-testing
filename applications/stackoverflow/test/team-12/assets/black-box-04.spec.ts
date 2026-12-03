import { action, expect, field, login, mainNav, region, test, titleFor } from '../../baseline/helpers';

// requirement: REQ-6.5
test('REQ-6.5: Show the Save filter label before hover', async ({ page }, info) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await login(page, 'filter_user');
  await action(mainNav(page), 'Questions').click();
  await action(page, 'Filter').click();
  const panel = region(page, 'Filter panel');
  await panel.getByRole('checkbox', { name: 'Unanswered', exact: true }).check();
  await panel.getByRole('combobox', { name: 'Sort', exact: true }).selectOption({ label: 'Newest' });
  await field(panel, 'Tags').fill('python');
  await action(panel, 'Save custom filter').click();

  const dialog = page.getByRole('dialog', { name: 'Save custom filter', exact: true });
  const name = titleFor(info, 'Python unanswered filter');
  await field(dialog, 'Filter title').fill(name);
  const save = dialog.getByRole('button', { name: 'Save filter', exact: true });
  await page.mouse.move(0, 0);
  await expect(save).toBeVisible();
  const colors = () => save.evaluate(element => {
    const { color, backgroundColor } = getComputedStyle(element);
    return { text: color, background: backgroundColor };
  });

  const idle = await colors();
  expect.soft(idle.text, 'The non-hovered label must differ from its background').not.toBe(idle.background);
  await save.hover();
  const hovered = await colors();
  expect(hovered.text).not.toBe(hovered.background);

  await save.click();
  await expect(dialog).toBeHidden();
  const saved = action(region(page, 'Saved filters'), name);
  await expect(saved).toBeVisible();
  await page.reload();
  await expect(saved).toBeVisible();
});
