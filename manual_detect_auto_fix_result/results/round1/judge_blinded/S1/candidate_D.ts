import { Given, Then, When } from "@cucumber/cucumber";
import CommonPage from "../pages/CommonPage";
import HomePage from "../pages/HomePage";
import RegisterUserPage from "../pages/RegisterUserPage";
import StringUtil from "../../support/utils/StringUtil";

Given('<step 1>', async function () {
    await new HomePage(this.web).navigateToHomePage();
});

Given('<step 2>', async function () {
    await new CommonPage(this.web).navigateToRegisterUser();
});

When('<step 3>',
    async function (firstName: string, lastName: string, email: string, telephone: string, password: string,
        confirmPassword: string, subscribe: string, digits: number) {
        const registerUserPage = new RegisterUserPage(this.web);
        const uniqueEmail = StringUtil.formatString(email, StringUtil.randomNumberString(digits));
        await registerUserPage.enterRegistrationDetails(firstName, lastName, uniqueEmail, telephone, password,
            confirmPassword, subscribe);
        await registerUserPage.agreePrivacyPolicy();
        await registerUserPage.clickContinueButton();
    });

Then('<step 4, 6>', async function (message: string) {
    await new CommonPage(this.web).verifyTitleMessage(message);
});

Then('<step 5>', async function () {
    await new CommonPage(this.web).logout();
});
