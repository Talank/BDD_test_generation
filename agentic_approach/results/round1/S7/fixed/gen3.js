const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I sign', { timeout: -1 }, async () => {
  await scope.steps.sign( scope );
});

When('I sign with the name {string}', { timeout: -1 }, async ( name ) => {
  await scope.steps.sign( scope, name );
});

When('I take a screenshot', { timeout: -1 }, async () => {
  await scope.steps.screenshot( scope );
});

When('I tap to continue', { timeout: -1 }, async () => {
  await scope.continue( scope );
});

Then('the question id should be {string}', { timeout: -1 }, async ( question_id ) => {
  const page_id = await scope.get_page_id( scope );
  expect(
    scope.to_docassemble_sanitized_id( page_id ),
    `The question id should have been "${ question_id }", but it was "${ page_id }".`
  ).to.equal( scope.to_docassemble_sanitized_id( question_id ) );
});
