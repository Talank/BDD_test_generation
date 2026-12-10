const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, raw_var_data ) => {
  let supported_table = await scope.normalizeTable( scope, { raw_var_data });

  let { id, has_error, id_matches } = await scope.examinePageID( scope, target_id );
  let previous_id = null;
  while ( !id_matches && !has_error ) {
    if ( previous_id !== null && previous_id === id ) {
      throw new Error( `Got stuck on the page with the id "${ id }" while trying to get to "${ target_id }".` );
    }
    previous_id = id;
    await scope.setFields( scope, { var_data: supported_table, ensure_navigation: true });
    ({ id, has_error, id_matches } = await scope.examinePageID( scope, target_id ));
  }

  if ( has_error ) {
    await scope.checkForError( scope );
    throw new Error( `Hit an error page before getting to "${ target_id }".` );
  }
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected_value ) => {
  let json = await scope.page.evaluate( async () => {
    return await new Promise(( resolve ) => {
      // docassemble's front-end function for getting the interview variables
      get_interview_variables( function ( data ) { resolve( data ); });
    });
  });

  let variables = ( json && json.variables ) ? json.variables : json;
  expect( variables, `Could not get the JSON variables of the page.` ).to.exist;
  expect( variables, `The JSON variables do not include "${ var_name }".` ).to.have.property( var_name );

  let actual_value = variables[ var_name ];
  expect( String( actual_value ) ).to.equal( expected_value );
});
