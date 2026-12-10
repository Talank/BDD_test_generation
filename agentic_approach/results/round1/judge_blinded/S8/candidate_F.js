const { Given, When, Then } = require('@cucumber/cucumber');
const path = require('path');
const fs = require('fs');
const fg = require('fast-glob');
const { expect } = require('chai');
const scope = require('./scope');

// Find a file by name under the current working directory. If more than
// one file matches, return the most recently changed one. If none match,
// return the name unchanged so `compare_pdfs` can report the missing file.
const find_file_path = async function ( file_name ) {
  const matches = await fg(`**/${ fg.escapePath ? fg.escapePath(file_name) : file_name }`, {
    ignore: [ '**/node_modules/**' ],
    onlyFiles: true,
    absolute: true,
  });
  if ( matches.length === 0 ) { return file_name; }
  matches.sort(( a, b ) => fs.statSync( b ).mtimeMs - fs.statSync( a ).mtimeMs );
  return matches[0];
};

Given('<step 1>', async function ( status ) {
  scope.expected_status = status;
});

Given('<step 2, 3, 4, 5>', async function ( expected_text ) {
  scope.expected_in_report = scope.expected_in_report || [];
  scope.expected_in_report.push( expected_text );
});

Given('<step 6>', { timeout: -1 }, async function ( file_name ) {
  await scope.load( scope, file_name );
});

Then('<step 7, 16>', { timeout: -1 }, async function ( question_id ) {
  const id = await scope.get_page_id( scope );
  expect([ question_id, scope.to_docassemble_sanitized_id( question_id ) ]).to.include( id );
});

When('<step 8, 12>', { timeout: -1 }, async function ( var_name, answer ) {
  await scope.steps.set_regular_var( scope, var_name, answer );
});

When('<step 9, 11, 13, 15>', { timeout: -1 }, async function () {
  await scope.continue( scope );
});

Then('<step 10, 14>', { timeout: -1 }, async function () {
  await scope.steps.sign( scope );
});

When('<step 17>', { timeout: -1 }, async function ( full_or_partial_file_href ) {
  await scope.steps.download( scope, full_or_partial_file_href );
});

Then('<step 18, 19>', { timeout: -1 }, async function ( baseline_pdf, new_pdf ) {
  const existing_pdf_path = await find_file_path( baseline_pdf );
  const new_pdf_path = await find_file_path( path.basename( new_pdf ) );
  await scope.steps.compare_pdfs( scope, { existing_pdf_path, new_pdf_path });
});
