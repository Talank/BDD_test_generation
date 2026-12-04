# Manual Test Alchemist: 12 scenarios with a real change

Purpose: judge whether each Alchemist change fixes the real smell in the scenario.

Scope: these are the 12 scenarios (of the 38 with at least one true Sensei warning or true [40] flag) where Alchemist moved, rewrote or removed a step. In the other 26 it only flagged a step, added a placeholder step, or changed nothing.

## How to judge

For each scenario, fill in the two fields at the end of its section.

| Verdict | Meaning |
|---|---|
| Correct | The change removes a real smell and keeps the scenario's meaning. |
| Wrong | The change does not fix the real smell and changes the meaning, adds a new problem, or removes a check. |
| Flag only | The real smell is only flagged; the other changes do not fix it. |
| No change | Nothing relevant to the real smell changed. |

Judge against the real smells (the true warnings and flags listed), not against false ones. Whether the rewritten scenario still runs is recorded separately: a rewritten step that no longer matches its step definition, or a placeholder step, does not run.

## Smells (from [7])

| Smell | Definition |
|---|---|
| Ambiguous Test | a step is vague or underspecified, so pass or fail cannot be judged objectively |
| Conditional Test Logic | a step contains branching logic (if, when, unless) |
| Eager Action | one step groups several actions |
| Misplaced Action | an action is written as a verification step |
| Misplaced Precondition | a precondition or state is written as an action or verification step |
| Misplaced Verification | a check is written as an action step |
| Misplaced Result | a check is written as an action step (Alchemist's name for Misplaced Verification) |
| Unverified Action | an action has no check of its effect |

[FILL_VERIFICATION] is Alchemist's placeholder for a missing check. It has no step definition.

## 1. Scenario 1: Strings can be attached with a media type

Project: cucumber/cucumber-jvm. Feature file: Attachments. Step definitions: resources/step_definitions/1_strings_can_be_attached_with_a_media.defs

**Before**

```gherkin
Feature: Attachments

  Scenario: Strings can be attached with a media type
    Beware that some formatters such as @cucumber/react use the media type
    to determine how to display an attachment.

    When the string "hello" is attached as "application/octet-stream"
```

**After Alchemist**

```gherkin
Feature: Attachments

  Scenario: Strings can be attached with a media type
    Given the string "hello" is attached as "application/octet-stream"  # added by Alchemist
```

**Alchemist changes**

- Extract Precondition: moved 'When the string "hello" is attached as "appli...' to a precondition (Given)

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Unverified Action | `When the string "hello" is attached as "application/octet-stream"` | - | yes | an action has no check of its effect |
| Misplaced Precondition | `When the string "hello" is attached as "application/octet-stream"` | [string, is, attached] | no | passive "is/are + participle" in a When step describes the action, not a prior state |
| Misplaced Precondition | `When the string "hello" is attached as "application/octet-stream"` | [hello, is, attached] | no | passive "is/are + participle" in a When step describes the action, not a prior state; duplicate hit on the same step |

**True [40] detector flags**

None.

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:

## 2. Scenario 2: Log text

Project: cucumber/cucumber-jvm. Feature file: Attachments. Step definitions: resources/step_definitions/2_log_text.defs

**Before**

```gherkin
Feature: Attachments

  Scenario: Log text
    When the string "hello" is logged
```

**After Alchemist**

```gherkin
Feature: Attachments

  Scenario: Log text
    Given the string "hello" is logged  # added by Alchemist
```

**Alchemist changes**

- Extract Precondition: moved 'When the string "hello" is logged' to a precondition (Given)

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Unverified Action | `When the string "hello" is logged` | - | yes | an action has no check of its effect |
| Misplaced Precondition | `When the string "hello" is logged` | [string, is, logged] | no | passive "is/are + participle" in a When step describes the action, not a prior state |
| Misplaced Precondition | `When the string "hello" is logged` | [hello, is, logged] | no | passive "is/are + participle" in a When step describes the action, not a prior state; duplicate hit on the same step |

**True [40] detector flags**

None.

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:

## 3. Scenario 4: Log JSON

Project: cucumber/cucumber-jvm. Feature file: Attachments. Step definitions: resources/step_definitions/4_log_json.defs

**Before**

```gherkin
Feature: Attachments

  Scenario: Log JSON
     When the following string is attached as "application/json":
       ```
       {"message": "The <b>big</b> question", "foo": "bar"}
       ```
```

**After Alchemist**

```gherkin
Feature: Attachments

  Scenario: Log JSON
    Given the following string is attached as "application/json":  # added by Alchemist
    # NOTE: data table/doc string of original step 0 ('the following string is attached as "application/json":') not re-attached: step text changed
```

**Alchemist changes**

- Extract Precondition: moved 'When the following string is attached as "app...' to a precondition (Given)

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Unverified Action | `When the following string is attached as "application/json":` | - | yes | an action has no check of its effect |
| Misplaced Precondition | `When the following string is attached as "application/json":` | [string, is, attached] | no | passive "is/are + participle" in a When step describes the action, not a prior state |

**True [40] detector flags**

None.

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:

## 4. Scenario 5: Byte arrays are base64-encoded regardless of media type

Project: cucumber/cucumber-jvm. Feature file: Attachments. Step definitions: resources/step_definitions/5_byte_arrays_are_base64_encoded.defs

**Before**

```gherkin
Feature: Attachments

  Scenario: Byte arrays are base64-encoded regardless of media type
    When an array with 10 bytes is attached as "text/plain"
```

**After Alchemist**

```gherkin
Feature: Attachments

  Scenario: Byte arrays are base64-encoded regardless of media type
    Given an array with 10 bytes is attached as "text/plain"  # added by Alchemist
```

**Alchemist changes**

- Extract Precondition: moved 'When an array with 10 bytes is attached as "t...' to a precondition (Given)

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Unverified Action | `When an array with 10 bytes is attached as "text/plain"` | - | yes | an action has no check of its effect |
| Misplaced Precondition | `When an array with 10 bytes is attached as "text/plain"` | [array, is, attached] | no | passive "is/are + participle" in a When step describes the action, not a prior state |

**True [40] detector flags**

None.

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:

## 5. Scenario 6: Attaching PDFs with a different filename

Project: cucumber/cucumber-jvm. Feature file: Attachments. Step definitions: resources/step_definitions/6_attaching_pdfs_with_a_different_filename.defs

**Before**

```gherkin
Feature: Attachments

  Scenario: Attaching PDFs with a different filename
    When a PDF document is attached and renamed
```

**After Alchemist**

```gherkin
Feature: Attachments

  Scenario: Attaching PDFs with a different filename
    Given a PDF document is attached and renamed  # added by Alchemist
```

**Alchemist changes**

- Extract Precondition: moved 'When a PDF document is attached and renamed' to a precondition (Given)

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Unverified Action | `When a PDF document is attached and renamed` | - | yes | an action has no check of its effect |
| Misplaced Precondition | `When a PDF document is attached and renamed` | [document, is, attached] | no | passive "is/are + participle" in a When step describes the action, not a prior state |

**True [40] detector flags**

| Smell | Step | Trigger words |
|---|---|---|
| Ambiguous Test | `When a PDF document is attached and renamed` | is attached and renamed; is; attached; renamed; and; a PDF document |

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:

## 6. Scenario 7: Attaching URIs

Project: cucumber/cucumber-jvm. Feature file: Attachments. Step definitions: resources/step_definitions/7_attaching_uris.defs

**Before**

```gherkin
Feature: Attachments

  Scenario: Attaching URIs
    When a link to "https://cucumber.io" is attached
```

**After Alchemist**

```gherkin
Feature: Attachments

  Scenario: Attaching URIs
    Given a link to "https://cucumber.io" is attached  # added by Alchemist
```

**Alchemist changes**

- Extract Precondition: moved 'When a link to "https://cucumber.io" is attac...' to a precondition (Given)

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Unverified Action | `When a link to "https://cucumber.io" is attached` | - | yes | an action has no check of its effect |
| Misplaced Precondition | `When a link to "https://cucumber.io" is attached` | [link, is, attached] | no | passive "is/are + participle" in a When step describes the action, not a prior state |

**True [40] detector flags**

None.

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:

## 7. Scenario 8: transposed table

Project: cucumber/cucumber-jvm. Feature file: Data Tables. Step definitions: resources/step_definitions/8_transposed_table.defs

**Before**

```gherkin
Feature: Data Tables

  Scenario: transposed table
    When the following table is transposed:
      | a | b |
      | 1 | 2 |
    Then it should be:
      | a | 1 |
      | b | 2 |
```

**After Alchemist**

```gherkin
Feature: Data Tables

  Scenario: transposed table
    Given the following table is transposed:  # added by Alchemist
    # NOTE: data table/doc string of original step 0 ('the following table is transposed:') not re-attached: step text changed
    # NOTE: data table/doc string of original step 1 ('it should be:') not re-attached: step text changed
```

**Alchemist changes**

- Extract Precondition: moved 'When the following table is transposed:' to a precondition (Given)
- Extract Precondition: also removed 'Then it should be:' with it

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Misplaced Precondition | `When the following table is transposed:` | [table, is, transposed] | no | passive "is/are + participle" in a When step describes the action, not a prior state |

**True [40] detector flags**

| Smell | Step | Trigger words |
|---|---|---|
| Ambiguous Test | `Then it should be:` | it; should be: |

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:

## 8. Scenario 46: a borrower can borrow more than one book

Project: 7ep/demo. Feature file: A librarian may lend a book from the library. Step definitions: resources/step_definitions/46_a_borrower_can_borrow_more_than_one_book.defs

**Before**

```gherkin
Feature: A librarian may lend a book from the library

    Scenario: a borrower can borrow more than one book
        Given a borrower, "alice", has one book, "The DevOps Handbook", already borrowed
        When they borrow another book
        Then they have two books currently borrowed
```

**After Alchemist**

```gherkin
Feature: A librarian may lend a book from the library

  Scenario: a borrower can borrow more than one book
    Given a borrower, "alice", has one book, "The DevOps Handbook", already borrowed
    When they borrow another book
    Then they have two books borrowed
```

**Alchemist changes**

- Extract Ambiguity: rewrote 'Then they have two books currently borrowed' as 'they have two books borrowed'
- Extract Ambiguity: flagged 'borrow another' in 'When they borrow another book'

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Ambiguous Test | `Then they have two books currently borrowed` | currently | no | "currently" is about time, not manner |
| Ambiguous Test | `When they borrow another book` | borrow another | yes | a step is vague or underspecified, so pass or fail cannot be judged objectively |

**True [40] detector flags**

| Smell | Step | Trigger words |
|---|---|---|
| Ambiguous Test | `When they borrow another book` | another book; they |

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:

## 9. Scenario 51: Can obtain a list of available books

Project: 7ep/demo. Feature file: Librarians may list and search books. Step definitions: resources/step_definitions/51_can_obtain_a_list_of_available_books.defs

**Before**

```gherkin
Feature: Librarians may list and search books

    Scenario: Can obtain a list of available books
        Given some books are checked out
        When a librarian lists the available books
        Then the system responds with only the available books
```

**After Alchemist**

```gherkin
Feature: Librarians may list and search books

  Scenario: Can obtain a list of available books
    Given some books are checked out
    When a librarian lists the available books
    Then the system responds with the available books
```

**Alchemist changes**

- Extract Ambiguity: rewrote 'Then the system responds with only the availa...' as 'the system responds with the available books'
- Extract Ambiguity: flagged 'lists the' in 'When a librarian lists the available books'

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Ambiguous Test | `Then the system responds with only the available books` | only | yes | a step is vague or underspecified, so pass or fail cannot be judged objectively |

**True [40] detector flags**

None.

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:

## 10. Scenario 99: Verify file upload

Project: znsio/teswiz. Feature file: Scenarios for "The App". Step definitions: resources/step_definitions/99_verify_file_upload.defs

**Before**

```gherkin
Feature: Scenarios for "The App"

  @web @fileupload @theapp10
  Scenario: Verify file upload
    Given I am on file upload page
    When I upload the "image" file
    Then File is uploaded successfully
```

**After Alchemist**

```gherkin
@web @fileupload @theapp10
Feature: Scenarios for "The App"

  Scenario: Verify file upload
    Given I am on file upload page
    When I upload the "image" file
    Then File is uploaded
```

**Alchemist changes**

- Extract Ambiguity: rewrote 'Then File is uploaded successfully' as 'File is uploaded'
- Extract Ambiguity: flagged 'upload the' in 'When I upload the "image" file'

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Ambiguous Test | `Then File is uploaded successfully` | successfully | yes | a step is vague or underspecified, so pass or fail cannot be judged objectively |

**True [40] detector flags**

None.

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:

## 11. Scenario 102: Verify we are able to update and delete a new post

Project: znsio/teswiz. Feature file: CRUD operations using JSONPlaceHolder api. Step definitions: resources/step_definitions/102_verify_we_are_able_to_update_and_delete.defs

**Before**

```gherkin
Feature: CRUD operations using JSONPlaceHolder api

  @createAndUpdatePost @workflow
  Scenario: Verify we are able to update and delete a new post
    Given I create a new post
    And I modify title of the created post
    Then the title of the post should be updated
    When I delete the modified post
    Then the post should be deleted successfully
```

**After Alchemist**

```gherkin
@createAndUpdatePost @workflow
Feature: CRUD operations using JSONPlaceHolder api

  Scenario: Verify we are able to update and delete a new post
    Given I create a new post
    And I modify title of the created post
    Then the title of the post should be updated
    When I delete the modified post
    Then the post should be deleted
```

**Alchemist changes**

- Extract Ambiguity: rewrote 'Then the post should be deleted successfully' as 'the post should be deleted'
- Extract Ambiguity: flagged 'delete the' in 'When I delete the modified post'

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Ambiguous Test | `Then the post should be deleted successfully` | successfully | yes | a step is vague or underspecified, so pass or fail cannot be judged objectively |

**True [40] detector flags**

None.

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:

## 12. Scenario 138: should successfully validate json array

Project: apickli/apickli. Feature file: . Step definitions: resources/step_definitions/138_should_successfully_validate_json_array.defs

**Before**

```gherkin
Feature:

    Scenario: should successfully validate json array
        Given I set body to ["a","b","c"]
        When I POST to /post
        And response body path $.headers.Host should be of type array
```

**After Alchemist**

```gherkin
Feature:

  Scenario: should successfully validate json array
    Given I set body to ["a","b","c"]
    When I POST to /post
    Then [FILL_VERIFICATION]
    When response body path $.headers.. Host should be of type array
    Then [FILL_VERIFICATION]
```

**Alchemist changes**

- Extract Verification: rewrote 'And response body path $.headers.Host should...' as 'response body path $.headers.. Host should be of type array'
- Fill Verification: added 'Then [FILL_VERIFICATION]' after 'When I POST to /post'
- Fill Verification: added 'Then [FILL_VERIFICATION]' after 'And response body path $.headers.Host should...'

**Sensei warnings**

| Smell | Step | Trigger words | True? | Why |
|---|---|---|---|---|
| Unverified Action | `When I POST to /post` | - | no | next step (a check written as And/But) verifies the action; tool only counts Then |
| Unverified Action | `And response body path $.headers.Host should be of type array` | - | no | step is a check written as And/But under When; tool takes the keyword as its role |

**True [40] detector flags**

| Smell | Step | Trigger words |
|---|---|---|
| Misplaced Verification | `And response body path $.headers.Host should be of type array` | should be of type array |

**Judgement**

- Verdict (Correct / Wrong / Flag only / No change):
- Does the rewritten scenario still run? (yes / no):
- Note:
