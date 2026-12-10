import { Given, Then, When } from "@cucumber/cucumber";
import Assert from "../../support/playwright/asserts/Assert";
import StringUtil from "../../support/utils/StringUtil";
import CommonConstants from "../../support/constants/CommonConstants";
import Constants from "../constants/Constants";

const FIRST_NAME_TEXTBOX = "#input-firstname";
const LAST_NAME_TEXTBOX = "#input-lastname";
const EMAIL_TEXTBOX = "#input-email";
const TELEPHONE_TEXTBOX = "#input-telephone";
const PASSWORD_TEXTBOX = "#input-password";
const CONFIRM_PASSWORD_TEXTBOX = "#input-confirm";
const NEWSLETTER_YES_RADIO = "label[for='input-newsletter-yes']";
const NEWSLETTER_NO_RADIO = "label[for='input-newsletter-no']";
const PRIVACY_POLICY_CHECKBOX = "label[for='input-agree']";
const CONTINUE_BUTTON = "input[value='Continue']";
const MESSAGE_TEXT = "#content h1";
const REGISTER_ROUTE = "index.php?route=account/register";
const LOGOUT_ROUTE = "index.php?route=account/logout";

Given('user is on home page', async function () {
    await this.web.getPage().goto(process.env.BASE_URL);
    await this.web.waitForLoadState();
});

Given('user navigate to registration page', async function () {
    await this.web.getPage().goto(`${process.env.BASE_URL}${REGISTER_ROUTE}`);
    await this.web.waitForLoadState();
});

When('the user submits the registration form with details {string}, {string}, {string}, {string}, {string}, {string}, {string} after agreeing to the privacy policy',
    async function (firstName: string, lastName: string, email: string, telephone: string, password: string,
        confirmPassword: string, subscribe: string) {
        const uniqueEmail = StringUtil.formatString(email, StringUtil.randomAlphanumericString(8));
        await this.web.editBox(FIRST_NAME_TEXTBOX, "First Name").fill(firstName);
        await this.web.editBox(LAST_NAME_TEXTBOX, "Last Name").fill(lastName);
        await this.web.editBox(EMAIL_TEXTBOX, "Email").fill(uniqueEmail);
        await this.web.editBox(TELEPHONE_TEXTBOX, "Telephone").fill(telephone);
        await this.web.editBox(PASSWORD_TEXTBOX, Constants.PASSWORD).fill(password);
        await this.web.editBox(CONFIRM_PASSWORD_TEXTBOX, "Confirm Password").fill(confirmPassword);
        if (subscribe.toLowerCase() === "yes") {
            await this.web.element(NEWSLETTER_YES_RADIO, "Subscribe Yes").click();
        } else {
            await this.web.element(NEWSLETTER_NO_RADIO, "Subscribe No").click();
        }
        await this.web.element(PRIVACY_POLICY_CHECKBOX, "Privacy Policy").click();
        await this.web.element(CONTINUE_BUTTON, "Continue Button").click();
        await this.web.waitForLoadState();
    });

Then('user should see a message {string}', async function (message: string) {
    const actual = await this.web.element(MESSAGE_TEXT, Constants.MESSAGE).getTextContent();
    await Assert.assertContains((actual ?? CommonConstants.BLANK).trim(), message, Constants.MESSAGE);
});

Then('user logs out of application', async function () {
    await this.web.getPage().goto(`${process.env.BASE_URL}${LOGOUT_ROUTE}`);
    await this.web.waitForLoadState();
});
