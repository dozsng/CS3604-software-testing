import { action, expect, field, login, mainNav, region, test, titleFor } from '../../baseline/helpers';

test('BB-01: Long unbroken question excerpt stays within the Questions feed', async ({ page }, info) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const title = titleFor(info, 'How should I handle a long URL in a Python client?');
  const urlPrefix = 'https://example.com/articles/';
  const body = [
    urlPrefix + 'm'.repeat(160),
    'My Python client receives URLs with a generated path segment. The URL works when I request it directly. What is the recommended way to validate this input while preserving the full path?',
  ].join('\n\n');

  await login(page, 'question_creator');
  await action(mainNav(page), 'Questions').click();
  const feed = region(page, 'Question feed');
  const askQuestion = action(feed, 'Ask Question');
  await expect(askQuestion).toBeVisible();
  const pageOverflow = () => page.evaluate(() => {
    const root = document.documentElement;
    return root.scrollWidth - root.clientWidth;
  });
  const baselineOverflow = await pageOverflow();
  expect(baselineOverflow, 'The Questions page fits the viewport before publishing').toBeLessThanOrEqual(1);

  await askQuestion.click();
  await field(page, 'Title').fill(title);
  await field(page, 'Body').fill(body);
  await field(page, 'Tags').fill('python');
  await action(page, 'Post Your Question').click();
  await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  await action(mainNav(page), 'Questions').click();

  const summary = region(feed, `Question ${title}`);
  const excerpt = summary.getByText(urlPrefix, { exact: false });
  await expect(excerpt).toBeVisible();
  const overflow = await excerpt.evaluate(element => {
    const summaryRegion = element.closest('[role="region"]')!;
    const range = document.createRange();
    range.selectNodeContents(element);
    let visibleRight = range.getBoundingClientRect().right;
    for (let box: Element | null = element; box; box = box.parentElement) {
      if (getComputedStyle(box).overflowX !== 'visible') {
        visibleRight = Math.min(visibleRight, box.getBoundingClientRect().right);
      }
      if (box === summaryRegion) break;
    }
    return Math.ceil(visibleRight - summaryRegion.getBoundingClientRect().right);
  });
  expect.soft(overflow, 'The visible excerpt stays inside the question summary').toBeLessThanOrEqual(1);
  expect.soft(await pageOverflow(), 'Publishing does not add horizontal page scroll')
    .toBeLessThanOrEqual(baselineOverflow + 1);
});
