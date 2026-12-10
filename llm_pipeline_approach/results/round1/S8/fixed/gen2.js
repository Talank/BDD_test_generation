const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

// Record the status this Scenario is expected to end with, so it can be checked when the Scenario ends
Given('the final Scenario status should be {string}', async function ( status ) {
  scope.expected_status = status;
});

// Record text the final Scenario report must contain, so it can be checked when the Scenario ends
Given('the Scenario report should include:', async function ( expected_text ) {
  scope.expected_in_report = scope.expected_in_report || [];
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

When('I sign', { timeout: -1 }, async function () {
  await scope.steps.sign( scope );
});

When('I download {string}', { timeout: -1 }, async function ( full_or_partial_file_href ) {
  await scope.steps.download( scope, full_or_partial_file_href );
});

Then(
  'I expect the baseline PDF {string} and the new PDF {string} to be the same',
  { timeout: -1 },
  async function ( existing_pdf_path, new_pdf_path ) {
    const pdfs_are_the_same = await scope.steps.compare_pdfs( scope, {
      existing_pdf_path,
      new_pdf_path,
    });
    expect( pdfs_are_the_same ).to.be.true;
  }
);
