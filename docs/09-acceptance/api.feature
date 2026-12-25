Feature: api

  @API-01
  Scenario: API login
    Given a registered user
    When POST /users/login is sent
    Then 200 with user and token

  @API-02
  Scenario: API logout
    Given a valid token
    When POST /users/logout is sent
    Then 200 and the token stops working

  @API-03
  Scenario: API add
    Given a valid token
    When POST /contacts is sent with valid data
    Then 201 with _id and owner

  @API-04
  Scenario: API list
    Given a user with a contact
    When GET /contacts is sent
    Then 200 and the contact is listed

  @API-05
  Scenario: API get
    Given a user with a contact
    When GET /contacts/{id} is sent
    Then 200 with that contact

  @API-06
  Scenario: API delete user
    Given a valid token
    When DELETE /users/me is sent
    Then 200 and the token stops working

  @API-07
  Scenario: API create user
    Given an unused email
    When POST /users is sent
    Then 201

  @API-08
  Scenario: API replace
    Given a user with a contact
    When PUT /contacts/{id} is sent
    Then 200 with the new values

  @API-09
  Scenario: API patch
    Given a user with a contact
    When PATCH /contacts/{id} changes one field
    Then only that field changes

  @API-10
  Scenario: API delete
    Given a user with a contact
    When DELETE /contacts/{id} is sent
    Then 200 and a later GET gives 404
