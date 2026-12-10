const { Given, When, Then } = require('@cucumber/cucumber');
const scope = require('./scope');

// Steps share state through the `scope` module, the same way lib/steps.js does.

Given('<step 1>', async ( expected_status ) => {
  // Saved here and checked when the Scenario ends
  scope.expected_status = expected_status;
});

Then('<step 2, 3, 4, 5>', async ( expected_text ) => {
  // Saved here and checked against the report when the Scenario ends
  if ( !Array.isArray( scope.expected_in_report )) {
    scope.expected_in_report = [];
  }
  scope.expected_in_report.push( expected_text );
});

Given('<step 6>', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
  await scope.afterStep( scope, { waitForShowIf: true });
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

Then('<step 10, 14>', { timeout: -1 }, async () => {
  await scope.steps.sign( scope );
});

When('<step 17>', { timeout: -1 }, async ( file_name ) => {
  await scope.steps.download( scope, file_name );
});

Then('<step 18, 19>', { timeout: -1 }, async ( existing_pdf_path, new_pdf_path ) => {
  await scope.steps.compare_pdfs( scope, { existing_pdf_path, new_pdf_path });
});
