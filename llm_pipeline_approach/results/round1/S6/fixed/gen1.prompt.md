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

// ---- tests/unit_tests/fields.fixtures.js ----
let fields =  {};
fields.standard = [
  {
    "selector": "#daquestion input[name=\"Y2hlY2tib3hlc195ZXNubw\"][value=\"True\"][id=\"Y2hlY2tib3hlc195ZXNubw\"][class=\"da-to-labelauty checkbox-icon dauncheckable labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "Y2hlY2tib3hlc195ZXNubw",
        "value": "True"
      },
      {
        "var": "checkboxes_yesno",
        "value": "True"
      }
    ],
    "type": "checkbox",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion input[name=\"Y2hlY2tib3hlc19vdGhlcltCJ1kyaGxZMnRpYjNoZmIzUm9aWEpmYjNCMFh6RSdd\"][value=\"True\"][id=\"Y2hlY2tib3hlc19vdGhlcg_0\"][class=\"dafield1 danon-nota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "Y2hlY2tib3hlc19vdGhlcltCJ1kyaGxZMnRpYjNoZmIzUm9aWEpmYjNCMFh6RSdd",
        "value": "True"
      },
      {
        "var": "checkboxes_other['checkbox_other_opt_1']",
        "value": "True"
      }
    ],
    "type": "checkbox",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion input[name=\"Y2hlY2tib3hlc19vdGhlcltCJ1kyaGxZMnRpYjNoZmIzUm9aWEpmYjNCMFh6SSdd\"][value=\"True\"][id=\"Y2hlY2tib3hlc19vdGhlcg_1\"][class=\"dafield1 danon-nota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "Y2hlY2tib3hlc19vdGhlcltCJ1kyaGxZMnRpYjNoZmIzUm9aWEpmYjNCMFh6SSdd",
        "value": "True"
      },
      {
        "var": "checkboxes_other['checkbox_other_opt_2']",
        "value": "True"
      }
    ],
    "type": "checkbox",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion input[name=\"Y2hlY2tib3hlc19vdGhlcltCJ1kyaGxZMnRpYjNoZmIzUm9aWEpmYjNCMFh6TSdd\"][value=\"True\"][id=\"Y2hlY2tib3hlc19vdGhlcg_2\"][class=\"dafield1 danon-nota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "Y2hlY2tib3hlc19vdGhlcltCJ1kyaGxZMnRpYjNoZmIzUm9aWEpmYjNCMFh6TSdd",
        "value": "True"
      },
      {
        "var": "checkboxes_other['checkbox_other_opt_3']",
        "value": "True"
      }
    ],
    "type": "checkbox",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion input[name=\"_ignore1\"][id=\"labelauty-294201\"][class=\"dafield1 danota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "Y2hlY2tib3hlc19vdGhlcltCJ1kyaGxZMnRpYjNoZmIzUm9aWEpmYjNCMFh6RSdd",
        "value": ""
      },
      {
        "var": "checkboxes_other['None']",
        "value": ""
      }
    ],
    "type": "checkbox",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion input[name=\"cmFkaW9feWVzbm8\"][value=\"True\"][id=\"cmFkaW9feWVzbm8_0\"][class=\"da-to-labelauty labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "cmFkaW9feWVzbm8",
        "value": "True"
      },
      {
        "var": "radio_yesno",
        "value": "True"
      }
    ],
    "type": "radio",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion input[name=\"cmFkaW9feWVzbm8\"][value=\"False\"][id=\"cmFkaW9feWVzbm8_1\"][class=\"da-to-labelauty labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "cmFkaW9feWVzbm8",
        "value": "False"
      },
      {
        "var": "radio_yesno",
        "value": "False"
      }
    ],
    "type": "radio",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion input[name=\"cmFkaW9fb3RoZXI\"][value=\"radio_other_opt_1\"][id=\"cmFkaW9fb3RoZXI_0\"][class=\"da-to-labelauty labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "cmFkaW9fb3RoZXI",
        "value": "radio_other_opt_1"
      },
      {
        "var": "radio_other",
        "value": "radio_other_opt_1"
      }
    ],
    "type": "radio",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion input[name=\"cmFkaW9fb3RoZXI\"][value=\"radio_other_opt_2\"][id=\"cmFkaW9fb3RoZXI_1\"][class=\"da-to-labelauty labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "cmFkaW9fb3RoZXI",
        "value": "radio_other_opt_2"
      },
      {
        "var": "radio_other",
        "value": "radio_other_opt_2"
      }
    ],
    "type": "radio",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion input[name=\"cmFkaW9fb3RoZXI\"][value=\"radio_other_opt_3\"][id=\"cmFkaW9fb3RoZXI_2\"][class=\"da-to-labelauty labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "cmFkaW9fb3RoZXI",
        "value": "radio_other_opt_3"
      },
      {
        "var": "radio_other",
        "value": "radio_other_opt_3"
      }
    ],
    "type": "radio",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion input[name=\"dGV4dF9pbnB1dA\"][id=\"dGV4dF9pbnB1dA\"][class=\"form-control\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "dGV4dF9pbnB1dA",
        "value": ""
      },
      {
        "var": "text_input",
        "value": ""
      }
    ],
    "type": "text",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion textarea[name=\"dGV4dGFyZWE\"][id=\"dGV4dGFyZWE\"][class=\"form-control\"]",
    "tag": "textarea",
    "guesses": [
      {
        "var": "dGV4dGFyZWE",
        "value": ""
      },
      {
        "var": "textarea",
        "value": ""
      }
    ],
    "type": "",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion input[name=\"ZGF0ZV9pbnB1dA\"][id=\"ZGF0ZV9pbnB1dA\"][class=\"form-control\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "ZGF0ZV9pbnB1dA",
        "value": ""
      },
      {
        "var": "date_input",
        "value": ""
      }
    ],
    "type": "date",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion select[name=\"ZHJvcGRvd25fdGVzdA\"][id=\"ZHJvcGRvd25fdGVzdA\"][class=\"form-select dasingleselect\"]",
    "tag": "select",
    "guesses": [
      {
        "var": "ZHJvcGRvd25fdGVzdA",
        "value": ""
      },
      {
        "var": "ZHJvcGRvd25fdGVzdA",
        "value": "dropdown_opt_1"
      },
      {
        "var": "ZHJvcGRvd25fdGVzdA",
        "value": "dropdown_opt_2"
      },
      {
        "var": "ZHJvcGRvd25fdGVzdA",
        "value": "dropdown_opt_3"
      },
      {
        "var": "dropdown_test",
        "value": ""
      },
      {
        "var": "dropdown_test",
        "value": "dropdown_opt_1"
      },
      {
        "var": "dropdown_test",
        "value": "dropdown_opt_2"
      },
      {
        "var": "dropdown_test",
        "value": "dropdown_opt_3"
      }
    ],
    "type": "",
    "trigger": "direct_standard_fields"
  },
  {
    "selector": "#daquestion button[name=\"ZGlyZWN0X3N0YW5kYXJkX2ZpZWxkcw\"][value=\"True\"][class=\"btn btn-da btn-primary\"]",
    "tag": "button",
    "guesses": [
      {
        "var": "ZGlyZWN0X3N0YW5kYXJkX2ZpZWxkcw",
        "value": "True"
      },
      {
        "var": "direct_standard_fields",
        "value": "True"
      }
    ],
    "type": "submit",
    "trigger": "direct_standard_fields"
  }
];
fields.show_if = [
  {
    "selector": "#daquestion input[name=\"c2hvd18y\"][value=\"True\"][id=\"c2hvd18y\"][class=\"da-to-labelauty checkbox-icon dauncheckable labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "c2hvd18y",
        "value": "True"
      },
      {
        "var": "show_2",
        "value": "True"
      }
    ],
    "type": "checkbox",
    "trigger": "direct_showifs"
  },
  {
    "selector": "#daquestion input[name=\"X2ZpZWxkXzE\"][value=\"True\"][id=\"X2ZpZWxkXzE\"][class=\"da-to-labelauty checkbox-icon dauncheckable labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "X2ZpZWxkXzE",
        "value": "True"
      },
      {
        "var": "show_3",
        "value": "True"
      }
    ],
    "type": "checkbox",
    "trigger": "direct_showifs"
  },
  {
    "selector": "#daquestion input[name=\"X2ZpZWxkXzI\"][value=\"True\"][id=\"X2ZpZWxkXzI\"][class=\"da-to-labelauty checkbox-icon dauncheckable labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "X2ZpZWxkXzI",
        "value": "True"
      },
      {
        "var": "showif_checkbox_yesno",
        "value": "True"
      }
    ],
    "type": "checkbox",
    "trigger": "direct_showifs"
  },
  {
    "selector": "#daquestion input[name=\"X2ZpZWxkXzNbQidjMmh2ZDJsbVgyTm9aV05yWW05NFpYTmZibTkwWVY4eCdd\"][value=\"True\"][id=\"X2ZpZWxkXzM_0\"][class=\"dafield3 danon-nota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "X2ZpZWxkXzNbQidjMmh2ZDJsbVgyTm9aV05yWW05NFpYTmZibTkwWVY4eCdd",
        "value": "True"
      },
      {
        "var": "showif_checkboxes_other['showif_checkboxes_nota_1']",
        "value": "True"
      }
    ],
    "type": "checkbox",
    "trigger": "direct_showifs"
  },
  {
    "selector": "#daquestion input[name=\"X2ZpZWxkXzNbQidjMmh2ZDJsbVgyTm9aV05yWW05NFpYTmZibTkwWVY4eSdd\"][value=\"True\"][id=\"X2ZpZWxkXzM_1\"][class=\"dafield3 danon-nota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "X2ZpZWxkXzNbQidjMmh2ZDJsbVgyTm9aV05yWW05NFpYTmZibTkwWVY4eSdd",
        "value": "True"
      },
      {
        "var": "showif_checkboxes_other['showif_checkboxes_nota_2']",
        "value": "True"
      }
    ],
    "type": "checkbox",
    "trigger": "direct_showifs"
  },
  {
    "selector": "#daquestion input[name=\"X2ZpZWxkXzNbQidjMmh2ZDJsbVgyTm9aV05yWW05NFpYTmZibTkwWVY4eidd\"][value=\"True\"][id=\"X2ZpZWxkXzM_2\"][class=\"dafield3 danon-nota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "X2ZpZWxkXzNbQidjMmh2ZDJsbVgyTm9aV05yWW05NFpYTmZibTkwWVY4eidd",
        "value": "True"
      },
      {
        "var": "showif_checkboxes_other['showif_checkboxes_nota_3']",
        "value": "True"
      }
    ],
    "type": "checkbox",
    "trigger": "direct_showifs"
  },
  {
    "selector": "#daquestion input[name=\"_ignore3\"][id=\"labelauty-67439\"][class=\"dafield3 danota-checkbox da-to-labelauty checkbox-icon labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "X2ZpZWxkXzNbQidjMmh2ZDJsbVgyTm9aV05yWW05NFpYTmZibTkwWVY4eCdd",
        "value": ""
      },
      {
        "var": "showif_checkboxes_other['None']",
        "value": ""
      }
    ],
    "type": "checkbox",
    "trigger": "direct_showifs"
  },
  {
    "selector": "#daquestion input[name=\"X2ZpZWxkXzQ\"][value=\"True\"][id=\"X2ZpZWxkXzQ_0\"][class=\"da-to-labelauty labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "X2ZpZWxkXzQ",
        "value": "True"
      },
      {
        "var": "showif_yesnoradio",
        "value": "True"
      }
    ],
    "type": "radio",
    "trigger": "direct_showifs"
  },
  {
    "selector": "#daquestion input[name=\"X2ZpZWxkXzQ\"][value=\"False\"][id=\"X2ZpZWxkXzQ_1\"][class=\"da-to-labelauty labelauty da-active-invisible dafullwidth\"]",
    "tag": "input",
    "guesses": [
      {
        "var": "X2ZpZWxkXzQ",
        "value": "False"
      },
      {
        "var": "showif_yesnoradio",
        "value": "False"
      }
    ],
    "type": "radio",
    "trigger": "direct_showifs"
  },
 

// ---- tests/unit_tests/tables.fixtures.js ----
let tables =  {}
tables.standard = [
  { "var": "direct_standard_fields", "value": "True" },
  { "var": "checkboxes_yesno", "value": "True" },
  { "var": "checkboxes_other['checkbox_other_opt_1']", "value": "false" },
  { "var": "checkboxes_other['checkbox_other_opt_2']", "value": "true" },
  { "var": "checkboxes_other['checkbox_other_opt_3']", "value": "false" },
  { "var": "checkboxes_other['None']", "value": "false" },
  { "var": "date_input","value":"today-1" },
  { "var": "radio_yesno", "value": "False" },
  { "var": "radio_other", "value": "radio_other_opt_2" },
  { "var": "text_input", "value": "Some one-line text", "original": { "var": "text_input", "value": "Some one-line text" } },
  { "var": "text_input","value":"Some conflicting text", "original": { "var": "text_input","value":"Some conflicting text" } },
  { "var": "textarea", "value": "Some\nmulti-line\ntext" },
  { "var": "dropdown_test", "value": "dropdown_opt_2" },
];
tables.show_if = [
  { "var": "direct_showifs", "value": "True", },
  { "var": "show_2", "value": "True", },
  { "var": "show_3", "value": "True", },
  { "var": "showif_checkbox_yesno", "value": "True", },
  { "var": "showif_checkboxes_other['showif_checkboxes_nota_1']", "value": "false", },
  { "var": "showif_checkboxes_other['showif_checkboxes_nota_2']", "value": "true", },
  { "var": "showif_checkboxes_other['None']", "value": "false", },
  { "var": "showif_yesnoradio", "value": "False", },
  { "var": "showif_radio_other", "value": "showif_radio_multi_2", },
  { "var": "showif_text_input", "value": "Some one-line text in show if input", },
  { "var": "showif_textarea", "value": "Some\nmulti-line\ntext in show if textarea", },
  { "var": "showif_dropdown", "value": "showif_dropdown_2", },
];
tables.button_continue = [
  { "var": "button_continue", "value": "True", },
];
tables.buttons_yesnomaybe_yes = [
  { "var": "buttons_yesnomaybe", "value": "True", },
];
tables.buttons_yesnomaybe_no = [
  { "var": "buttons_yesnomaybe", "value": "False", },
];
tables.buttons_yesnomaybe_none = [
  { "var": "buttons_yesnomaybe", "value": "None", },
];
tables.buttons_other_1 = [
  { "var": "buttons_other", "value": "button_1", },
];
tables.buttons_other_2 = [
  { "var": "buttons_other", "value": "button_2", },
];
tables.buttons_other_3 = [
  { "var": "buttons_other", "value": "button_3", },
];
tables.buttons_event_action = [
  { "var": "end", "value": "", },
];
tables.standard_formatting = [
  { "var": "direct_showifs", "value": "True", "trigger": "" },
  { "var": "button_continue", "value": "True", "trigger": "" },
];
tables.standard_normalized_formatting = [
  {
    "original": { "var": "direct_showifs", "value": "True", "trigger": "" },
    "var": "direct_showifs", "value": "True", "trigger": "", "times_used": 0,
    "used_for": { "direct_showifs": 0 }, "artificial": false,
  },
  {
    "original": { "var": "button_continue", "value": "True", "trigger": "" },
    "var": "button_continue", "value": "True", "trigger": "", "times_used": 0,
    "used_for": { "button_continue": 0 }, "artificial": false,
  },
];
tables.missing_trigger = [
  { "var": "direct_showifs", "value": "True" },
  { "var": "button_continue", "value": "True" },
];
tables.missing_trigger_to_normalized_formatting = [
  {
    "original": { "var": "direct_showifs", "value": "True", },
    "var": "direct_showifs", "value": "True", "trigger": "", "times_used": 0,
    "used_for": { "direct_showifs": 0 }, "artificial": false,
  },
  {
    "original": { "var": "button_continue", "value": "True", },
    "var": "button_continue", "value": "True", "trigger": "", "times_used": 0,
    "used_for": { "button_continue": 0 }, "artificial": false,
  },
];
tables.proxies_xi = [
  { "trigger": "proxy_list[0].name.first", "var": "x[i].name.first", "value": "Firstname", },
];
tables.proxies_multi = [
  { "trigger": "proxy_list[0].name.first", "var": "x[i].name.first", "value": "1 Firstname", },
  { "trigger": "proxy_list[1].name.first", "var": "x[i].name.first", "value": "2 Firstname", },
  { "trigger": "proxy_list[2].name.first", "var": "x[i].name.first", "value": "3 Firstname", },
];
tables.proxies_missing_table_row = [
  { "trigger": "proxy_list[0].name.first", "var": "x[i].name.first", "value": "Firstname", "original": { "trigger": "proxy_list[0].name.first", "var": "x[i].name.first", "value": "Firstname" } },
];
tables.proxies_missing_trigger = [
  { "trigger": "", "var": "x[i].name.first", "value": "Firstname", "original": { "trigger": "", "var": "x[i].name.first", "value": "Firstname" }},
];
tables.proxy_substitution_i_is_0 = [
  { "trigger": "", "var": "proxy_list[0].name.first", "value": "Firstname", },
];
tables.proxy_substitution_i_is_1 = [
  { "trigger": "", "var": "proxy_list[0].name.first", "value": "1 Firstname", },
  { "trigger": "", "var": "proxy_list[1].name.first", "value": "2 Firstname", },
  { "trigger": "", "var": "proxy_list[2].name.first", "value": "3 Firstname", },
];
tables.proxy_substitution_missing_table_row = [
  { "trigger": "", "var": "proxy_list[0].name.first", "value": "Firstname", "original": { "trigger": "", "var": "proxy_list[0].name.first", "value": "Firstname" } },
];
tables.signature = [
  { "trigger": "signature_2", "var": "signature_2", "value": "/sign", },
  { "trigger": "signature_1", "var": "signature_1", "value": "/sign", },
];
tables.choices = [
  { "var": "field_and_choices", "value": "Choice 1", },
];
tables.object_dropdown = [
  { "var": "object_dropdown", "value": "obj_opt_2", },
];
tables.mixed_quotes = [
  { "var": `double_quote_dict['double_quote_key']["dq_two"]`, "value": "True", "trigger": `double_quote_dict["double_quote_key"]` },
  { "var": `single_quote_dict["single_quote_key"]['sq_two']`, "value": "True", "trigger": `double_quote_dict['double_quote_key']` },
];
module.exports = tables;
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
When(/I wait ?(?:for)? (\d*\.?\d+) seconds?/, { timeout: -1 }, async ( seconds ) => { ... });
Then(/I take a (?:screenshot|pic) ?(?:named "([^"]+)")?/, { timeout: -1 }, async ( name ) => { ... });
When("I do nothing", async () => { ... });
Then(/the (?:question|page|screen) id should be "([^"]+)"/i, { timeout: -1 }, async ( question_id ) => { ... });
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
Then(/I get the(?: page's)?(?: JSON)? var(?:iable)?s and val(?:ue)?s/i, { timeout: -1 }, async () => { ... });
Then(/I expect the baseline PDF "([^"]+)" and the new PDF "([^"]+)" to be the same/i, async (existing_pdf_path, new_pdf_path) => { ... });
Then(/the "([^"]+)" link opens a working page/, { timeout: -1 }, async ( linkText ) => { ... });
When(/I tap to continue/i, { timeout: -1 }, async () => { ... });
When(/I tap the "([^"]+)" tab/i, { timeout: -1 }, async ( tabId ) => { ... });
When(/I tap the "([^"]+)" element(?: and go to (?:a new|the next) page)?$/i, { timeout: -1 }, async ( elemSelector ) => { ... });
When(/I tap the "([^"]+)" element and stay(?: on the same page)?$/i, { timeout: -1 }, async ( selector ) => { ... });
When(/I tap the "([^"]+)" element and wait (?:for )?([0-9]+) second(?:s)?/i, { timeout: -1 }, async ( elemSelector, waitTime ) => { ... });
When(/I check the page for (?:accessibility|a11y) issues/i, {timeout: -1}, async () => { ... });
When(/I check all pages for (?:accessibility|a11y) issues/i, {timeout: -1}, async () => { ... });
When(/I answer randomly for at most ([0-9]+) (?:page(?:s)?|screen(?:s)?)/, { timeout: -1 }, async ( max_pages_str ) => { ... });
When(/I set the var(?:iable)? "([^"]+)" to "([^"]+)"/, { timeout: -1 }, async ( var_name, answer ) => { ... });
When(/I set the var(?:iable)? "([^"]+)" to\s*$/, 
```

# SCENARIO
```gherkin
@observation
Feature: Observational steps

# In tag names, 'o' is for 'observational'

@fast @o14 @verify @json
Scenario: I can match the text of JSON page vars exactly to strings
  Given I start the interview at "all_tests.yml"
  And I get to "showifs" with this data:
    | var | value | trigger |
    | double_quote_dict["double_quote_key"]['dq_two'] | true |  |
    | checkboxes_other['checkbox_other_opt_1'] | true |  |
    | combobox_input | Custom combobox option |  |
    | dropdown_test | dropdown_opt_2 | |
    | radio_yesno | False | false |
    | radio_other | radio_other_opt_3 | |
    | single_quote_dict['single_quote_key']['sq_two'] | true |  |
    | text_input | Regular text input field value | |
    | textarea | Multiline text\narea value | |
    | date_input | today | |
  Then the text in the JSON variable "combobox_input" should be
    """
    Custom combobox option
    """
  Then the text in the JSON variable "dropdown_test" should be
    """
    dropdown_opt_2
    """
  Then the text in the JSON variable "radio_other" should be
    """
    radio_other_opt_3
    """
  Then the text in the JSON variable "text_input" should be
    """
    Regular text input field value
    """
  Then the text in the JSON variable "textarea" should be
    """
    Multiline text
    area value
    """
```
