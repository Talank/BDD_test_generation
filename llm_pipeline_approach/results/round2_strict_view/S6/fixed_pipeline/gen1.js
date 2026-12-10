const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

const MAX_PAGES_TO_TARGET = 100;

// Returns true if the current page has the given question id.
// examinePageID's return value is not documented, so handle both styles:
// throwing on mismatch, or returning an object with `id_matches`.
const is_on_page = async function ( question_id ) {
  try {
    const result = await scope.examinePageID( scope, question_id );
    if ( result && typeof result === 'object' && 'id_matches' in result ) {
      return Boolean( result.id_matches );
    }
    return true;
  } catch ( error ) {
    return false;
  }
};

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
  await scope.afterStep( scope, { navigated: true } );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, raw_var_data ) => {
  const var_data = await scope.normalizeTable( scope, { raw_var_data } );

  let pages_tried = 0;
  while ( !( await is_on_page( target_id ) ) ) {
    if ( pages_tried >= MAX_PAGES_TO_TARGET ) {
      throw new Error( `ALKiln: Could not reach the page "${ target_id }" after ${ MAX_PAGES_TO_TARGET } pages.` );
    }
    await scope.setFields( scope, { var_data, ensure_navigation: true } );
    pages_tried += 1;
  }
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected_text ) => {
  const json = await scope.page.evaluate( async () => {
    // eslint-disable-next-line no-undef
    return await get_interview_variables();
  });
  const variables = ( json && json.variables ) ? json.variables : json;
  expect( variables, `The page's JSON variables could not be found.` ).to.exist;
  expect( variables[ var_name ] ).to.equal( expected_text );
});
