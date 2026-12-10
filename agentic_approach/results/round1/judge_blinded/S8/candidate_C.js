const { Given, When, Then } = require('@cucumber/cucumber');
const scope = require('./scope');

// The final status can only be checked after the Scenario has finished,
// so this step stores the expected status on the shared `scope` object.
Given('<step 1>', async ( expected_status ) => {
  scope.expected_status = expected_status;
});

// The report only exists once the Scenario has finished, so this step stores
// the expected text. `scope.reportIncludesAllExpected` can check it later.
Then('<step 2, 3, 4, 5>', async ( expected_text ) => {
  if ( !scope.expected_in_report ) {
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

Then(
  '<step 18, 19>',
  { timeout: -1 },
  async ( existing_pdf_path, new_pdf_path ) => {
    const result = await scope.steps.compare_pdfs( scope, { existing_pdf_path, new_pdf_path });
    if ( result === false ) {
      throw new Error( `The baseline PDF "${ existing_pdf_path }" and the new PDF "${ new_pdf_path }" are not the same.` );
    }
  }
);
