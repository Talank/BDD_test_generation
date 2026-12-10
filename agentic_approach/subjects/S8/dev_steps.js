// lib/steps.js
Given(/the final Scenario status should be "([^"]+)"/i, async ( expected_status ) => {
  /** WARNING: If a Step will fail, this Step must come first.
  * 
  * TODO: Status "A" ambiguous (internal)
  *
  * Prepare to test that the Scenario completes with the correct status. */
  scope.expected_status = expected_status.toUpperCase();
});

// lib/steps.js
Given(/the Scenario report should include/i, async ( report_text ) => {
  /* WARNING: If a Step will fail, this Step must come first.
  * 
  * Prepare to test that the report for a Scenario includes the given text.
  * The actual test has to be done at the end of the Scenario as some text
  * may be added to the report there. */
  if ( !scope.expected_in_report ) {
    scope.expected_in_report = [];
  }
  scope.expected_in_report.push( report_text );

});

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

// lib/steps.js
When(/I set the var(?:iable)? "([^"]+)" to "([^"]+)"/, { timeout: -1 }, async ( var_name, answer ) => {
  /* Set a non-story table variable (with or without a choice associated with it) to a value. Set:
  *  - Buttons associated with variables
  *  - Dropdowns
  *  - Checkboxes (multiple choice checkboxes must be set to "true" or "false")
  *  - Radio buttons
  *  - Text inputs
  *  - Textareas
  *
  * Variations:
  * 1. I set the var "benefits['SSI']" to "false"
  * 1. I set the variable "rent_interval" to "weekly"
  */
  // `page` timeout will deal with custom timeout
  await scope.steps.set_regular_var( scope, var_name, answer )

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
Then(/^I sign$/, { timeout: -1 }, async () => {
  return wrapPromiseWithTimeout(
    scope.steps.sign( scope ),
    scope.timeout
  );
});

// lib/steps.js
When(/I download "([^"]+)"$/, { timeout: -1 }, async ( filename ) => {
  /* Taps the link that leads to the given filename to trigger downloading.
  *    and waits till the file has been downloaded before allowing the tests to continue.
  *    WARNING: Cannot download the same file twice in a single scenario.
  *    WARNING: Must not contain any characters that are totally unique to that
  *    page load. Just stick to the name of the file.
  */
  // TODO:
  // This should be using `scope.tapElementAndStayOnPage()`? When someone clicks on a link to
  // download a document, it sends a request to the server, which could be reloading
  return wrapPromiseWithTimeout(
    scope.steps.download( scope, filename ),
    scope.timeout
  );
});

// lib/steps.js
Then(/I expect the baseline PDF "([^"]+)" and the new PDF "([^"]+)" to be the same/i, async (existing_pdf_path, new_pdf_path) => {
  /** Compare the text or fields of a baseline PDF and the newly downloaded PDF.
  * 
  * Variations:
  * Then I expect the baseline PDF "simple-doc-Baseline.pdf" and the new PDF "simple-doc.pdf" to be the same
  */

  return await wrapPromiseWithTimeout(
    scope.steps.compare_pdfs(scope, {existing_pdf_path, new_pdf_path}),
    scope.timeout
  );
});
