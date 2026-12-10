@observation
Feature: Observational steps

# In tag names, 'o' is for 'observational'

@fast @o13 @signature @screenshot
Scenario: I take a screenshot of the signature
  Given I start the interview at "test_signature.yml"
  When I sign
  And I take a screenshot
  And I tap to continue

@fast @o16 @signature @screenshot
Scenario: I take a screenshot of the signature signed with a name
  Given I start the interview at "test_signature.yml"
  When I sign with the name "David"
  And I take a screenshot
  And I tap to continue
  Then the question id should be "the end"
