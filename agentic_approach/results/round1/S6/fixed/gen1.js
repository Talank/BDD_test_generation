const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, data_table ) => {
  const var_data = await scope.normalizeTable( scope, { var_data: data_table.hashes() });
  const sanitized_target_id = scope.to_docassemble_sanitized_id( target_id );
  const is_at_target = async function () {
    const id = await scope.get_page_id( scope );
    return id === target_id || id === sanitized_target_id;
  };

  while ( !( await is_at_target() )) {
    await scope.setFields( scope, { var_data, ensure_navigation: true });
  }
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected_value ) => {
  const json = await scope.getPageJSON( scope );
  const variables = ( json && json.variables ) ? json.variables : json;
  expect( variables, `The page JSON has no variables` ).to.exist;
  expect( variables, `The page JSON has no variable "${ var_name }"` ).to.have.property( var_name );
  expect( String( variables[ var_name ] )).to.equal( expected_value );
});
