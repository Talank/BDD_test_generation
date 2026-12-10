Feature: Create a user

  @user
  Scenario Outline: I try to create a user with invalid data
    Given user profile data
      | email   | country   | street   | postalCode   |
      | <Email> | <Country> | <Street> | <PostalCode> |
    When I send a request to create a user
    Then I receive a response with status code 400 and status message "Bad Request"

    Examples:
      | Email          | Country | Street      | PostalCode |
      | johngmail.com  | England | Road Avenue | 29145      |
      | john@gmail.com | 123     | Road Avenue | 29145      |
      | johng@mail.com | England | 123         | 29145      |
      | johng@mail.com | England | Road Avenue | @          |
      | #@!$           | $#@1    | %542        | !321       |
