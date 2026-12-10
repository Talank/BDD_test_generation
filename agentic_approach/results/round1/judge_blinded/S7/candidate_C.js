const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

Given('<step 1, 5>', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('<step 2>', { timeout: -1 }, async () => {
  await scope.steps.sign( scope );
});

When('<step 6>', { timeout: -1 }, async ( name ) => {
  await scope.steps.sign( scope, name );
});

When('<step 3, 7>', { timeout: -1 }, async () => {
  await scope.steps.screenshot( scope );
});

Then('<step 4, 8>', { timeout: -1 }, async () => {
  await scope.continue( scope );
});

Then('<step 9>', { timeout: -1 }, async ( question_id ) => {
  const page_id = await scope.get_page_id( scope );
  const expected_id = scope.to_docassemble_sanitized_id( question_id );
  expect( page_id ).to.equal( expected_id );
});
