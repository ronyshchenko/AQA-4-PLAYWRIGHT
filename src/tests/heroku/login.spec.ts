import test, { expect } from "@playwright/test";

interface ICredentials {
    username: string;
    password: string;
}

enum NOTIFICATION {
    LOGIN_SUCCESS = 'You logged into a secure area!',
    LOGOUT_SUCCESS = 'You logged out of the secure area!',
    INVALID_PASSWORD = 'Your password is invalid!',
    INVALID_USERNAME = 'Your username is invalid!'
}

const validCredentials: ICredentials = {
        username: 'tomsmith',
        password: 'SuperSecretPassword!'
    };    

const invalidCredentials: ICredentials[] = [
    {
        username: 'Vasya Pupkin',
        password: validCredentials.password
    },
    {
        username: validCredentials.username,
        password: 'fasfsafsfsfasfsfasf'
    },
  
];    

test.describe("[Heroku App] [Form Autentifcation]", () => {
    test.beforeEach(async ({page}) => {
        const url = 'https://the-internet.herokuapp.com/';
        const loginLink = page.locator('a[href="/login"]');
        await page.goto(url);
        await loginLink.click();
    });
    
    test("Should login with valid credentials", async ({page}) => {
        // const loginLink = page.locator('a[href="/login"]');
        const usernameInput = page.locator("#username");
        const passwordInput = page.locator("#password");
        const loginButton = page.locator("//button[@type='submit']");
        const notification = page.locator("#flash");
        const securePageTitle = page.locator("h2");

        // await page.goto(url);
        // await loginLink.click();
        await usernameInput.fill(validCredentials.username);
        await passwordInput.fill(validCredentials.password);
        await loginButton.click();
        await page.waitForTimeout(1000);
        await expect(notification).toContainText(NOTIFICATION.LOGIN_SUCCESS);
        await expect(securePageTitle).toHaveText("Secure Area");  
    });
    
    test("Should logout", async ({page}) => {
        // const loginLink = page.locator('a[href="/login"]');
        const usernameInput = page.locator("#username");
        const passwordInput = page.locator("#password");
        const loginButton = page.locator("//button[@type='submit']");
        const notification = page.locator("#flash");
        const logoutButton = page.locator('a[href="/logout"]');
        const PageTitle = page.locator("h2");
        
        //pre-condition
        // await page.goto(url);
        // await loginLink.click();
        await usernameInput.fill(validCredentials.username);
        await passwordInput.fill(validCredentials.password);
        await loginButton.click();
        await expect(notification).toContainText(NOTIFICATION.LOGIN_SUCCESS);

        //act
        await logoutButton.click();
        await expect(notification).toContainText(NOTIFICATION.LOGOUT_SUCCESS);
        await expect(PageTitle).toHaveText("Login Page");
    });
    
    test("Should not login with invalid login", async ({page}) => {
        // const loginLink = page.locator('a[href="/login"]');
        const usernameInput = page.locator("#username");
        const passwordInput = page.locator("#password");
        const loginButton = page.locator("//button[@type='submit']");
        const notification = page.locator("#flash");
        
        // await page.goto(url);
        // await loginLink.click();
        const { username, password } = invalidCredentials[0]!; 

        await usernameInput.fill(username);
        await passwordInput.fill(password);
        await loginButton.click();
        await expect(notification).toContainText(NOTIFICATION.INVALID_USERNAME);
    }) 
});