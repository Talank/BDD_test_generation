const {
  Given,
  When,
  Then,
} = require('@cucumber/cucumber');
const scope = require('./scope');

// The project keeps scenario state on the shared `scope` module object,
// so these steps use plain async arrow functions that do not touch `this`.

Given('the final Scenario status should be {string}', async ( status ) => {
  scope.expected_status = status;
});

Given('the Scenario report should include:', async ( expected_text ) => {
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

Then('I sign', { timeout: -1 }, async () => {
  await scope.steps.sign( scope );
});

When('I download {string}', { timeout: -1 }, async ( full_or_partial_file_href ) => {
  await scope.steps.download( scope, full_or_partial_file_href );
});

Then(
  'I expect the baseline PDF {string} and the new PDF {string} to be the same',
  { timeout: -1 },
  async ( existing_pdf_path, new_pdf_path ) => {
    await scope.steps.compare_pdfs( scope, { existing_pdf_path, new_pdf_path });
  }
);
