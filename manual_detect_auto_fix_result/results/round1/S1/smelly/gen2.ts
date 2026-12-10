import { Given, Then, When } from "@cucumber/cucumber";
import CommonPage from "../pages/CommonPage";
import HomePage from "../pages/HomePage";
import RegisterUserPage from "../pages/RegisterUserPage";

Given('user is on home page', async function () {
    await new HomePage(this.web).navigateToHomePage();
});

Given('user navigate to registration page', async function () {
    await new CommonPage(this.web).navigateToRegisterUser();
});

When('the user enters the registration details {string}, {string}, {string}, {string}, {string}, {string}, {string}',
    async function (firstName: string, lastName: string, email: string, telephone: string, password: string,
        confirmPassword: string, subscribe: string) {
        const registerUserPage = new RegisterUserPage(this.web);
        await registerUserPage.enterRegistrationDetails(firstName, lastName, email, telephone, password,
            confirmPassword, subscribe);
        // The next step expects the account to exist, so this step also submits the form.
        await registerUserPage.agreePrivacyPolicy();
        await registerUserPage.clickContinueButton();
    });

Then('user should see a message {string}', async function (message: string) {
    await new CommonPage(this.web).verifyTitleMessage(message);
});

Then('user logs out of application', async function () {
    await new CommonPage(this.web).logout();
});
