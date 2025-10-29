// Разработать тест со следующими шагами:
//   - открыть https://the-internet.herokuapp.com/
//   - перейти на страницу Dynamic Controls
//   - Дождаться появления кнопки Remove
//   - Завалидировать текста в заголовке страницы
//   - Чекнуть чекбокс
//   - Кликнуть по кнопке Remove
//   - Дождаться исчезновения чекбокса
//   - Проверить наличие кнопки Add
//   - Завалидировать текст It's gone!
//   - Кликнуть на кнопку Add
//   - Дождаться появления чекбокса
//   - Завалидировать текст It's back!

import test, { expect } from '@playwright/test';

test.describe('[Heroku App] [Form Autentifcation]', () => {
  test('Should login with valid credentials', async ({ page }) => {
    const dynamicControlsLink = page.locator('//*[@id="content"]/ul/li[13]/a');
    const buttonRemoveAdd = page.locator('//*[@id="checkbox-example"]/button');
    const firstCheckbox = page.locator('//*[@label="blah"]');
    const secondCheckbox = page.locator('//*[@id="checkbox"]');
    const headerText = page.locator('//*[@id="content"]/div[1]/h4[1]');
    const textUnderButtonAddRemove = page.locator('//*[@id="message"]');

    const url = 'https://the-internet.herokuapp.com/';

    await page.goto(url); //   - открыть https://the-internet.herokuapp.com/

    await dynamicControlsLink.click(); //   - перейти на страницу Dynamic Controls
    await expect(buttonRemoveAdd).toBeVisible({ timeout: 5000 }); //   - Дождаться появления кнопки Remove
    expect(headerText).toHaveText('Dynamic Controls', {
      timeout: 5000,
    }); //   - Завалидировать текста в заголовке страницы

    await firstCheckbox.setChecked(true); //   - Чекнуть чекбокс
    await buttonRemoveAdd.click(); //   - Кликнуть по кнопке Remove
    await expect(firstCheckbox).toBeVisible({ visible: false, timeout: 5000 }); //   - Дождаться исчезновения чекбокса
    await expect(buttonRemoveAdd).toBeVisible(); //   - Проверить наличие кнопки Add
    expect(textUnderButtonAddRemove).toHaveText("It's gone!", {
      timeout: 5000,
    }); //   - Завалидировать текст It's gone!
    await buttonRemoveAdd.click(); //   - Кликнуть на кнопку Add
    await expect(secondCheckbox).toBeVisible({ timeout: 5000 }); //   - Дождаться появления чекбокса
    expect(textUnderButtonAddRemove).toHaveText("It's back!", {
      timeout: 5000,
    }); //   - Завалидировать текст It's back!
  });
});
