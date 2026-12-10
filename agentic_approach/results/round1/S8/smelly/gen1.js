const { Given, When, Then } = require('@cucumber/cucumber');
const scope = require('./scope');

Given('the final Scenario status should be {string}', async function ( expected_status ) {
  // Checked after the Scenario finishes
  scope.expected_status = expected_status;
});

Given('the Scenario report should include:', async function ( expected_text ) {
  // Checked against the report after the Scenario finishes
  if ( !Array.isArray( scope.expected_in_report ) ) {
    scope.expected_in_report = [];
  }
  scope.expected_in_report.push( expected_text );
});

Given('I start the interview at {string}', { timeout: -1 }, async function ( file_name ) {
  await scope.load( scope, file_name );
});

Then('the question id should be {string}', { timeout: -1 }, async function ( question_id ) {
  await scope.examinePageID( scope, question_id );
});

When('I set the var {string} to {string}', { timeout: -1 }, async function ( var_name, answer ) {
  await scope.steps.set_regular_var( scope, var_name, answer );
});

When('I tap to continue', { timeout: -1 }, async function () {
  await scope.continue( scope );
});

Then('I sign', { timeout: -1 }, async function () {
  await scope.steps.sign( scope );
});

When('I download {string}', { timeout: -1 }, async function ( full_or_partial_file_href ) {
  await scope.steps.download( scope, full_or_partial_file_href );
});

Then('I expect the baseline PDF {string} and the new PDF {string} to be the same', { timeout: -1 }, async function ( existing_pdf_path, new_pdf_path ) {
  await scope.steps.compare_pdfs( scope, { existing_pdf_path, new_pdf_path } );
});
