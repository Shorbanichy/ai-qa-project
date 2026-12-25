Feature: edit

  @FR-EDIT-01
  Scenario: Edit contact
    Given a user on Contact Details
    When they change the city and submit
    Then the new city is shown

  @FR-EDIT-02
  Scenario: Edit keeps names
    Given a user on the edit form
    When they clear the first name and submit
    Then an error is shown

  @FR-EDIT-03
  Scenario: Delete asks first
    Given a user on Contact Details
    When they click Delete Contact
    Then a confirmation appears

  @FR-EDIT-04
  Scenario: Confirmed delete
    Given a delete confirmation is open
    When the user accepts
    Then the contact is removed

  @FR-EDIT-05
  Scenario: Cancelled delete
    Given a delete confirmation is open
    When the user cancels
    Then the contact remains
