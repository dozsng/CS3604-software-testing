import { action, activityNav, expect, login, ownProfile, profileNav, region, test } from '../../baseline/helpers';

// requirement: REQ-7.3
test('REQ-7.3: Open the badge catalog without signing in', async ({ page }) => {
  await page.goto('/');
  // REQ-7.3 declares an anonymous scenario, so a public "Badges" action must expose the catalog.
  await expect.soft(action(page, 'Badges'), 'Anonymous visitors must be able to open Badge catalog').toBeVisible();
  await expect.soft(region(page, 'Badge catalog'), 'Badge catalog must be reachable from the public UI').toBeVisible();

  // Control: the catalog itself renders for the signed-in owner, so the defect is the missing public entry.
  await login(page, 'activity_user');
  await ownProfile(page);
  await action(profileNav(page), 'Activity').click();
  await action(activityNav(page), 'Badges').click();
  const catalog = region(page, 'Badge catalog');
  await expect(catalog).toBeVisible();
  await expect(region(catalog, 'Bronze')).toContainText('Teacher');
  await expect(region(catalog, 'Gold')).toContainText('Great Answer');
});
