const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

// Shared state lives on the `scope` module object, the same way lib/steps.js does it.

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, raw_var_data ) => {
  let var_data = await scope.normalizeTable( scope, { raw_var_data });

  let id = await scope.get_page_id( scope );
  while ( id !== target_id ) {
    let error = await scope.checkForError( scope );
    if ( error && error.was_found ) {
      await scope.throwPageError( scope, { id });
    }

    await scope.setFields( scope, { var_data, ensure_navigation: true });

    error = await scope.checkForError( scope );
    if ( error && error.was_found ) {
      await scope.throwPageError( scope, { id });
    }

    id = await scope.get_page_id( scope );
  }
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected_text ) => {
  let page_json = await scope.getPageJSON( scope );
  let actual_text = page_json.variables[ var_name ];
  expect( actual_text ).to.equal( expected_text );
});
