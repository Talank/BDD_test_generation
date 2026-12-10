import { Given, Then, When } from "@cucumber/cucumber";
import CommonPage from "../pages/CommonPage";
import HomePage from "../pages/HomePage";
import RegisterUserPage from "../pages/RegisterUserPage";
import StringUtil from "../../support/utils/StringUtil";

Given('user is on home page', async function () {
    await new HomePage(this.web).navigateToHomePage();
});

Given('user navigate to registration page', async function () {
    await new CommonPage(this.web).navigateToRegisterUser();
});

When('the user enters the registration details {string}, {string}, {string}, {string}, {string}, {string}, {string} with a random {int}-digit number substituted into the email, agrees to the privacy policy and clicks continue',
    async function (firstName: string, lastName: string, email: string, telephone: string, password: string,
        confirmPassword: string, subscribe: string, digits: number) {
        const registerUserPage = new RegisterUserPage(this.web);
        const uniqueEmail = StringUtil.formatString(email, StringUtil.randomNumberString(digits));
        await registerUserPage.enterRegistrationDetails(firstName, lastName, uniqueEmail, telephone, password,
            confirmPassword, subscribe);
        await registerUserPage.agreePrivacyPolicy();
        await registerUserPage.clickContinueButton();
    });

Then('user should see a title message {string}', async function (message: string) {
    await new CommonPage(this.web).verifyTitleMessage(message);
});

Then('user logs out of application', async function () {
    await new CommonPage(this.web).logout();
});
