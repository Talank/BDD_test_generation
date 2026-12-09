# Test case 6

## Original

```gherkin
Feature: Create a user

  @user
  Scenario: I can create a user
    Given user profile data
      | email              | country | street      | postalCode |
      | john.doe@gmail.com | England | Road Avenue | 29145      |
    When I send a request to create a user
    Then I receive my user ID
    And I can see my user in a list of all users

  @user
  Scenario Outline: I try to create a user with invalid data
    Given user profile data
      | email   | country   | street   | postalCode   |
      | <Email> | <Country> | <Street> | <PostalCode> |
    When I send a request to create a user
    Then I receive an error "Bad Request" with status code 400

    Examples:
      | Email          | Country | Street      | PostalCode |
      | johngmail.com  | England | Road Avenue | 29145      |
      | john@gmail.com | 123     | Road Avenue | 29145      |
      | johng@mail.com | England | 123         | 29145      |
      | johng@mail.com | England | Road Avenue | @          |
      | #@!$           | $#@1    | %542        | !321       |
```

## Fixed

```gherkin
Feature: Create a user

  @user
  Scenario: Successfully create a user with valid profile data
    Given no user exists with email "john.doe@gmail.com"
    And user profile data
      | email              | country | street      | postalCode |
      | john.doe@gmail.com | England | Road Avenue | 29145      |
    When I send a POST request to "/api/v1/users" with the user profile data
    Then the response contains a user ID as a non-empty string
    And the response status code is 201
    When I send a GET request to "/api/v1/users"
    Then the response status code is 200
    And the returned user list contains a user with the email "john.doe@gmail.com"
    And the returned user has the ID received in the creation response

  @user
  Scenario Outline: Reject user creation with invalid profile data
    Given no user exists with email "<Email>"
    And user profile data
      | email   | country   | street   | postalCode   |
      | <Email> | <Country> | <Street> | <PostalCode> |
    When I send a POST request to "/api/v1/users" with the user profile data
    Then the response status code is 400
    And the response status message is "Bad Request"

    Examples:
      | Email          | Country | Street      | PostalCode |
      | johngmail.com  | England | Road Avenue | 29145      |
      | john@gmail.com | 123     | Road Avenue | 29145      |
      | johng@mail.com | England | 123         | 29145      |
      | johng@mail.com | England | Road Avenue | @          |
      | #@!$           | $#@1    | %542        | !321       |
```
