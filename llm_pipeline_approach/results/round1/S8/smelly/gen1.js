const { Given, When, Then } = require('@cucumber/cucumber');
const scope = require('./scope');

// Steps share state through the `scope` module, the same way lib/steps.js does.

Given('the final Scenario status should be {string}', async ( expected_status ) => {
  // Saved here and checked when the Scenario ends
  scope.expected_status = expected_status;
});

Then('the Scenario report should include:', async ( expected_text ) => {
  // Saved here and checked against the report when the Scenario ends
  if ( !Array.isArray( scope.expected_in_report )) {
    scope.expected_in_report = [];
  }
  scope.expected_in_report.push( expected_text );
});

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
  await scope.afterStep( scope, { waitForShowIf: true });
});

Then('the question id should be {string}', { timeout: -1 }, async ( question_id ) => {
  await scope.examinePageID( scope, question_id );
});

When('I set the var {string} to {string}', { timeout: -1 }, async ( var_name, answer ) => {
  await scope.steps.set_regular_var( scope, var_name, answer );
});

When('I tap to continue', { timeout: -1 }, async () => {
  await scope.continue( scope );
});

Then('I sign', { timeout: -1 }, async () => {
  await scope.steps.sign( scope );
});

When('I download {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.steps.download( scope, file_name );
});

Then('I expect the baseline PDF {string} and the new PDF {string} to be the same', { timeout: -1 }, async ( existing_pdf_path, new_pdf_path ) => {
  await scope.steps.compare_pdfs( scope, { existing_pdf_path, new_pdf_path });
});
