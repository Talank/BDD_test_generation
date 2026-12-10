const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

// Safety cap so a looping interview cannot keep this step running forever
const MAX_PAGES_TO_TARGET = 500;

const examine_page = async ( target_id ) => {
  const result = await scope.examinePageID( scope, target_id );
  const id_matches = ( result.id_matches !== undefined )
    ? result.id_matches
    : ( result.id === target_id || result.id === scope.to_docassemble_sanitized_id( target_id ) );
  return { id: result.id, has_error: result.has_error, id_matches };
};

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, data_table ) => {
  const var_data = await scope.normalizeTable( scope, { var_data: data_table.hashes() });

  let { id, has_error, id_matches } = await examine_page( target_id );
  let pages_visited = 0;

  while ( !id_matches && !has_error ) {
    if ( pages_visited >= MAX_PAGES_TO_TARGET ) {
      throw new Error( `Could not reach the page "${ target_id }" after ${ MAX_PAGES_TO_TARGET } pages. Stopped on the page "${ id }".` );
    }
    await scope.setFields( scope, { var_data, ensure_navigation: true });
    ({ id, has_error, id_matches } = await examine_page( target_id ));
    pages_visited += 1;
  }

  if ( has_error ) {
    await scope.throwPageError( scope, { id });
  }

  expect( id_matches, `Expected to get to the page "${ target_id }", but ended on "${ id }".` ).to.be.true;
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected_text ) => {
  const json = await scope.getPageJSON( scope );
  const variables = ( json && json.variables ) ? json.variables : {};

  expect( variables, `The page's JSON variables do not include "${ var_name }".` ).to.have.property( var_name );
  expect( variables[ var_name ] ).to.equal( expected_text );
});
