const { Given, When, Then } = require('@cucumber/cucumber');
const scope = require('./scope');

// The final status can only be checked after the Scenario has finished,
// so this step stores the expected status on the shared `scope` object.
Given('the final Scenario status should be {string}', async ( expected_status ) => {
  scope.expected_status = expected_status;
});

// The report only exists once the Scenario has finished, so this step stores
// the expected text. `scope.reportIncludesAllExpected` can check it later.
Then('the Scenario report should include:', async ( expected_text ) => {
  if ( !scope.expected_in_report ) {
    scope.expected_in_report = [];
  }
  scope.expected_in_report.push( expected_text );
});

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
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

When('I sign', { timeout: -1 }, async () => {
  await scope.steps.sign( scope );
});

When('I download {string}', { timeout: -1 }, async ( full_or_partial_file_href ) => {
  await scope.steps.download( scope, full_or_partial_file_href );
});

Then(
  'I expect the baseline PDF {string} and the new PDF {string} to be the same',
  { timeout: -1 },
  async ( existing_pdf_path, new_pdf_path ) => {
    const result = await scope.steps.compare_pdfs( scope, { existing_pdf_path, new_pdf_path });
    if ( result === false ) {
      throw new Error( `The baseline PDF "${ existing_pdf_path }" and the new PDF "${ new_pdf_path }" are not the same.` );
    }
  }
);
