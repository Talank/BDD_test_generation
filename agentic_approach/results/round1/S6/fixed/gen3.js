const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, raw_var_data ) => {
  const var_data = await scope.normalizeTable( scope, { raw_var_data });

  let curr_id = await scope.get_page_id( scope );
  while ( curr_id !== target_id ) {
    // setFields fills the page from the table and, with ensure_navigation, fails if it can't move on
    await scope.setFields( scope, { var_data, ensure_navigation: true });
    curr_id = await scope.get_page_id( scope );
  }

  expect( curr_id ).to.equal( target_id );
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected_text ) => {
  const json = await scope.getPageJSON( scope );
  expect( json.variables, `The page JSON has no variables` ).to.exist;
  expect( json.variables, `The page JSON has no variable "${ var_name }"` ).to.have.property( var_name );
  expect( String( json.variables[ var_name ] ) ).to.equal( expected_text );
});
