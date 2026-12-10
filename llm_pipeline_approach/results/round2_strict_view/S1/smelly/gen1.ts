import { Given, Then, When } from "@cucumber/cucumber";
import Assert from "../../support/playwright/asserts/Assert";
import StringUtil from "../../support/utils/StringUtil";
import Constants from "../constants/Constants";

function buildUrl(route: string): string {
    return new URL(route, process.env.BASE_URL).toString();
}

Given('user is on home page', async function () {
    await this.web.getPage().goto(process.env.BASE_URL);
    await this.web.waitForLoadState();
});

Given('user navigate to registration page', async function () {
    await this.web.getPage().goto(buildUrl("index.php?route=account/register"));
    await this.web.waitForLoadState();
});

When('the user enters the registration details {string}, {string}, {string}, {string}, {string}, {string}, {string}',
    async function (firstName: string, lastName: string, email: string, telephone: string, password: string,
        confirmPassword: string, subscribe: string) {
        const uniqueEmail = StringUtil.formatString(email, StringUtil.randomAlphanumericString(8));
        await this.web.editBox("#input-firstname", "First Name").fill(firstName);
        await this.web.editBox("#input-lastname", "Last Name").fill(lastName);
        await this.web.editBox("#input-email", "E-Mail").fill(uniqueEmail);
        await this.web.editBox("#input-telephone", "Telephone").fill(telephone);
        await this.web.editBox("#input-password", Constants.PASSWORD).fill(password);
        await this.web.editBox("#input-confirm", "Password Confirm").fill(confirmPassword);
        if (subscribe.toLowerCase() === "yes") {
            await this.web.element("label[for='input-newsletter-yes']", "Subscribe Yes").click();
        } else {
            await this.web.element("label[for='input-newsletter-no']", "Subscribe No").click();
        }
        await this.web.element("label[for='input-agree']", "Privacy Policy").click();
        await this.web.element("input[value='Continue']", "Continue Button").click();
        await this.web.waitForLoadState();
    });

Then('user should see a message {string}', async function (message: string) {
    const heading = this.web.element("#content h1", Constants.MESSAGE);
    await heading.waitTillVisible();
    const actual: string = await heading.getTextContent();
    await Assert.assertContains(actual.trim(), message, Constants.MESSAGE);
});

Then('user logs out of application', async function () {
    await this.web.element("#column-right a[href*='route=account/logout']", "Logout").click();
    await this.web.waitForLoadState();
});
