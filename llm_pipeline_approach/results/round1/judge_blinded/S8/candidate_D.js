const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

// Record the status this Scenario is expected to end with, so it can be checked when the Scenario ends
Given('<step 1>', async function ( status ) {
  scope.expected_status = status;
});

// Record text the final Scenario report must contain, so it can be checked when the Scenario ends
Given('<step 2, 3, 4, 5>', async function ( expected_text ) {
  scope.expected_in_report = scope.expected_in_report || [];
  scope.expected_in_report.push( expected_text );
});

Given('<step 6>', { timeout: -1 }, async function ( file_name ) {
  await scope.load( scope, file_name );
});

Then('<step 7, 16>', { timeout: -1 }, async function ( question_id ) {
  await scope.examinePageID( scope, question_id );
});

When('<step 8, 12>', { timeout: -1 }, async function ( var_name, answer ) {
  await scope.steps.set_regular_var( scope, var_name, answer );
});

When('<step 9, 11, 13, 15>', { timeout: -1 }, async function () {
  await scope.continue( scope );
});

When('<step 10, 14>', { timeout: -1 }, async function () {
  await scope.steps.sign( scope );
});

When('<step 17>', { timeout: -1 }, async function ( full_or_partial_file_href ) {
  await scope.steps.download( scope, full_or_partial_file_href );
});

Then(
  '<step 18, 19>',
  { timeout: -1 },
  async function ( existing_pdf_path, new_pdf_path ) {
    const pdfs_are_the_same = await scope.steps.compare_pdfs( scope, {
      existing_pdf_path,
      new_pdf_path,
    });
    expect( pdfs_are_the_same ).to.be.true;
  }
);
