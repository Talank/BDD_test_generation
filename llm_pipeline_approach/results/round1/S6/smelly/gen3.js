const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

Given('I start the interview at {string}', { timeout: -1 }, async function ( file_name ) {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async function ( target_id, data_table ) {
  let var_data = await scope.normalizeTable( scope, { raw_var_data: data_table });

  let sanitized_target_id = scope.to_docassemble_sanitized_id( target_id );
  let is_at_target = async function () {
    let current_id = await scope.get_page_id( scope );
    return current_id === target_id || current_id === sanitized_target_id;
  };

  let max_pages = 500;
  let pages_visited = 0;
  while ( !( await is_at_target() ) ) {
    if ( pages_visited >= max_pages ) {
      throw new Error( `Could not reach the page with the id "${ target_id }" after ${ max_pages } pages.` );
    }
    await scope.setFields( scope, { var_data, ensure_navigation: true });
    pages_visited += 1;
  }
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async function ( var_name, expected_text ) {
  let page_json = await scope.getPageJSON( scope );
  let actual_value = page_json.variables[ var_name ];
  expect( actual_value ).to.equal( expected_text );
});
