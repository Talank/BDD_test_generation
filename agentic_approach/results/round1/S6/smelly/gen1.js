const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, raw_var_data ) => {
  let var_data = await scope.normalizeTable( scope, { raw_var_data });
  let target = scope.to_docassemble_sanitized_id( target_id );

  let current_id = await scope.get_page_id( scope );
  while ( scope.to_docassemble_sanitized_id( current_id ) !== target ) {
    let previous_id = current_id;
    await scope.setFields( scope, { var_data, ensure_navigation: true });
    current_id = await scope.get_page_id( scope );
    if ( current_id === previous_id ) {
      throw new Error(
        `Could not get to "${ target_id }". Stuck on the page with the id "${ current_id }".`
      );
    }
  }
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected_text ) => {
  let page_json = await scope.getPageJSON( scope );
  let actual_text = page_json.variables[ var_name ];
  expect( actual_text ).to.equal( expected_text );
});
