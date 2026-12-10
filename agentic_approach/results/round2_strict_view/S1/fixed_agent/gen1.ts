import { Given, Then, When } from "@cucumber/cucumber";
import Assert from "../../support/playwright/asserts/Assert";
import StringUtil from "../../support/utils/StringUtil";
import CommonConstants from "../../support/constants/CommonConstants";
import Constants from "../constants/Constants";

Given('user is on home page', async function () {
    await this.web.getPage().goto(process.env.BASE_URL);
    await this.web.waitForLoadState();
});

Given('user navigate to registration page', async function () {
    const url = new URL("index.php?route=account/register", process.env.BASE_URL).toString();
    await this.web.getPage().goto(url);
    await this.web.waitForLoadState();
});

When('the user enters the registration details {string}, {string}, {string}, {string}, {string}, {string}, {string}, agrees to the privacy policy and submits the form',
    async function (firstName: string, lastName: string, email: string, telephone: string, password: string,
        confirmPassword: string, subscribe: string) {
        const uniqueEmail = StringUtil.formatString(email, StringUtil.randomAlphanumericString(CommonConstants.THREE + CommonConstants.TWO));
        await this.web.editBox("#input-firstname", "First Name").fill(firstName);
        await this.web.editBox("#input-lastname", "Last Name").fill(lastName);
        await this.web.editBox("#input-email", "E-Mail").fill(uniqueEmail);
        await this.web.editBox("#input-telephone", "Telephone").fill(telephone);
        await this.web.editBox("#input-password", Constants.PASSWORD).fill(password);
        await this.web.editBox("#input-confirm", "Password Confirm").fill(confirmPassword);
        const option = subscribe.trim().toLowerCase() === "yes" ? "yes" : "no";
        await this.web.element(`label[for='input-newsletter-${option}']`, "Subscribe").click();
        await this.web.element("label[for='input-agree']", "Privacy Policy").click();
        await this.web.element("input[value='Continue']", "Continue Button").click();
        await this.web.waitForLoadState();
    });

Then('user should see a message {string}', async function (message: string) {
    const actual: string = await this.web.element("#content h1", Constants.MESSAGE).getTextContent();
    await Assert.assertEquals(actual.trim(), message, Constants.MESSAGE);
});

When('user logs out of application', async function () {
    const url = new URL("index.php?route=account/logout", process.env.BASE_URL).toString();
    await this.web.getPage().goto(url);
    await this.web.waitForLoadState();
});
