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
