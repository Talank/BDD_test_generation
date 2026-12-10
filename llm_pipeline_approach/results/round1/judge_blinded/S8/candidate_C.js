const { Given, When, Then } = require('@cucumber/cucumber');
const scope = require('./scope');

// The project keeps shared state on the `scope` module object, so these steps
// share values through `scope` rather than `this`.

Given('<step 1>', async ( expected_status ) => {
  // Store the expected final status so the end-of-Scenario check can compare it
  scope.expected_status = expected_status;
});

Given('<step 2, 3, 4, 5>', async ( expected_text ) => {
  // The report is not complete until the Scenario ends,
  // so store the expected text to be checked then
  if ( !Array.isArray( scope.expected_in_report ) ) {
    scope.expected_in_report = [];
  }
  scope.expected_in_report.push( expected_text );
});

Given('<step 6>', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

Then('<step 7, 16>', { timeout: -1 }, async ( question_id ) => {
  await scope.examinePageID( scope, question_id );
});

When('<step 8, 12>', { timeout: -1 }, async ( var_name, answer ) => {
  await scope.steps.set_regular_var( scope, var_name, answer );
});

When('<step 9, 11, 13, 15>', { timeout: -1 }, async () => {
  await scope.continue( scope );
});

When('<step 10, 14>', { timeout: -1 }, async () => {
  await scope.steps.sign( scope );
});

When('<step 17>', { timeout: -1 }, async ( full_or_partial_file_href ) => {
  await scope.steps.download( scope, full_or_partial_file_href );
});

Then('<step 18, 19>', { timeout: -1 }, async ( existing_pdf_path, new_pdf_path ) => {
  await scope.steps.compare_pdfs( scope, { existing_pdf_path, new_pdf_path } );
});
