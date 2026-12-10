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
When(/I? ?gets? to ?.*?(".*").*?with.*?(?:this data:)?/i, {timeout: -1}, async (target_ids, raw_var_data) => {
  /* NO CUCUMBER TIMEOUT. Must handle timeout ourselves:
  * https://github.com/cucumber/cucumber-js/blob/master/docs/support_files/timeouts.md#disable-timeouts
  * Iterate in here to keep timeout reasonable */

  // Note: Why do we not just stop when we've used all the vars in the table or
  // reach the last var? Vars are not required to be given in sequence and pages that
  // have non-button fields often don't have a var assigned to the 'continue' button.
  // It is optional for the table to use all the vars and some vars may be used
  // multiple times.
  // Alternative: require vars even for 'continue' pages. Then in loop require at least one var
  // to be found on a page before hitting 'continue'. That requires detecting navigation because
  // pages with fields will not have a var for the continue button, so there will
  // still have to be some automatic continuing.
  // It also seems harsh, but more reliable.
  // Ask developers what they'd like.

  let ids_as_list = Array.from(
    target_ids.matchAll( INCLUDING_QUOTES_REGEX ),
    ( match ) => { return match[ 1 ]; }
  );
  let sanitized_ids = ids_as_list.map(( risky_id ) => {
    return scope.to_docassemble_sanitized_id( risky_id );
  });

  let supported_table = await scope.normalizeTable( scope, { raw_var_data });

  let id = await scope.get_page_id( scope );
  let id_matches = id && sanitized_ids.includes( id );
  // Until we reach the target page, hit an error, or time out (take too long)
  while ( !id_matches ) {
    let custom_timeout = new Promise(function( resolve, reject ) {

      // Set up the timeout that avoids infinite loops
      let on_page_timeout = async function() {

        let non_reload_report_msg = `The target id or ids were ${ target_ids }, but it took `
        + `too long to try to reach a valid id (over ${ scope.timeout/1000/60 } min). The `
        + `test got stuck on "${ id }".`
        let error = non_reload_report_msg;
        await scope.handle_page_timeout_error( scope, { non_reload_report_data: {
          code: `ALK0060`,
          message: non_reload_report_msg,
        }, error });
      };  // Ends on_page_timeout()
      let page_timeout_id = setTimeout(on_page_timeout, scope.timeout);

      // self-invoke an anonymous async function so we don't have to
      // abstract the details of resolving and rejecting.
      // If we need to call recursively, signature function might look like:
      // func( scope, { resolve, reject, supported_table, page_timeout_id })
      // Maybe list of timeout and/or interval ids in state that can all be cleared at once?
      (async function() {
        try {
          let id = await scope.get_page_id( scope );

          // THIS FUNCTION ACTUALLY MATTERS
          // Add special rows. Basically, do weirder things.
          // TODO: Remove from_story_table - no longer needed if only called from in here
          let ensured_var_data = await scope.ensureSpecialRows( scope, {
            var_data: supported_table,
            from_story_table: true,
          });

          log.debug({ code: `ALK0061`, context: `table`, },
            `Rows, including special rows:`, ensured_var_data
          );

          // THIS FUNCTION ACTUALLY MATTERS
          // Some errors happen in there to be closer to the relevant code. We'd have to try/catch anyway.
          let error = await scope.setFields(scope, { var_data: ensured_var_data, id, ensure_navigation: true });

          // Discuss: use Log class to throw this error?
          if ( error.was_found ) { await scope.throwPageError( scope, { id: id }); }
          resolve();
        } catch ( err ) {
          let err_msg = `ALKiln ran into an error when it tried to answer fields on the page with the question id "${ id }". The text above might have more information.`
          reports.addToReport( scope, { type: `error`, code: `ALK0062`, value: err_msg });
          // Throw error instead?
          reject( err );
        } finally {
          clearTimeout( page_timeout_id );  // prevent temporary hang at end of tests
        }
      })();
    });  // ends custom_timeout for setFields

    await custom_timeout;

    // Prep for next loop
    id = await scope.get_page_id( scope );
    id_matches = id && sanitized_ids.includes( id );

  }  // ends while !id_matches
  // Can anything unsatisfactory get through here?

  // Add report strings from supported table, not an altered one
  for ( let row of supported_table ) {
    row.report_str = `${ reports.convertToOriginalStoryTableRow(scope, { row_data: row }) }`;
  }
  // Sort into alphabetical order, as is recommended for writing story tables
  let sorted_rows = supported_table.sort( function ( row1, row2 ) {
    if( row1.report_str < row2.report_str ) { return -1; }
    if( row1.report_str > row2.report_str ) { return 1; }
    return 0;
  });

  // Add full used table to report so it can be copied if needed.
  // TODO: Should we/How do we get this in the final scenario report instead of here?
  reports.addToReport( scope, { type: `note info`, code: `ALK0063`, value: `\n${ ' '.repeat(2) }Rows that got set:` });
  reports.addToReport( scope, { type: `step info`, code: `ALK0064`, value: `${ ' '.repeat(4) }And I get to any of the question ids ${ target_ids } with this data:` });
  reports.addToReport(scope, { type: `row info`, code: `ALK0065`, value: `${ ' '.repeat(6) }| var | value | trigger |`, });
  let at_least_one_row_was_NOT_used = false;
  for ( let row of sorted_rows ) {
    if ( row.times_used > 0 ) {
      reports.addToReport(scope, { type: `row info`, code: `ALK0066`, value: row.report_str, });
    } else {
      at_least_one_row_was_NOT_used = true;
    }
  }

  // Add unused rows if needed
  if ( at_least_one_row_was_NOT_used ) {
    reports.addToReport( scope, { type: `note info`, code: `ALK0067`, value: `${ ' '.repeat(2) }Unused rows:` });
    for ( let row of sorted_rows ) {
      if ( row.times_used === 0 ) {
        reports.addToReport(scope, { type: `row info`, code: `ALK0068`, value: row.report_str, });
      }
    }
  } else {
    reports.addToReport(scope, { type: `note info`, code: `ALK0069`, value: `${ ' '.repeat(2) }All rows were used` });
  }

  reports.addToReport(scope, { type: `plain`, value: `` });
});

// lib/steps.js
Then(/(?:the )?text(?: in)?(?: for)?(?: the)?(?: JSON)?(?: var)?(?:iable)?(?: )?"([^"]+)" should be/i, async (var_name, expected_value) => {
  /** Check that the text string of the page's JSON var value matches
   *    the given text string. Does not currently accept nested values
   *    like "foo.bar". The word "text" is required.
   *
   * The format for this step is something like this:
   * ```
   * Then the text in the JSON variable "var_name" should be
   * """
   * A single or
   * multiline string
   * """
   * ```
   * 
   * Note: ALKiln removes `\r` from both the expected and actual values.
   *
   * Sentence combinations that will work:
   * the text in the JSON variable "variable_with_text_value" should be
   * the text in the JSON var "variable_with_text_value" should be
   * the text for "variable_with_text_value" should be
   * text "variable_with_text_value" should be
   * */

  // Get JSON variable value
  let { json_path, json } = await scope.savePageJSONData( scope );

  // docassemble (at least sometimes) makes new lines with `\r\n`
  let actual_value = json.variables[ var_name ];
  actual_value = actual_value.replace(/\r/, ``);
  // Normalize `expected_value` as well for backwards compatibility in case any
  //     authors are already compensating for docassemble
  expected_value = expected_value.replace(/\r/, ``);

  // Add warning to report if value is not as expected
  if ( actual_value !== expected_value ) {
    reports.addToReport( scope, {
      type: `error`,
      code: `ALK0083`,
      value: `The variable "${ var_name }" was different from the expected `
        + `value on the "${ scope.page_id }" screen.`
        + `The expected values was\n` + expected_value
        + `\nwhile the actual value was\n` + actual_value
    });
  }

  expect( actual_value ).to.equal( expected_value );

});
