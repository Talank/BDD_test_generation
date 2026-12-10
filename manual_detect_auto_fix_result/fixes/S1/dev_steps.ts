// src/web/steps/SearchProductSteps.ts
Given('user is on home page', async function () {
    await new HomePage(this.web).navigateToHomePage();
});

// src/web/steps/RegisterUserSteps.ts
Given('user navigate to registration page', async function () {
    await new CommonPage(this.web).navigateToRegisterUser();
});

// src/web/steps/RegisterUserSteps.ts
When('the user enters the registration details {string}, {string}, {string}, {string}, {string}, {string}, {string}',
    async function (firstName, lastName, email, telephone, password, confirmPassword, subscribe) {
        email = StringUtil.formatString(email, StringUtil.randomNumberString(5));
        await new RegisterUserPage(this.web).enterRegistrationDetails(firstName, lastName, email, telephone, password, confirmPassword, subscribe);
        await new RegisterUserPage(this.web).agreePrivacyPolicy();
        await new RegisterUserPage(this.web).clickContinueButton();
});

// src/web/steps/RegisterUserSteps.ts
Then('user should see a message {string}', async function (message) {
    await new CommonPage(this.web).verifyTitleMessage(message);
});

// src/web/steps/RegisterUserSteps.ts
Then('user logs out of application', async function () {
    await new CommonPage(this.web).logout();
});
