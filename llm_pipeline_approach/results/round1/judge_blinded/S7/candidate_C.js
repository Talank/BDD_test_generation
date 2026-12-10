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

When('<step 4, 8>', { timeout: -1 }, async () => {
  await scope.continue( scope );
});

Then('<step 9>', { timeout: -1 }, async ( question_id ) => {
  const expected_id = scope.to_docassemble_sanitized_id( question_id );
  const actual_id = await scope.get_page_id( scope );
  const sanitized_actual_id = scope.to_docassemble_sanitized_id( actual_id || `` );
  expect( sanitized_actual_id, `The question id should be "${ question_id }", but it was "${ actual_id }".` )
    .to.equal( expected_id );
});
