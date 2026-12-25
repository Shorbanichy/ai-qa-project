Feature: auth

  @FR-AUTH-01
  Scenario: Open sign-up
    Given a guest on the login page
    When they click Sign up
    Then the Add User page opens

  @FR-AUTH-02
  Scenario: Sign up
    Given a guest with an unused email
    When they submit all four fields
    Then the Contact List opens

  @FR-AUTH-03
  Scenario: Used email
    Given an email that is already registered
    When a guest signs up with it
    Then 'Email address is already in use' is shown

  @FR-AUTH-04
  Scenario: Missing sign-up field
    Given a guest on the Add User page
    When they submit with one field empty
    Then an error is shown and no account is created

  @FR-AUTH-06
  Scenario: Masked password
    Given a guest on the login page
    When they type a password
    Then the characters are hidden

  @FR-AUTH-07
  Scenario: Valid login
    Given a registered user
    When they submit correct email and password
    Then the Contact List opens

  @FR-AUTH-08
  Scenario: Wrong credentials
    Given a registered user
    When they submit a wrong password
    Then 'Incorrect username or password' is shown

  @FR-AUTH-09
  Scenario: Logout
    Given a logged-in user
    When they click Logout
    Then the login page opens

  @FR-AUTH-10
  Scenario: No data after logout
    Given a user with a contact who logged out
    When they open /contactList
    Then no contact data is shown

  @FR-AUTH-11
  Scenario: Redirect after logout
    Given a user who logged out
    When they open /contactList
    Then the login page is shown
