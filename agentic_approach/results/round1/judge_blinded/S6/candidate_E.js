const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

// The project keeps its shared state on the `scope` module and passes it to
// every helper. These steps do the same.

Given('<step 1>', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('<step 2>', { timeout: -1 }, async ( target_id, raw_var_data ) => {
  const var_data = await scope.normalizeTable( scope, { raw_var_data });

  let id = await scope.get_page_id( scope );
  while ( id !== target_id ) {
    // Fill in the current page with the table data and continue to the next page
    await scope.setFields( scope, { var_data, ensure_navigation: true });
    id = await scope.get_page_id( scope );
  }
});

Then('<step 3, 4, 5, 6, 7>', { timeout: -1 }, async ( var_name, expected_text ) => {
  const page_json = await scope.getPageJSON( scope );
  // docassemble's get_interview_variables() puts the interview vars under `variables`
  const variables = ( page_json && page_json.variables ) ? page_json.variables : page_json;
  expect( variables[ var_name ] ).to.equal( expected_text );
});
