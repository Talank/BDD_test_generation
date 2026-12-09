# Test case 7

## Original

```gherkin
Feature: Delete a user

  Background: Existing user
    Given user profile data
      | email              | country | street      | postalCode |
      | john.doe@gmail.com | England | Road Avenue | 29145      |
    When I send a request to create a user

  @user
  Scenario: I can delete a user
    Given I send a request to delete my user
    Then I cannot see my user in a list of all users
```

## Fixed

```gherkin
Feature: Delete a user

  Background: Existing user
    Given user profile data
      | email              | country | street      | postalCode |
      | john.doe@gmail.com | England | Road Avenue | 29145      |
    When I send a request to create a user
    Then the user creation response status code is 201
    And the user creation response contains a user ID

  @user
  Scenario: I can delete a user
    When I send a request to delete the created user
    Then the user deletion response status code is 204
    When I send a request to retrieve all users
    Then the response status code is 200
    And the list of all users does not contain the created user's ID
```
