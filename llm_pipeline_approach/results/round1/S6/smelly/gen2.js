const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, data_table ) => {
  let var_data = await scope.normalizeTable( scope, { raw_var_data: data_table.raw() });

  let curr_id = await scope.get_page_id( scope );
  while ( curr_id !== target_id ) {
    await scope.setFields( scope, { var_data, ensure_navigation: true });

    let next_id = await scope.get_page_id( scope );
    if ( next_id === curr_id ) {
      throw new Error( `Could not get to the page "${ target_id }". Stuck on the page "${ curr_id }".` );
    }
    curr_id = next_id;
  }

  expect( curr_id ).to.equal( target_id );
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected_value ) => {
  let json = await scope.getPageJSON( scope );
  let actual_value = json.variables[ var_name ];
  expect( actual_value ).to.equal( expected_value );
});
