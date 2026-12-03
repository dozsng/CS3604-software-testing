import { action, answer, createAnswer, createQuestion, expect, field, login, openQuestion, test } from '../../baseline/helpers';
import { answerBody } from '../../baseline/fixtures/data';

test('REQ-4.5: Discard the answer edit summary on cancel', async ({ page, browser }, info) => {
  const title = await createQuestion(browser, info, 'question_creator', 'SO Answer Edit Cancel Summary');
  await createAnswer(browser, title, 'answer_validation_user');
  await login(page, 'answer_validation_user');
  await openQuestion(page, title);

  const target = answer(page, 'Stack User');
  const body = field(target, 'Body');
  const summary = field(target, 'Edit Summary');
  await action(target, 'Edit').click();
  await expect(body).toHaveValue(answerBody);
  await expect(summary).toHaveValue('');
  await body.fill('Unsaved answer body draft for the cancel test.');
  await summary.fill('Unsaved answer summary draft for the cancel test.');
  await action(target, 'Cancel').click();
  await expect(body).toHaveCount(0);
  await expect(target).toContainText(answerBody);

  await action(target, 'Edit').click();
  await expect(body).toHaveValue(answerBody);
  await expect(summary).toHaveValue('');
});
