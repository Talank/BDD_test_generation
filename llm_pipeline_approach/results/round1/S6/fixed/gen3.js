const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

// The project's steps pass the shared `scope` module itself around as
// the scenario state, so these steps do the same.

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, raw_var_data ) => {
  const var_data = await scope.normalizeTable( scope, { raw_var_data });
  const sanitized_target = scope.to_docassemble_sanitized_id( target_id );

  let current_id = await scope.get_page_id( scope );
  let pages_visited = 0;
  const max_pages = 200;

  while ( scope.to_docassemble_sanitized_id( current_id || '' ) !== sanitized_target ) {
    if ( pages_visited >= max_pages ) {
      throw new Error(`Did not reach the page "${ target_id }" after ${ max_pages } pages. Stopped on "${ current_id }".`);
    }

    const previous_id = current_id;
    await scope.setFields( scope, { var_data, ensure_navigation: true });
    current_id = await scope.get_page_id( scope );
    pages_visited += 1;

    if ( current_id === previous_id && scope.to_docassemble_sanitized_id( current_id || '' ) !== sanitized_target ) {
      throw new Error(`Got stuck on the page "${ current_id }" while trying to get to "${ target_id }".`);
    }
  }
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected_text ) => {
  const json = await scope.getPageJSON( scope );
  const variables = ( json && json.variables ) ? json.variables : json;
  expect( variables, `Could not get the page's JSON variables` ).to.exist;
  expect( variables[ var_name ] ).to.equal( expected_text );
});
