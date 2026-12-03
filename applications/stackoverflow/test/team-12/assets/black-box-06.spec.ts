import { action, expect, field, login, mainNav, region, test, titleFor } from '../../baseline/helpers';

// requirement: REQ-6.5
test('REQ-6.5: Reopen a saved filter after returning Home', async ({ page }, info) => {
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
  await action(dialog, 'Save filter').click();

  const saved = region(page, 'Saved filters').getByRole('button', { name, exact: true });
  await expect(saved, 'The saved filter must be listed on the Questions page').toBeVisible();

  // REQ-6.5 requires the named entry to remain reachable after revisiting or reloading.
  await action(mainNav(page), 'Home').click();
  await page.reload();
  await expect
    .soft(region(page, 'Saved filters'), 'Saved filters must remain reachable after leaving Questions')
    .toBeVisible();
  await expect
    .soft(region(page, 'Saved filters').getByRole('button', { name, exact: true }), 'The named entry must survive the revisit')
    .toBeVisible();

  // Control: the entry still exists, so the defect is the missing page entry rather than lost data.
  await action(mainNav(page), 'Questions').click();
  await expect(saved).toBeVisible();
});
