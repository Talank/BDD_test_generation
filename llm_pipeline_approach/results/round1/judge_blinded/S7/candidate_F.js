const { When, Then, Given } = require('@cucumber/cucumber');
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
  await scope.examinePageID( scope, question_id );
});
