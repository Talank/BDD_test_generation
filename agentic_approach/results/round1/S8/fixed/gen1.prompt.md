# ROLE
You write the cucumber-js step definitions for a Gherkin scenario in an existing project.
The scenario says what to test; your code wires each step to the project's existing code.

# RULES
1. Define every step of the scenario, Background included, and nothing else: one step definition per distinct step text.
2. Each step definition does what its step text says, no more and no less.
3. Call only code listed in PROJECT CODE, the Cucumber API, Node.js built-ins and the libraries the
   project already imports. Never invent a function, field, selector or URL.
4. Keep each step's text exactly as written. Values that vary become parameters: quoted text → {string},
   a number → {int} or {float}. In a Scenario Outline, match the values that Examples put in, not `<name>`.
5. Share values between steps the way the project does (through `this`, or through injected binding classes).
   Use `async function`, not arrow functions, when a step uses `this`.
6. Return one complete file in a single ```javascript block. It is saved as `lib/generated.steps.js`:
   write its imports relative to that path, in the style of STEP FILES.

# PROJECT CODE (declarations only)
```js
// ---- lib/scope.js ----
const { expect } = require('chai');
const cheerio = require('cheerio');
const path = require('path');
const fs = require('fs');
const fg = require('fast-glob');
const { AxePuppeteer } = require('@axe-core/puppeteer');
const safe_filename = require("sanitize-filename");
const faker = require('@faker-js/faker/locale/en').faker;
const pdf_reader = require('./utils/pdf_reader');
const session_vars = require('./utils/session_vars');
const get_base_interview_url = require(`./docassemble/get_base_interview_url`);
const time = require('./utils/time');
const { waitForTimeout } = require('./utils/time');
const files = require('./utils/files' );
const da_api = require('./docassemble/docassemble_api_interface');
const wrapPromiseWithTimeout = require('./cucumber_8_shim');
const reports = require(`./utils/reports`);
let ordinal_to_integer = {
  only: 0, first: 0, second: 1, third: 2, fourth: 3, fifth: 4,
  sixth: 5, seventh: 6, eighth: 7, ninth: 8, tenth: 9,
  '1st': 0, '2nd': 1, '3rd': 2, '4th': 3, '5th': 4,
  '6th': 5, '7th': 6, '8th': 7, '9th': 8,'10th': 9,
};
let escape_regex = function( to_escape ) { ... };
let get_original_row = function (row) { ... }
let printable_var_value = function(row) { ... };
let is_secret_var = function(row) { ... };
let fromBase64 = function(base64_str) { ... }
let toBase64 = function ( utf8_str, exclude_padding=true) { ... }
let proxies_regex = /(\bx\.)|(\bx\[)|(\[[ijklmn]\])/g;
let da_base64_regex = /^[A-Za-z0-9+/]+$/;
let log = null;
module.exports = {
  trigger_not_needed_flag: `ALKiln: no trigger variable needed`,
  set_log: function ({ log_obj }) { ... },
  getSafeScenarioBaseFilename: async function( scope, { scenario }) { ... },
  getSafeScenarioFilename: async function( scope, options={ prefix: '' }) { ... },
  getA11yPath: async function( scope ) { ... },
  getJSONFilename: async function( scope ) { ... },
  savePageJSONData: async function( scope ) { ... },
  waitForShowIf: async function waitForShowIf(scope) { ... },
  waitForTab: async function waitForTab(scope, { tab_id }) { ... },
  afterStep: async function afterStep(scope, options = {waitForShowIf: false, navigated: false, waitForTimeout: 0}) { ... },
  tapElementAndNavigate: async function(scope, { elem, waitForTimeout=null }) { ... },
  nav_race: function(scope, opts={}) { ... },
  tapElementAndStayOnPage: async function(scope, { elem, promise_returners=null }) { ... },
  guard_against_missing_tap_element: async function(scope, { elem }) { ... },
  server_statuses: [],
  server_check_interval_ms: 1 * 1000,
  stop_tracking_server_status: false,
  track_server_status: async function( scope ) { ... },
  did_server_reload: async function( scope ) { ... },
  handle_page_timeout_error: async function( scope, { non_reload_report_data, error } ) { ... },
  get_server_reload_promise: async function( scope ) { ... },
  wait_for_server_response: async function( scope ) { ... },
  throw_server_was_reloading_error: async function( scope ) { ... },
  detectDownloadComplete: async function detectDownloadComplete(scope, endTime) { ... },
  continue_button_selector: `fieldset.da-field-buttons button[type="submit"].btn-primary`,
  continue_button_selector_backup: `.da-fieldset.da-field-buttons button[type="submit"].btn-primary`,
  signature_selector: `fieldset .dasigsave`,
  signature_selector_backup: `.da-fieldset .dasigsave`,
  continue: async function ( scope ) { ... },
  continue_exists: async function ( scope ) { ... },
  tapTab: async function ( scope, tab_id ) { ... },
  checkForA11y: async function (scope ) { ... },
  tapSelectorToNavigate: async function ( scope, selector, waitForTimeout ) { ... },
  tapSelectorAndStay: async function ( scope, { selector }) { ... },
  load: async function ( scope, file_name ) { ... },
  set_interview_session_data: function ( scope, { vars = null }) { ... },
  getLoadData: async function ( scope ) { ... },
  normalizeTable: async function ( scope, { var_data=null, raw_var_data=null }) { ... },
  getAllFields:  async function ( scope, { html }) { ... },
  getPageJSON: async function ( scope ) { ... },
  getFieldSelector: async function ( scope, { $, node }) { ... },
  getPossibleTableRowMatchers: async function ( scope, { var_names, values }) { ... },
  getFieldNamesDict: async function ( scope, { $ }) { ... },
  getPossibleDecodedNames: async function ( scope, {
    not_decoded,
    field_like_names={},
    is_none_of_the_above=false,
    proxies={}
  }) { ... },
  decodeFully: function ( scope, {
    expr_str,
    field_like_names = {},
    is_none_of_the_above=false,
    proxies={}
  }) { ... },
  with_and_without_proxies: function ( scope, { var_name, proxies={} }) { ... },
  getOptionValues: async function ( scope, { $select }) { ... },
  getMatchingRows: async function ( scope, { field, var_data }) { ... },
  matchNeutralizedQuotes: async function ( scope, { value1, value2 }) { ... },
  setVariable: async function ( scope, { field, var_data }) { ... },
  get_handle_from_field: async function ( scope, { field }) { ... },
  get_custom_datatype: async function( scope, { handle }) { ... },
  funnel_the_answer: async function( scope, { handle, field, answer }) { ... },
  setCustomDatatype: {
    al_date: async function ( scope, { handle, answer, is_past }) { ... },
    BirthDate: async function ( scope, { handle, answer }) { ... },
    ThreePartsDate: async function ( scope, { handle, answer }) { ... },
  },
  enter_answer: {
    button: async function ( scope, { handle, answer }) { ... },
    textarea: async function ( scope, { handle, answer }) { ... },
    select: async function ( scope, { handle, answer }) { ... },
    canvas: async function ( scope, { handle, answer }) { ... },
    input: async function ( scope, { handle, answer }) { ... },
    hidden: async function ( scope, { handle, answer }) { ... },
  },
  today_to_date: async function ( scope, { date }) { ... },
  findFiles: async function( scope, {to_find_names}) { ... },
  uploadFiles: async function ( scope, { handle, answer }) { ... },
  setCheckbox: async function ( scope, { label, answer }) { ... },
  setText: async function ( scope, { handle, answer }) { ... },
  draw_signature: async function ( scope, name ) { ... },
  get_page_id: async function ( scope ) { ... },
  to_docassemble_sanitized_id: function ( risky_id ) { ... },
  examinePageID: async function ( scope, question_id = '' ) { ... },
  setFields: async function ( scope, {
    var_data=[],
    ensure_navigation=true,
    ensure_all_vars_used=false
  }) { ... },
  increment_row_use: async function ( scope, { row }) { ... },
  ensureSpecialRows: async function ( scope, { var_data, from_story_table=true }) { ... },
  getThereIsAnotherValue: async function ( scope, { row, from_story_table=true }) { ... },
  is_on_server_still: async function ( scope ) { ... },
  has_interview_content: async function ( scope ) { ... },
  waitUntilContinued: async function ( scope, { url = '', id = '' }) { ... },
  checkForError: async function ( scope ) { ... },
  throwPageError: async function ( scope, { error_handlers = {}, id = '' }) { ... },
  take_a_screenshot: async ( scope,{ path }) => { ... },
  steps: {
    screenshot: async ( scope, name ) => { ... },
    add_json_vars_to_report: async ( scope ) => { ... },
    link_works: async ( scope, linkText ) => { ... },
    set_regular_var: async ( scope, var_name, answer ) => { ... },
    set_secret_var: async ( scope, var_name, answer_env_name ) => { ... },
    tap_term: async ( scope, phrase ) => { ... },
    sign: async ( scope, name ) => { ... },
    download: async ( scope, full_or_partial_file_href ) => { ... },
    get_response_filename: async function({ disposition, default_name=`found_no_file_name.pdf` }) { ... },
    compare_pdfs: async function (scope, {existing_pdf_path, new_pdf_path}) { ... },
    set_al_name: async ( scope, var_base, name_str ) => { ... },
    set_al_address: async ( scope, var_base, address_str ) => { ... },
    sign_in: async function ( scope, {
      email_secret_name, password_secret_name, api_key_secret_name
    }) { ... },
    race_sign_in_navigation: async function ( scope, { elem }) { ... },
    set_random_page_vars: async ( scope ) => { ... },
  },
  set_random_input_for: {
    a: async function (scope, { fields }) { ... },
    buttons: async function (scope, { fields }) { ... },
    textarea: async function (scope, { field }) { ... },
    select: async function (scope, { field }) { ... },
    canvas: async function (scope, { field }) { ... },
    input: async function (scope, { field }) { ... },
  },
  get_custom_datatype_hidden_field: async function (scope, { handle }) { ... },
  get_random_input_for: {
    checkbox: async function ( scope ) { ... },
    radio: async function ( scope ) { ... },
    text: async function ( scope ) { ... },
    number: async function ( scope ) { ... },
    date: async function ( scope ) { ... },
    currency: async function ( scope ) { ... },
    email: async function ( scope ) { ... },
    password: async function ( scope ) { ... },
    hidden: async function ( scope ) { ... },
    BirthDate: async function ( scope ) { ... },
    ThreePartsDate: async function ( scope ) { ... },
  },
  reportIncludesAllExpected: async function ( scope, { expected=[] }) { ... },
  reportDoesNotInclude: async function ( scope, { not_expected=[] }) { ... },
};

// ---- tests/unit_tests/constrained_random_answers/valid.fixtures.js ----
module.exports = fixts = {};
fixts.RANDOM_TABLE_PLACEHOLDER = `@@@ ALK_RANDOM_TABLE_BODY_PLACEHOLDER @@@`;
fixts.WARNING_PLACEHOLDER = `@@@ ALK_WARNING_PLACEHOLDER @@@`;
fixts.FLUB_PLACEHOLDER = `@@@ ALK_FLUB_PLACEHOLDER @@@`;
fixts.FLUB_OPTIONS_REGEX = /(hiccup|snafu|bumble|stumble|fumble|slip|goof|flub)/g;
fixts.simple = simple = {};
simple.arg =
`Feature: I generate constrained random tests
Scenario: simplest random answers
  Given ALKiln makes 1 constrained random answers test
  Given I start the interview at "test_kickout"
  And ALKiln can get to one of "kickout screen", "success screen" with:
    | var | possible_values |
    | user_choice | correct;; wrong |
    | row_2 | answer1;; answer2;; answer3 |`;
simple.expected =
`@alkiln @generated @randomized @constraints
Feature: I generate constrained random tests (generated by ALKiln)
@scenario1_of_1
Scenario: simplest random answers (1 of 1)
  Given I start the interview at "test_kickout"
  And I get to any of the question ids ["kickout screen", "success screen"] with this data:
    | var | value |
${ fixts.RANDOM_TABLE_PLACEHOLDER }`;
simple.exact_log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`, `ALK0246`, `ALK0246`, `ALK0246`, `ALK0255`, `ALK0257`, `ALK0259`, `ALK0246`,
  `ALK0261`, `ALK0262`, `ALK0264`,
];
simple.num_Scenarios = 1;
fixts.generat = {};
fixts.generat.arg =
`Feature: I generate constrained random tests
Scenario: I use minimal text (constrain and generat)
  Given ALKiln constrain generat 1
  Given I start the interview at "test_kickout"
  And ALKiln can/will get to/reach "end" with:
    | var | possible_values |
    | user_choice | correct;; wrong |`;
fixts.generat.expected =
`@alkiln @generated @randomized @constraints
Feature: I generate constrained random tests (generated by ALKiln)
@scenario1_of_1
Scenario: I use minimal text (constrain and generat) (1 of 1)
  Given I start the interview at "test_kickout"
  And I get to any of the question ids ["end"] with this data:
    | var | value |
${ fixts.RANDOM_TABLE_PLACEHOLDER }`;
fixts.generat.exact_log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`, `ALK0246`, `ALK0246`, `ALK0255`, `ALK0257`, `ALK0259`, `ALK0246`,
  `ALK0261`, `ALK0262`, `ALK0264`,
];
fixts.rand = {};
fixts.rand.arg =
`Feature: I generate constrained random tests
Scenario: I use minimal text (constrain and rand)
  Given 1 rand constrain ALKiln
  Given I start the interview at "test_kickout"
  And ALKiln can/will get to/reach "end" with:
    | var | possible_values |
    | user_choice | correct;; wrong |`;
fixts.rand.expected =
`@alkiln @generated @randomized @constraints
Feature: I generate constrained random tests (generated by ALKiln)
@scenario1_of_1
Scenario: I use minimal text (constrain and rand) (1 of 1)
  Given I start the interview at "test_kickout"
  And I get to any of the question ids ["end"] with this data:
    | var | value |
${ fixts.RANDOM_TABLE_PLACEHOLDER }`;
fixts.rand.exact_log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`, `ALK0246`, `ALK0246`, `ALK0255`, `ALK0257`, `ALK0259`, `ALK0246`,
  `ALK0261`, `ALK0262`, `ALK0264`,
];
fixts.make = {};
fixts.make.arg =
`Feature: I generate constrained random tests
Scenario: I use minimal text (constrain and make)
  Given 1 constrain make ALKiln
  Given I start the interview at "test_kickout"
  And ALKiln can/will get to/reach "end" with:
    | var | possible_values |
    | user_choice | correct;; wrong |`;
fixts.make.expected =
`@alkiln @generated @randomized @constraints
Feature: I generate constrained random tests (generated by ALKiln)
@scenario1_of_1
Scenario: I use minimal text (constrain and make) (1 of 1)
  Given I start the interview at "test_kickout"
  And I get to any of the question ids ["end"] with this data:
    | var | value |
${ fixts.RANDOM_TABLE_PLACEHOLDER }`;
fixts.make.exact_log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`, `ALK0246`, `ALK0246`, `ALK0255`, `ALK0257`, `ALK0259`, `ALK0246`,
  `ALK0261`, `ALK0262`, `ALK0264`,
];
fixts.made = {};
fixts.made.arg =
`Feature: I generate constrained random tests
Scenario: I use minimal text (constrain and made)
  Given 1 made ALKiln constrain
  Given I start the interview at "test_kickout"
  And ALKiln will get to "end" with:
    | var | possible_values |
    | user_choice | correct;; wrong |`;
fixts.made.expected =
`@alkiln @generated @randomized @constraints
Feature: I generate constrained random tests (generated by ALKiln)
@scenario1_of_1
Scenario: I use minimal text (constrain and made) (1 of 1)
  Given I start the interview at "test_kickout"
  And I get to any of the question ids ["end"] with this data:
    | var | value |
${ fixts.RANDOM_TABLE_PLACEHOLDER }`;
fixts.made.exact_log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`, `ALK0246`, `ALK0246`, `ALK0255`, `ALK0257`, `ALK0259`, `ALK0246`,
  `ALK0261`, `ALK0262`, `ALK0264`,
];
fixts.complex = complex = {};
complex.arg =
`Feature: I generate constrained random tests
Line 1 after Feature that includes Scenario: keyword. Keep. No comments allowed above this line.
# Comment 0 keep
Scenario: generate a complex Scenario
  # Comment 1 keep and repeat
  Given ALKiln makes 2 constrained answers tests
  Given I start the interview at "test_kickout"
# Comment 2 keep and repeat
  And ALKiln can get to any of "kickout screen", "success screen" with:
    # Comment 3 keep and repeat
    | var | possible_values |
 # Comment 4 keep and repeat and same with blank line below
    | user_choice | correct;; wrong |
# Comment 5 keep and repeat
  And I wait 0.1 second
    # Comment 6 keep and repeat
  And a docstring containing keywords
  """
  @not_really_a_tag
  Scenario: not really a Scenario
  # Not really a comment. Should test table, but would have to improve test infrastructure for that.
  """
  # Comment 7 keep and repeat. Would belong to different Scenario in future.
`;
complex.expected =
`@alkiln @generated @randomized @constraints
Feature: I generate constrained random tests (generated by ALKiln)
Line 1 after Feature that includes Scenario: keyword. Keep. No comments allowed above this line.
# Comment 0 keep
@scenario1_of_2
Scenario: generate a complex Scenario (1 of 2)
  # Comment 1 keep and repeat
  Given I start the interview at "test_kickout"
# Comment 2 keep and repeat
  And I get to any of the question ids ["kickout screen", "success screen"] with this data:
    # Comment 3 keep and repeat
    | var | value |
 # Comment 4 keep and repeat and same with blank line below
${ fixts.RANDOM_TABLE_PLACEHOLDER }
# Comment 5 keep and repeat
  And I wait 0.1 second
    # Comment 6 keep and repeat
  And a docstring containing keywords
  """
  @not_really_a_tag
  Scenario: not really a Scenario
  # Not really a comment. Should test table, but would have to improve test infrastructure for that.
  """
  # Comment 7 keep and repeat. Would belong to different Scenario in future.
@scenario2_of_2
Scenario: generate a complex Scenario (2 of 2)
  # Comment 1 keep and repeat
  Given I start the interview at "test_kickout"
# Comment 2 keep and repeat
  And I get to any of the question ids ["kickout screen", "success screen"] with this data:
    # Comment 3 keep and repeat
    | var | value |
 # Comment 4 keep and repeat and same with blank line below
${ fixts.RANDOM_TABLE_PLACEHOLDER }
# Comment 5 keep and repeat
  And I wait 0.1 second
    # Comment 6 keep and repeat
  And a docstring containing keywords
  """
  @not_really_a_tag
  Scenario: not really a Scenario
  # Not really a comment. Should test table, but would have to improve test infrastructure for that.
  """
  # Comment 7 keep and repeat. Would belong to different Scenario in future.
`;
complex.num_Scenarios = 2;
complex.included_log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`, `ALK0255`, `ALK0257`, `ALK0259`,
  `ALK0261`, `ALK0262`, `ALK0264`,
];
fixts.tags = tags = {};
tags.arg =
`@feature_tag1 @feature_tag2
Feature: I generate constrained random tests
@scenario_tag1 @scenario_tag2
Scenario: simplest random answers
  Given ALKiln makes 1 constrained answers test
  Given I start the interview at "test_kickout"
  And ALKiln will get to any of ["kickout screen", "success screen"] when I pick from these constraints:
    | var | possible_values |
    | user_choice | correct;; wrong |`;
tags.expected =
`@feature_tag1 @feature_tag2 @alkiln @generated @randomized @constraints
Feature: I generate constrained random tests (generated by ALKiln)
@scenario_tag1 @scenario_tag2 @scenario1_of_1
Scenario: simplest random answers (1 of 1)
  Given I start the interview at "test_kickout"
  And I get to any of the question ids ["kickout screen", "success screen"] with this data:
    | var | value |
${ fixts.RANDOM_TABLE_PLACEHOLDER }`;
tags.exact_log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0246`, `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`, `ALK0246`, `ALK0246`, `ALK0255`, `ALK0257`, `ALK0259`, `ALK0246`,
  `ALK0261`, `ALK0262`, `ALK0264`,
];
fixts.weird_spacing = {};
fixts.weird_spacing.tags = {};
fixts.weird_spacing.tags.arg =
`  @feature_tag    @spacing
Feature: I generate constrained random tests
    @scenario_tag    @spacing
Scenario: a scenario
  Given ALKiln makes 1 constrained answers test
  Given I start the interview at "test_kickout"
  And ALKiln will get to any of ["kickout screen", "success screen"] when I pick from these constraints:
    | var | possible_values |
    | user_choice | correct;; wrong |
`;
fixts.weird_spacing.tags.expected =
`  @feature_tag    @spacing        @alkiln @generated @randomized @constraints
Feature: I generate constrained random tests (generated by ALKiln)
    @scenario_tag    @spacing     @scenario1_of_1
Scenario: a scenario (1 of 1)
  Given I start the interview at "test_kickout"
  And I get to any of the question ids ["kickout screen", "success screen"] with this data:
    | var | value |
${ fixts.RANDOM_TABLE_PLACEHOLDER }
`;
fixts.weird_spacing.tags.exact_log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0246`, `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`, `ALK0246`, `ALK0246`, `ALK0255`, `ALK0257`, `ALK0259`, `ALK0246`,
  `ALK0261`, `ALK0262`, `ALK0264`,
];
fixts.weird_spacing.tags_line_2 = {};
fixts.weird_spacing.tags_line_2.arg =
`
@line_2_tag
Feature: I generate constrained random tests
Scenario: a scenario
  Given ALKiln makes 1 constrained answers test
  Given I start the interview at "test_kickout"
  And ALKiln will get to any of ["kickout screen", "success screen"] when I pick from these constraints:
    | var | possible_values |
    | user_choice | correct;; wrong |
`;
fixts.weird_spacing.tags_line_2.expected =
`
@line_2_tag @alkiln @generated @randomized @constraints
Feature: I generate constrained random tests (generated by ALKiln)
@scenario1_of_1
Scenario: a scenario (1 of 1)
  Given I start the interview at "test_kickout"
  And I get to any of the question ids ["kickout screen", "success screen"] with this data:
    | var | value |
${ fixts.RANDOM_TABLE_PLACEHOLDER }
`;
fixts.weird_spacing.tags_line_2.exact_log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`, `ALK0246`, `ALK0246`, `ALK0255`, `ALK0257`, `ALK0259`, `ALK0246`,
  `ALK0261`, `ALK0262`, `ALK0264`,
];
fixts.weird_spacing.indents = {};
fixts.weird_spacing.indents.arg =
`    Feature: I generate constrained random tests
 Scenario: a scenario
# Comment line
    Given ALKiln makes 1 constrained answers tests
   Given I start the interview at "interview_2"
  And ALKiln will get to "end" with:
| var | possible_values |
  | question_1 | opt1;; opt2;; opt3 |
  | question_2 | optA;; optB;; optC |
`;
fixts.weird_spacing.indents.expected =
`@alkiln @generated @randomized @constraints
    Feature: I generate constrained random tests (generated by ALKiln)
@scenario1_of_1
 Sce

// ---- tests/unit_tests/html.fixtures.js ----
let html = {};
html.standard = `
<div id="daquestion" aria-labelledby="dapagetitle" role="main" class="tab-pane fade show active offset-xl-3 offset-lg-3 col-xl-6 col-lg-6 offset-md-2 col-md-8">
    <div data-variable="ZGlyZWN0X3N0YW5kYXJkX2ZpZWxkcw" id="trigger" aria-hidden="true" style="display: none;"></div>
    <form aria-labelledby="daMainQuestion" action="/interview?i=docassemble.playground12ALTestingTestsNewDOM%3Aall_tests.yml" id="daform" class="form-horizontal" method="POST" novalidate="novalidate">
        <div class="da-page-header">
            <h1 class="h3" id="daMainQuestion">Direct standard fields</h1>
            <div class="daclear"></div>
        </div>
        <div class="da-subquestion">
            <p>Excludes proxy vars (x, i, j, etc.) or choices created with objects.</p>
        </div>
        <div class="da-form-group row dayesnospacing da-field-container da-field-container-datatype-boolean da-field-container-inputtype-yesno da-field-container-emptylabel"><span class="visually-hidden">Check if applicable</span>
            <div class="offset-md-4 col-md-8 dafieldpart">
                <fieldset class="da-field-checkbox">
                    <legend class="visually-hidden">Choices:</legend>
                    <input aria-label="checkboxes (yesno)" alt="checkboxes (yesno)" class="da-to-labelauty checkbox-icon dauncheckable labelauty da-active-invisible dafullwidth" type="checkbox" value="True" name="Y2hlY2tib3hlc195ZXNubw"
                    id="Y2hlY2tib3hlc195ZXNubw" aria-hidden="true" style="display: none;">
                    <label class="form-label btn-light" for="Y2hlY2tib3hlc195ZXNubw" tabindex="0" role="checkbox" aria-checked="false" aria-label="checkboxes (yesno)"><span class="labelauty-unchecked-image text-muted"><svg class="svg-inline--fa fa-square fa-w-14 fa-fw" aria-hidden="true" focusable="false" data-prefix="far" data-icon="square" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm-6 400H54c-3.3 0-6-2.7-6-6V86c0-3.3 2.7-6 6-6h340c3.3 0 6 2.7 6 6v340c0 3.3-2.7 6-6 6z"></path></svg><!-- <i class="far fa-square fa-fw"></i> Font Awesome fontawesome.com --></span>
                        <span
                        class="labelauty-unchecked">checkboxes (yesno)</span><span class="labelauty-checked-image"><svg class="svg-inline--fa fa-check fa-w-16 fa-fw" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="check" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"></path></svg><!-- <i class="fas fa-check fa-fw"></i> Font Awesome fontawesome.com --></span>
                            <span
                            class="labelauty-checked">checkboxes (yesno)</span>
                    </label>
                </fieldset>
            </div>
        </div>
        <div class="da-form-group row darequired da-field-container da-field-container-datatype-checkboxes da-field-container-inputtype-checkboxes">
            <label class="col-md-4 col-form-label da-form-label datext-right">checkboxes (other)</label>
            <div class="col-md-8 dafieldpart">
                <fieldset class="da-field-checkboxes" role="group">
                    <legend class="visually-hidden">Checkboxes:</legend>
                    <input aria-label="checkboxes opt 1" alt="checkboxes opt 1" class="dafield1 danon-nota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth" id="Y2hlY2tib3hlc19vdGhlcg_0" name="Y2hlY2tib3hlc19vdGhlcltCJ1kyaGxZMnRpYjNoZmIzUm9aWEpmYjNCMFh6RSdd"
                    type="checkbox" value="True" aria-hidden="true" style="display: none;">
                    <label class="form-label btn-light" for="Y2hlY2tib3hlc19vdGhlcg_0" tabindex="0" role="checkbox" aria-checked="false" aria-label="checkboxes opt 1"><span class="labelauty-unchecked-image text-muted"><svg class="svg-inline--fa fa-square fa-w-14 fa-fw" aria-hidden="true" focusable="false" data-prefix="far" data-icon="square" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm-6 400H54c-3.3 0-6-2.7-6-6V86c0-3.3 2.7-6 6-6h340c3.3 0 6 2.7 6 6v340c0 3.3-2.7 6-6 6z"></path></svg><!-- <i class="far fa-square fa-fw"></i> Font Awesome fontawesome.com --></span>
                        <span
                        class="labelauty-unchecked">checkboxes opt 1</span><span class="labelauty-checked-image"><svg class="svg-inline--fa fa-check fa-w-16 fa-fw" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="check" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"></path></svg><!-- <i class="fas fa-check fa-fw"></i> Font Awesome fontawesome.com --></span>
                            <span
                            class="labelauty-checked">checkboxes opt 1</span>
                    </label>
                    <input aria-label="checkboxes opt 2" alt="checkboxes opt 2" class="dafield1 danon-nota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth" id="Y2hlY2tib3hlc19vdGhlcg_1" name="Y2hlY2tib3hlc19vdGhlcltCJ1kyaGxZMnRpYjNoZmIzUm9aWEpmYjNCMFh6SSdd"
                    type="checkbox" value="True" aria-hidden="true" style="display: none;">
                    <label class="form-label btn-light" for="Y2hlY2tib3hlc19vdGhlcg_1" tabindex="0" role="checkbox" aria-checked="false" aria-label="checkboxes opt 2"><span class="labelauty-unchecked-image text-muted"><svg class="svg-inline--fa fa-square fa-w-14 fa-fw" aria-hidden="true" focusable="false" data-prefix="far" data-icon="square" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm-6 400H54c-3.3 0-6-2.7-6-6V86c0-3.3 2.7-6 6-6h340c3.3 0 6 2.7 6 6v340c0 3.3-2.7 6-6 6z"></path></svg><!-- <i class="far fa-square fa-fw"></i> Font Awesome fontawesome.com --></span>
                        <span
                        class="labelauty-unchecked">checkboxes opt 2</span><span class="labelauty-checked-image"><svg class="svg-inline--fa fa-check fa-w-16 fa-fw" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="check" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"></path></svg><!-- <i class="fas fa-check fa-fw"></i> Font Awesome fontawesome.com --></span>
                            <span
                            class="labelauty-checked">checkboxes opt 2</span>
                    </label>
                    <input aria-label="checkboxes opt 3" alt="checkboxes opt 3" class="dafield1 danon-nota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth" id="Y2hlY2tib3hlc19vdGhlcg_2" name="Y2hlY2tib3hlc19vdGhlcltCJ1kyaGxZMnRpYjNoZmIzUm9aWEpmYjNCMFh6TSdd"
                    type="checkbox" value="True" aria-hidden="true" style="display: none;">
                    <label class="form-label btn-light" for="Y2hlY2tib3hlc19vdGhlcg_2" tabindex="0" role="checkbox" aria-checked="false" aria-label="checkboxes opt 3"><span class="labelauty-unchecked-image text-muted"><svg class="svg-inline--fa fa-square fa-w-14 fa-fw" aria-hidden="true" focusable="false" data-prefix="far" data-icon="square" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm-6 400H54c-3.3 0-6-2.7-6-6V86c0-3.3 2.7-6 6-6h340c3.3 0 6 2.7 6 6v340c0 3.3-2.7 6-6 6z"></path></svg><!-- <i class="far fa-square fa-fw"></i> Font Awesome fontawesome.com --></span>
                        <span
                        class="labelauty-unchecked">checkboxes opt 3</span><span class="labelauty-checked-image"><svg class="svg-inline--fa fa-check fa-w-16 fa-fw" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="check" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"></path></svg><!-- <i class="fas fa-check fa-fw"></i> Font Awesome fontawesome.com --></span>
                            <span
                            class="labelauty-checked">checkboxes opt 3</span>
                    </label>
                    <input aria-label="None of the above" alt="None of the above" class="dafield1 danota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth" type="checkbox" name="_ignore1" aria-hidden="true" id="labelauty-294201"
                    style="display: none;">
                    <label class="form-label btn-light" for="labelauty-294201" tabindex="0" role="checkbox" aria-checked="false" aria-label="None of the above"><span class="labelauty-unchecked-image text-muted"><svg class="svg-inline--fa fa-square fa-w-14 fa-fw" aria-hidden="true" focusable="false" data-prefix="far" data-icon="square" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm-6 400H54c-3.3 0-6-2.7-6-6V86c0-3.3 2.7-6 6-6h340c3.3 0 6 2.7 6 6v340c0 3.3-2.7 6-6 6z"></path></svg><!-- <i class="far fa-square fa-fw"></i> Font Awesome fontawesome.com --></span>
                        <span
                        class="labelauty-unchecked">None of the above</span><span class="labelauty-checked-image"><svg class="svg-inline--fa fa-check fa-w-16 fa-fw" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="check" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"></path></svg><!-- <i class="fas fa-check fa-fw"></i> Font Awesome fontawesome.com --></span>
                            <span
                            class="labelauty-checked">None of the above</span>
                    </label>
                </fieldset>
            </div>
        </div>
        <div class="da-form-group row darequired da-field-container da-field-container-datatype-boolean da-field-container-inputtype-yesnoradio">
            <label for="cmFkaW9feWVzbm8" class="col-md-4 col-form-label da-form-label date

// ---- tests/unit_tests/constrained_random_answers/invalid.fixtures.js ----
module.exports = fixts = {};
fixts.generator_missing_Feature = {};
fixts.generator_missing_Feature.arg = `Scenario: Invalid feature file`;
fixts.generator_missing_Feature.expected = null;
fixts.generator_missing_Feature.error_codes = [ `ALK0232` ];
fixts.generator_missing_Feature.log_codes = [ `ALK0232` ];
fixts.generator_missing_contents = {};
fixts.generator_missing_contents.arg = ``;
fixts.generator_missing_contents.expected = null;
fixts.generator_missing_contents.error_codes = [ `ALK0233` ];
fixts.generator_missing_contents.log_codes = [ `ALK0233` ];
fixts.generator_0_Scenarios = {};
fixts.generator_0_Scenarios.arg = `Feature: No scenarios`;
fixts.generator_0_Scenarios.expected = null;
fixts.generator_0_Scenarios.error_codes = [ `ALK0235` ];
fixts.generator_0_Scenarios.log_codes = [ `ALK0235` ];
fixts.missing_fore_Step_keywords = {};
fixts.missing_fore_Step_keywords.arg =
`Feature: I generate constrained random tests
Scenario: I fail with missing keywords for a fore Step
  Given ALKiln makes 2
  Given the final Scenario status should be "failed"
  Given I start the interview at "test_kickout"
  And ALKiln tests get to "end" with:
    | var | possible_values |
    | user_choice | correct;; wrong |
`;
fixts.missing_fore_Step_keywords.expected = null;
fixts.missing_fore_Step_keywords.error_codes = [ `ALK0242`, `ALK0263` ];
fixts.missing_fore_Step_keywords.log_codes = [
  `ALK0237`,
  `ALK0242`,
  `ALK0263`,
];
fixts.missing_constraints_Step_keywords = {};
fixts.missing_constraints_Step_keywords.arg =
`Feature: I generate constrained random tests
Scenario: I fail with missing keywords for a constraints Step
  Given ALKiln makes 2 constrained random answers tests
  Given the final Scenario status should be "failed"
  Given I start the interview at "test_kickout"
  And tests get to "end" with:
    | var | possible_values |
    | user_choice | correct;; wrong |
`;
fixts.missing_constraints_Step_keywords.expected = null;
fixts.missing_constraints_Step_keywords.error_codes = [ `ALK0256`, `ALK0263` ];
fixts.missing_constraints_Step_keywords.log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0245`, `ALK0248`, `ALK0249`,
  `ALK0256`,
  `ALK0263`,
];
fixts.missing_table = {};
fixts.missing_table.arg =
`Feature: I generate constrained random tests
Scenario: I fail with the first missing table
  Given ALKiln makes 2 constrained random answers tests
  Given the final Scenario status should be "failed"
  Given I start the interview at "test_kickout"
  And ALKiln tests get to "end" with:
  And ALKiln tests get to "end" with:
`;
fixts.missing_table.expected = null;
fixts.missing_table.error_codes = [ `ALK0251`, `ALK0263` ];
fixts.missing_table.log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`,
  `ALK0251`,
  `ALK0263`,
];
fixts.missing_ids = {};
fixts.missing_ids.arg =
`Feature: I generate constrained random tests
Scenario: I fail with missing quoted ids in constrained random answers
  Given ALKiln makes 2 constrained random answers tests
  Given the final Scenario status should be "failed"
  Given I start the interview at "test_kickout"
  And ALKiln will get to end with:
    | var | possible_values |
    | user_choice | correct;; wrong |
`;
fixts.missing_ids.expected = null;
fixts.missing_ids.error_codes = [ `ALK0250`, `ALK0263` ];
fixts.missing_ids.log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`,
  `ALK0250`,
  `ALK0263`,
];
fixts.only_row_is_header = {};
fixts.only_row_is_header.arg =
`Feature: I generate constrained random tests
Scenario: Non-table row after table header
  Given ALKiln makes 2 constrained random answers tests
  Given the final Scenario status should be "failed"
  Given I start the interview at "test_kickout"
  And ALKiln will get to "end" with:
    | var | possible_values |
    Then non-table line
    | user_choice | correct;; wrong |
`;
fixts.only_row_is_header.expected = null;
fixts.only_row_is_header.error_codes = [`ALK0252`, `ALK0263`];
fixts.only_row_is_header.log_codes = [
  `ALK0237`, `ALK0243`, `ALK0244`,
  `ALK0245`, `ALK0248`, `ALK0249`, `ALK0246`,
  `ALK0252`,
  `ALK0263`,
];
fixts.multiple_scenarios = {};
fixts.multiple_scenarios.arg =
`Feature: It is invalid to have multiple Scenarios in one generator file
Scenario: The first of 2 Scenarios
  Given ALKiln makes 1 constrained random answers tests
  Given I start the interview at "test_kickout"
  And ALKiln will get to "end" with:
    | var | possible_values |
    | user_choice | correct;; wrong |
Scenario: The second of 2 Scenarios
  Given ALKiln makes 1 constrained random answers tests
  Given I start the interview at "test_kickout"
  And ALKiln will get to "end" with:
    | var | possible_values |
    | user_choice | correct;; wrong |
`;
fixts.multiple_scenarios.expected = null;
fixts.multiple_scenarios.error_codes = [`ALK0236`];
fixts.multiple_scenarios.log_codes = [`ALK0236`];
```

# STEP FILES (the project's other step definitions, bodies removed)
```js
// ---- lib/steps.js ----
const {
  When,
  Then,
  And,
  Given,
  After,
  Before,
  BeforeStep,
  AfterStep,
  BeforeAll,
  AfterAll,
  setDefaultTimeout
} = require('@cucumber/cucumber');
const wrapPromiseWithTimeout = require('./cucumber_8_shim');
const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { v4: uuidv4 } = require('uuid');
const scope = require('./scope');
const Log = require(`./utils/Log`);
const session_vars = require('./utils/session_vars');
const files = require('./utils/files' );
const reports = require(`./utils/reports`);
const da_api = require('./docassemble/docassemble_api_interface');
require("dotenv").config();
session_vars.validateEnvironment();
let default_timeout = 30 * 1000
setDefaultTimeout( default_timeout );
let click_with = {
  mobile: 'tap',
  pc: 'click',
};
let log = null;
BeforeAll(async function() { ... });
Before(async (scenario) => { ... });
BeforeStep(async function ( step ) { ... });
Given(/I go to "([^"]+)"/i, {timeout: -1}, async ( url ) => { ... });
Given(
  /I (?:sign|log) ?(?:in)?(?:on)?(?:to the server)? with(?: the email)? "([^"]+)",?(?: and)?(?: the password)? "([^"]+)"(?: SECRETs)?(?:,?(?: and)?(?: the API key)? "([^"]+)")?/i,
  { timeout: -1 },
  async ( email, password, api_key ) => { ... });
When(/I am using an? (.*)/, async ( device ) => { ... });
Given(/the max(?:imum)? sec(?:ond)?s for each step (?:in this scenario )?is (\d+)/i, async ( seconds ) => { ... });
const INCLUDING_QUOTES_REGEX = /"([^"]*)"/g;
When(/I? ?gets? to ?.*?(".*").*?with.*?(?:this data:)?/i, {timeout: -1}, async (target_ids, raw_var_data) => { ... });
When(/I wait ?(?:for)? (\d*\.?\d+) seconds?/, { timeout: -1 }, async ( seconds ) => { ... });
Then(/I take a (?:screenshot|pic) ?(?:named "([^"]+)")?/, { timeout: -1 }, async ( name ) => { ... });
When("I do nothing", async () => { ... });
Then(/I ?(?:should)? see the phrase "([^"]+)"/i, async ( phrase ) => { ... });
Then(/I should not see the phrase "([^"]+)"/i, async ( phrase ) => { ... });
Then('an element should have the id {string}', async ( id ) => { ... });
Then(/I (don't|can't|don’t|can’t|cannot|do not) continue/, async (unused) => { ... });
Then('I will be told an answer is invalid', async () => { ... });
Then('I arrive at the next page', async () => { ... });
Then('I should see the link {string}', async ( linkText ) => { ... });
Then('I should see the link to {string}', async ( url ) => { ... });
Then(/the "([^"]+)" link leads to "([^"]+)"/, async (linkText, expected_url) => { ... });
Then(/the "([^"]+)" link opens in (a new window|the same window)/, async (linkText, which_window) => { ... });
Then(/(?:the )?text(?: in)?(?: for)?(?: the)?(?: JSON)?(?: var)?(?:iable)?(?: )?"([^"]+)" should be/i, async (var_name, expected_value) => { ... });
Then(/I get the(?: page's)?(?: JSON)? var(?:iable)?s and val(?:ue)?s/i, { timeout: -1 }, async () => { ... });
Then(/the "([^"]+)" link opens a working page/, { timeout: -1 }, async ( linkText ) => { ... });
When(/I tap the "([^"]+)" tab/i, { timeout: -1 }, async ( tabId ) => { ... });
When(/I tap the "([^"]+)" element(?: and go to (?:a new|the next) page)?$/i, { timeout: -1 }, async ( elemSelector ) => { ... });
When(/I tap the "([^"]+)" element and stay(?: on the same page)?$/i, { timeout: -1 }, async ( selector ) => { ... });
When(/I tap the "([^"]+)" element and wait (?:for )?([0-9]+) second(?:s)?/i, { timeout: -1 }, async ( elemSelector, waitTime ) => { ... });
When(/I check the page for (?:accessibility|a11y) issues/i, {timeout: -1}, async () => { ... });
When(/I check all pages for (?:accessibility|a11y) issues/i, {timeout: -1}, async () => { ... });
When(/I answer randomly for at most ([0-9]+) (?:page(?:s)?|screen(?:s)?)/, { timeout: -1 }, async ( max_pages_str ) => { ... });
When(/I set the var(?:iable)? "([^"]+)" to\s*$/, { timeout: -1 }, async ( var_name, answer ) => { ... });
When(/I set the var(?:iable)? "([^"]+)" to ?(?:the)? ?(?:GitHub)? secret "([^"]+)"/i, { timeout: -1 }, as
```

# SCENARIO
```gherkin
@observation
Feature: Observational steps

# In tag names, 'o' is for 'observational'

@o18 @compare_docs
Scenario: I compare different PDFs
  Given the final Scenario status should be "failed"
  And the Scenario report should include:
  """
  ALK0156
  """
  And the Scenario report should include:
  """
  ALK0157
  """
  And the Scenario report should include:
  """
  -  diff
  """
  And the Scenario report should include:
  """
  ALK0093
  """
  Given I start the interview at "test_pdf"
  Then the question id should be "proxy vars"
  When I set the var "x[i].name.first" to "Proxyname1 diff"
  And I tap to continue
  # Next page
  When I sign
  And I tap to continue
  # Next page
  When I set the var "x[i].name.first" to "Proxyname2 diff"
  And I tap to continue
  # Next page
  When I sign
  And I tap to continue
  # Next page
  Then the question id should be "2_signature download"
  # Match a partial name
  When I download "2_signatu"
  Then I expect the baseline PDF "DOES_NOT_EXIST.pdf" and the new PDF "2_signature.pdf" to be the same
  And I expect the baseline PDF "linear_2_signature-Baseline.pdf" and the new PDF "2_signature.pdf" to be the same
```
