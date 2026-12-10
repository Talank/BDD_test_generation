const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const scope = require('./scope');

Given('I start the interview at {string}', { timeout: -1 }, async ( file_name ) => {
  await scope.load( scope, file_name );
});

When('I get to {string} with this data:', { timeout: -1 }, async ( target_id, raw_var_data ) => {
  let var_data = await scope.normalizeTable( scope, { raw_var_data });

  let get_current_id = async function () {
    let result = await scope.examinePageID( scope, target_id );
    if ( result && typeof result === 'object' && result.id !== undefined ) { return result.id; }
    return await scope.page.evaluate(() => {
      let elem = document.querySelector('#daquestion');
      return elem ? elem.getAttribute('data-question-id') : null;
    });
  };

  let current_id = await get_current_id();
  let max_pages = 200;
  let pages = 0;
  while ( current_id !== target_id ) {
    if ( pages >= max_pages ) {
      throw new Error(`Did not reach the page "${ target_id }" after ${ max_pages } pages. Last page id was "${ current_id }".`);
    }
    await scope.setFields( scope, { var_data, ensure_navigation: true });
    let previous_id = current_id;
    current_id = await get_current_id();
    pages++;
    if ( current_id === previous_id && current_id !== target_id ) {
      throw new Error(`Got stuck on the page "${ current_id }" while trying to get to "${ target_id }".`);
    }
  }
  expect( current_id ).to.equal( target_id );
});

Then('the text in the JSON variable {string} should be', { timeout: -1 }, async ( var_name, expected ) => {
  let json = await scope.page.evaluate(() => {
    return new Promise(( resolve ) => {
      get_interview_variables(( data ) => { resolve( data ); });
    });
  });
  let variables = ( json && json.variables ) ? json.variables : json;
  let actual = variables[ var_name ];
  expect( actual, `JSON variable "${ var_name }" was not found` ).to.not.be.undefined;
  let normalized_actual = String( actual ).replace(/\r\n/g, '\n');
  let normalized_expected = String( expected ).replace(/\r\n/g, '\n');
  expect( normalized_actual ).to.equal( normalized_expected );
});
