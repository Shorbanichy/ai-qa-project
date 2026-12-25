Feature: add

  @FR-ADD-01
  Scenario: Open form
    Given a logged-in user
    When they click Add a New Contact
    Then the form opens

  @FR-ADD-02
  Scenario: Add contact
    Given a user on the Add Contact form
    When they submit valid data
    Then the contact is in the list

  @FR-ADD-03
  Scenario: First name required
    Given a user on the Add Contact form
    When they submit without a first name
    Then an error names firstName

  @FR-ADD-04
  Scenario: Last name required
    Given a user on the Add Contact form
    When they submit without a last name
    Then an error names lastName

  @FR-ADD-05
  Scenario: Names only
    Given a user on the Add Contact form
    When they submit only first and last name
    Then the contact is saved

  @FR-ADD-06
  Scenario: Invalid birthdate
    Given a user on the Add Contact form
    When they submit birthdate 1995-13-01
    Then 'Birthdate is invalid' is shown

  @FR-ADD-07
  Scenario: Valid birthdate
    Given a user on the Add Contact form
    When they submit birthdate 1995-05-10
    Then it is shown unchanged

  @FR-ADD-08
  Scenario: Invalid email
    Given a user on the Add Contact form
    When they submit email 'abc'
    Then an error is shown and nothing is saved

  @FR-ADD-10
  Scenario: Future birthdate
    Given a user on the Add Contact form
    When they submit birthdate 2090-01-01
    Then an error is shown and nothing is saved
