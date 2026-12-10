import { Given, Then, When } from "@cucumber/cucumber";
import Assert from "../../support/playwright/asserts/Assert";
import StringUtil from "../../support/utils/StringUtil";

function appUrl(route: string): string {
    return new URL(route, process.env.BASE_URL).toString();
}

Given('user is on home page', async function () {
    await this.web.getPage().goto(process.env.BASE_URL);
    await this.web.waitForLoadState();
});

Given('user navigate to registration page', async function () {
    await this.web.getPage().goto(appUrl("index.php?route=account/register"));
    await this.web.waitForLoadState();
});

When('the user enters the registration details {string}, {string}, {string}, {string}, {string}, {string}, {string} with a random 5-digit number substituted into the email, agrees to the privacy policy and clicks continue',
    async function (firstName: string, lastName: string, email: string, telephone: string, password: string,
        confirmPassword: string, subscribe: string) {
        const randomNumber = String(Math.floor(10000 + Math.random() * 90000));
        const userEmail = StringUtil.formatString(email, randomNumber);
        await this.web.editBox("#input-firstname", "First Name").fill(firstName);
        await this.web.editBox("#input-lastname", "Last Name").fill(lastName);
        await this.web.editBox("#input-email", "Email").fill(userEmail);
        await this.web.editBox("#input-telephone", "Telephone").fill(telephone);
        await this.web.editBox("#input-password", "Password").fill(password);
        await this.web.editBox("#input-confirm", "Confirm Password").fill(confirmPassword);
        if (subscribe.toLowerCase() === "yes") {
            await this.web.element("label[for='input-newsletter-yes']", "Subscribe Yes").click();
        } else {
            await this.web.element("label[for='input-newsletter-no']", "Subscribe No").click();
        }
        await this.web.element("label[for='input-agree']", "Privacy Policy").click();
        await this.web.element("input[value='Continue']", "Continue Button").click();
        await this.web.waitForLoadState();
    });

Then('user should see a title message {string}', async function (message: string) {
    const title = await this.web.element("h1.page-title", "Title Message").getTextContent();
    await Assert.assertEquals(title.trim(), message, "Title Message");
});

Then('user logs out of application', async function () {
    await this.web.getPage().goto(appUrl("index.php?route=account/logout"));
    await this.web.waitForLoadState();
});
