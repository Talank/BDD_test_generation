const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, data_table ) => {
  let var_data = await scope.normalizeTable( scope, { var_data: data_table.hashes() });
  await scope.ensureSpecialRows( scope, { var_data });

  let curr_id = await scope.get_page_id( scope );
  let max_pages = 200;
  let pages_seen = 0;
  while ( curr_id !== target_id ) {
    if ( pages_seen >= max_pages ) {
      throw new Error( `Did not reach the page "${ target_id }" after ${ max_pages } pages. Stopped on the page "${ curr_id }".` );
    }
    await scope.setFields( scope, { var_data, ensure_navigation: true });
    curr_id = await scope.get_page_id( scope );
    pages_seen += 1;
  }

  expect( curr_id ).to.equal( target_id );
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected_text ) => {
  let json = await scope.getPageJSON( scope );
  expect( json, `The page's JSON data could not be retrieved.` ).to.exist;
  expect( json.variables, `The page's JSON data has no variables.` ).to.exist;
  expect( json.variables, `The JSON variable "${ var_name }" does not exist.` ).to.have.property( var_name );

  let actual_text = String( json.variables[ var_name ] ).replace( /\r\n/g, '\n' );
  expect( actual_text ).to.equal( expected_text.replace( /\r\n/g, '\n' ) );
});
