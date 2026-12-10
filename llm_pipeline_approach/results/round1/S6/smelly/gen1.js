const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

// Highest number of pages this step will answer before it gives up
const MAX_PAGES_TO_TARGET = 100;

const is_on_page = async ( target_id ) => {
  const page_id = await scope.get_page_id( scope );
  return page_id === target_id
    || page_id === scope.to_docassemble_sanitized_id( target_id );
};

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, data_table ) => {
  const var_data = await scope.normalizeTable( scope, { var_data: data_table.hashes() });

  for ( let page_count = 0; page_count <= MAX_PAGES_TO_TARGET; page_count++ ) {
    if ( await is_on_page( target_id ) ) { return; }
    await scope.setFields( scope, { var_data, ensure_navigation: true });
  }

  throw new Error(
    `Did not reach the page with the id "${ target_id }" within ${ MAX_PAGES_TO_TARGET } pages.`
  );
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected_text ) => {
  const json = await scope.getPageJSON( scope );
  const actual_text = json.variables[ var_name ];
  expect( actual_text ).to.equal( expected_text );
});
