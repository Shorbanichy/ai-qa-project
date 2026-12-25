Feature: view

  @FR-VIEW-01
  Scenario: Table columns
    Given a logged-in user
    When they open the Contact List
    Then the contact columns are shown

  @FR-VIEW-02
  Scenario: Data isolation
    Given user A has a contact
    When user B lists contacts
    Then A's contact is absent

  @FR-VIEW-03
  Scenario: Details
    Given a user with a contact
    When they click its row
    Then all saved values are shown
