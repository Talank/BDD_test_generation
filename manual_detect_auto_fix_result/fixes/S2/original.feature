Feature: Create a user

  @user
  Scenario: I can create a user
    Given user profile data
      | email              | country | street      | postalCode |
      | john.doe@gmail.com | England | Road Avenue | 29145      |
    When I send a request to create a user
    Then I receive my user ID
    And I can see my user in a list of all users
