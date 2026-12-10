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
