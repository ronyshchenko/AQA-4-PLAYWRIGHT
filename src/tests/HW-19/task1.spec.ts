//   Разработайте смоук тест-сьют с тестами на REGISTER на странице 
// https://anatoly-karpovich.github.io/demo-login-form/

//   Требования:
//     Страница регистрации:
//       Username: обязательное, от 3 до 40 символов включительно, запрещены префиксные/постфиксные 
// пробелы, как и имя состоящее из одних пробелов
//       Password: обязательное, от 8 до 20 символов включительно, необходима хотя бы одна буква в верхнем и 
// нижнем регистрах, пароль из одних пробелов запрещен
//     Страница логина:
//       Username: обязательное
//       Password: обязательное

import test, { expect } from "@playwright/test";


interface ICredentials {
    username: string;
    password: string;
}

enum NOTIFICATION {
    REGISTER_SUCCESS = 'Successfully registered! Please, click Back to return on login page',
}

const validCredentials: ICredentials = {
        username: 'userName',
        password: 'userPassword'
    };    

test.describe("[anatoly-karpovich] [Form Autentifcation]", () => {
    test.beforeEach(async ({page}) => {
        const url = 'https://anatoly-karpovich.github.io/demo-login-form/';
        await page.goto(url);
    });
    
    test("Should registration and login with valid credentials", async ({page}) => {

        // for registration

        const registerLink = page.locator('#registerOnLogin');
        const usernameInput = page.locator("#userNameOnRegister");
        const passwordInput = page.locator("#passwordOnRegister");
        const registerButton = page.locator("#register");
        const notification = page.locator("#errorMessageOnRegister");

        // for login

        const backOnRegisterLink = page.locator('#backOnRegister');
        const userLink = page.locator("#userName");
        const passwordLink = page.locator("#password");
        const submitButton = page.locator("#submit");
        const notific = page.locator("#successMessage");    
       
         // registration

        await registerLink.click();
        await usernameInput.fill(validCredentials.username);
        await passwordInput.fill(validCredentials.password);
        await registerButton.click();
        await expect(notification).toContainText(NOTIFICATION.REGISTER_SUCCESS);

        // login
        await backOnRegisterLink.click();
        await userLink.fill(validCredentials.username);
        await passwordLink.fill(validCredentials.password);
        await submitButton.click();
        await expect(notific).toContainText(validCredentials.username);
    });
});



































