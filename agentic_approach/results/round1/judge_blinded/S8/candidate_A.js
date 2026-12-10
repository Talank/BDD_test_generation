const { Given, When, Then } = require('@cucumber/cucumber');
const path = require('path');
const fg = require('fast-glob');
const { expect } = require('chai');
const scope = require('./scope');

Given('<step 1>', async ( expected_status ) => {
  scope.expected_status = [ expected_status ];
});

Given('<step 2, 3, 4, 5>', async ( expected_report_text ) => {
  if ( !scope.expected_in_report ) {
    scope.expected_in_report = [];
  }
  scope.expected_in_report.push( expected_report_text );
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

Then('<step 10, 14>', { timeout: -1 }, async () => {
  await scope.steps.sign( scope );
});

When('<step 17>', { timeout: -1 }, async ( full_or_partial_file_href ) => {
  await scope.steps.download( scope, full_or_partial_file_href );
});

Then('<step 18, 19>', { timeout: -1 }, async ( baseline_pdf_name, new_pdf_name ) => {
  const found_baselines = await fg(
    `**/data/sources/${ baseline_pdf_name }`,
    { ignore: [ '**/node_modules/**' ] }
  );
  const existing_pdf_path = found_baselines.length > 0
    ? found_baselines[ 0 ]
    : path.join( 'data', 'sources', baseline_pdf_name );
  const new_pdf_path = path.join( scope.paths.scenario, new_pdf_name );

  const pdfs_are_the_same = await scope.steps.compare_pdfs( scope, {
    existing_pdf_path,
    new_pdf_path,
  });
  expect( pdfs_are_the_same ).to.be.true;
});
