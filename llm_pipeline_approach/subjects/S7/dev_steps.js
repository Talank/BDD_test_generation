// lib/steps.js
Given(/I start the interview at "([^"]+)"/, {timeout: -1}, async (file_name) => {  // √

  // Load the right interview page
  await scope.load( scope, file_name );

  // The page timeout is set in here too in case someone set a custom timeout
  // just before a page was loaded for the Scenario. Move this to just after page creation?
  // The function itself won't really timeout here, so we don't need to wrap it in
  // a custom timeout
  await scope.page.setDefaultTimeout( scope.timeout );  // overrides outer default timeout

  // TODO: Move this to the `download` Step and only do it once per scenario
  // Allow developer to save download files
  let custom_download_behavior_timeout = new Promise(async ( resolve, reject ) => {
    let page_timeout = setTimeout(function() {reject( `🤕 ALK0057 ERROR: Took too long to set download behavior.` ); }, scope.timeout);
    // self-invoke an anonymous async function so we don't have to
    // abstract the details of resolving and rejecting.
    (async function() {
      // I've seen stuff take an extra moment or two. Shame to have it everywhere
      try {
        // Interview files should get downloaded to downloads folder
        await scope.page._client().send('Page.setDownloadBehavior', {
          behavior: 'allow',
          downloadPath: path.resolve( scope.paths.scenario ),  // Save in root of this scenario
        });
        resolve();
      } catch ( err ) { reject( err ); }
      // prevent temporary hang at end of tests
      finally { clearTimeout( page_timeout ); }
    })();
  });  // ends custom_download_behavior_timeout
  await custom_download_behavior_timeout;

  // ---- EVENT LISTENERS ----

  // TODO: Wait for download to complete doesn't work. See notes in
  // scope.js scope.detectDownloadComplete()

  // ~Wait for possible download. From https://stackoverflow.com/a/51423688~
  scope.page.on('response', async response => {
    // Note: We can expect that only one file will be getting downloaded
    // at any one time since each step completes synchronously
    // If response has a file in it that matches the file we are downloading
    // Sadly, 'content-disposition' isn't working. We're not sure what will.
    if ( response.headers()['content-disposition'] && (response.headers()['content-disposition']).includes(`attachment;filename=${scope.toDownload}`) ) {
      // We're choosing to avoid removing the event listener in case removal
      // would prevent downloading other files. The listener should get
      // destroyed when the page closes anyway.

      // Watch event on download folder or file
      await fs.watchFile( scope.paths.scenario, function (curr, prev) {
        // If current size eq to size from response then close
        if (parseInt(curr.size) === parseInt(response.headers()['content-length'])) {
          // Lets the related function in `scope` know that the download
          // is done so that the next step can start.
          scope.downloadComplete = true;
          this.close();
          return true;
        }
      });  // ends fs.watchFile

      return false;
    }  // ends if this is the file the developer expected
  });  // ends page.on 'response'

  // TODO: Wrap everything in this step in this timeout? Or is this Step's timeout different?
  // Wait for navigation
  let custom_afterStep_timeout = new Promise(async ( resolve, reject ) => {
    let page_timeout = setTimeout(function() { reject(`\`afterStep()\` took too long.`); }, scope.timeout);
    // self-invoke an anonymous async function so we don't have to
    // abstract the details of resolving and rejecting.
    (async function() {
      // I've seen stuff take an extra moment or two. Shame to have it everywhere
      try { await scope.afterStep(scope, {waitForTimeout: 200}); resolve(); }
      catch ( err ) { reject( err ); }
      // prevent temporary hang at end of tests
      finally { clearTimeout( page_timeout ); }
    })();
  });  // ends custom_afterStep_timeout
  await custom_afterStep_timeout;
});

// lib/steps.js
Then(/^I sign$/, { timeout: -1 }, async () => {
  return wrapPromiseWithTimeout(
    scope.steps.sign( scope ),
    scope.timeout
  );
});

// lib/steps.js
Then(/I take a (?:screenshot|pic) ?(?:named "([^"]+)")?/, { timeout: -1 }, async ( name ) => {
  /* Download and save a screenshot. `name` does not have to be
  * unique as the filename will be made unique. */
  return wrapPromiseWithTimeout(
    scope.steps.screenshot( scope, name ),
    scope.timeout
  );
});

// lib/steps.js
When(/I tap to continue/i, { timeout: -1 }, async () => {
  // Any selectors for this seem somewhat precarious
  // No data will cause an automatic continue when `ensure_navigation` is true

  // `page` timeout will deal with custom timeout
  // check if the server is reloading
  await scope.setFields( scope, { var_data: [], ensure_navigation: true });
});

// lib/steps.js
Then('I sign with the name {string}', { timeout: -1 }, async ( name ) => {
  /* Signs with the string argument */
  return wrapPromiseWithTimeout(
    scope.steps.sign( scope, name ),
    scope.timeout
  );
});

// lib/steps.js
Then(/the (?:question|page|screen) id should be "([^"]+)"/i, { timeout: -1 }, async ( question_id ) => {
  /* Looks for a sanitized version of the question id as it's written
  *     in the .yml. docassemble's way */
  let { question_has_id, id, id_matches } = await scope.examinePageID( scope, question_id );

  // No question id exists
  let no_id_msg = `Did not find any question id.`;
  if ( !question_has_id ) {
    reports.addToReport( scope, { type: `error`, code: `ALK0070`, value: no_id_msg });
  }
  expect( question_has_id , no_id_msg ).to.be.true;

  // Wrong question id
  let no_match_msg = `The question id was supposed to be "${ question_id }"`
    + `, but it is actually "${ id }".`;
  if ( !id_matches ) {
    reports.addToReport( scope, { type: `error`, code: `ALK0071`, value: no_match_msg });
  }
  expect( id_matches, no_match_msg ).to.be.true;

  await scope.afterStep(scope);
});
