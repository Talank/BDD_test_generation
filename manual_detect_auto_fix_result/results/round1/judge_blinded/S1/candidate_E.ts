import { Given, Then, When } from "@cucumber/cucumber";
import CommonPage from "../pages/CommonPage";
import HomePage from "../pages/HomePage";
import RegisterUserPage from "../pages/RegisterUserPage";

Given('<step 1>', async function () {
    await new HomePage(this.web).navigateToHomePage();
});

Given('<step 2>', async function () {
    await new CommonPage(this.web).navigateToRegisterUser();
});

When('<step 3>',
    async function (firstName: string, lastName: string, email: string, telephone: string, password: string,
        confirmPassword: string, subscribe: string) {
        const registerUserPage = new RegisterUserPage(this.web);
        await registerUserPage.enterRegistrationDetails(firstName, lastName, email, telephone, password,
            confirmPassword, subscribe);
        // The next step expects the account to exist, so this step also submits the form.
        await registerUserPage.agreePrivacyPolicy();
        await registerUserPage.clickContinueButton();
    });

Then('<step 4, 6>', async function (message: string) {
    await new CommonPage(this.web).verifyTitleMessage(message);
});

Then('<step 5>', async function () {
    await new CommonPage(this.web).logout();
});
