// Создайте ОДИН смоук тест со следующими шагами:

// 1. Переход на страницу https://anatoly-karpovich.github.io/demo-registration-form/
// 2. Заполните форму регистрации
// 3. Проверьте, что пользователь успешно зарегистрирован


import test, { expect } from "@playwright/test";

interface ICredentials {
    firstName: string;
    lastName: string;
    address: string;
    email: string;
    phone: string;
    country: string;
    gender: string;
    hobbies: string;
    language: string;
    skills: string;
    year: string;
    month: string;
    day: string;
    password: string;
    confirmPassword: string;
}

enum NOTIFICATION {
    REGISTER_SUCCESS = 'Registration Details',
}

const validCredentials: ICredentials = {
    firstName: 'Sasha',
    lastName: 'Petrenko',
    address: 'Dovgenka, 1',
    email: 'sasha@gmail.com',
    phone: '011-111-11-11',
    country: 'USA',
    gender: 'man',
    hobbies: 'sports',
    language: 'english',
    skills: 'Java',
    year: '1990',
    month: 'May',
    day: '2',
    password: '12345',
    confirmPassword: '12345'
    };    

test.describe("[anatoly-karpovich] [Form Autentifcation]", () => {
    test.beforeEach(async ({page}) => {
        const url = 'https://anatoly-karpovich.github.io/demo-registration-form/';
        await page.goto(url);
    });
    
    test("Should registration with valid credentials", async ({page}) => {

        const firstNameLocator = page.locator('#firstName');
        const lastNameLocator = page.locator("#lastName");
        const addressLocator= page.locator("#address");
        const emailAddressLocator = page.locator("#email");
        const phoneLocator = page.locator("#phone");
        const selectCountryLocator = page.locator('#country');
        const radioGenderLocator = page.locator("input[name='gender'][value='female']");
        const checkboxHobbiesLocator = page.locator("//*[@id='registrationForm']/div[7]/div/input[1]");
        const languageLocator = page.locator("#language");
        const selectYearsLocator= page.locator("#year");
        const selectMonthLocator = page.locator("#month");
        const selectDaysLocator  = page.locator("#day");
        const selectSkillsLocator  = page.locator("#skills");
        const passwordLocator = page.locator("#password");
        const confirmPasswordLocator = page.locator("#password-confirm");
        const submitButtonLocator = page.getByRole('button', { name: 'Submit' })
        const notifictionLocator = page.locator("//*[@id='root']/div/h2");    

        await firstNameLocator.fill(validCredentials.firstName);
        await lastNameLocator.fill(validCredentials.lastName);
        await addressLocator.fill(validCredentials.address);
        await emailAddressLocator.fill(validCredentials.email);
        await phoneLocator.fill(validCredentials.phone);
        await selectCountryLocator.selectOption({ label: validCredentials.country });
        await radioGenderLocator.check();
        await checkboxHobbiesLocator.setChecked(true);
        await languageLocator.fill(validCredentials.language);
        await selectSkillsLocator.selectOption(validCredentials.skills);
        await selectYearsLocator.selectOption(validCredentials.year);
        await selectMonthLocator.selectOption(validCredentials.month);
        await selectDaysLocator.selectOption(validCredentials.day);
        await passwordLocator.fill(validCredentials.password);
        await confirmPasswordLocator.fill(validCredentials.confirmPassword);
        await submitButtonLocator.click(); 
        await expect(notifictionLocator).toContainText(NOTIFICATION.REGISTER_SUCCESS);
                        await await page.waitForTimeout(5000);

    });
});



































