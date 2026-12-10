// src/web/steps/SearchProductSteps.ts
Given('<step 1>', async function () {
    await new HomePage(this.web).navigateToHomePage();
});

// src/web/steps/RegisterUserSteps.ts
Given('<step 2>', async function () {
    await new CommonPage(this.web).navigateToRegisterUser();
});

// src/web/steps/RegisterUserSteps.ts
When('<step 3>',
    async function (firstName, lastName, email, telephone, password, confirmPassword, subscribe) {
        email = StringUtil.formatString(email, StringUtil.randomNumberString(5));
        await new RegisterUserPage(this.web).enterRegistrationDetails(firstName, lastName, email, telephone, password, confirmPassword, subscribe);
        await new RegisterUserPage(this.web).agreePrivacyPolicy();
        await new RegisterUserPage(this.web).clickContinueButton();
});

// src/web/steps/RegisterUserSteps.ts
Then('<step 4, 6>', async function (message) {
    await new CommonPage(this.web).verifyTitleMessage(message);
});

// src/web/steps/RegisterUserSteps.ts
Then('<step 5>', async function () {
    await new CommonPage(this.web).logout();
});
