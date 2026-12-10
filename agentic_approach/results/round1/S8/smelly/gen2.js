const { Given, When, Then } = require('@cucumber/cucumber');
const path = require('path');
const fg = require('fast-glob');
const { expect } = require('chai');
const scope = require('./scope');

Given('the final Scenario status should be {string}', async ( expected_status ) => {
  scope.expected_status = [ expected_status ];
});

Given('the Scenario report should include:', async ( expected_report_text ) => {
  if ( !scope.expected_in_report ) {
    scope.expected_in_report = [];
  }
  scope.expected_in_report.push( expected_report_text );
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

Then('I expect the baseline PDF {string} and the new PDF {string} to be the same', { timeout: -1 }, async ( baseline_pdf_name, new_pdf_name ) => {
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
