# Contact List App — Software Requirements Specification v1.1

## Change history
| Version | Date | Change | Source |
|---|---|---|---|
| 1.0 | 2026-12-26 | First AI draft, not yet reviewed | App screens, API documentation |
| 1.1 | 2026-12-26 | Added FR-AUTH-11 and FR-ADD-10; clearer FR-AUTH-04, FR-ADD-03/04, NFR-01; open questions | Review SRS-R1 |

## 1. Introduction
Purpose: define testable behaviour. In scope: sign-up, login, contacts, API. Out of scope: password reset, admin roles.
Reference: https://thinking-tester-contact-list.herokuapp.com

## 2. Overall description
Users: guest and registered user. Environment: web browser and REST API with Bearer token. Constraint: the database may be purged.

## 3. Functional requirements

### Registration and login
| ID | Requirement | Priority | Acceptance criteria | Source |
|---|---|---|---|---|
| FR-AUTH-01 | A user can open the sign-up page | P1 | Clicking Sign up on Login opens the Add User page | Screen: Login |
| FR-AUTH-02 | A new user can sign up | P1 | Valid first name, last name, unused email and password, then Submit: Contact List opens | Screen: Add User; landing page [verify] |
| FR-AUTH-03 | Sign-up rejects a used email | P1 | Message 'Email address is already in use'; no account is created | Screen: Add User |
| FR-AUTH-04 | Sign-up requires all four fields | P1 | Submit with any field empty shows an error that identifies the field; no account is created | Assumption [verify] |
| FR-AUTH-05 | Sign-up can be cancelled | P3 | Cancel returns to Login; no account is created | Assumption [verify] |
| FR-AUTH-06 | The password is masked | P2 | Typed characters show as dots | Screen: Add User, Screen: Login |
| FR-AUTH-07 | A registered user can log in | P1 | Correct email and password, then Submit: Contact List opens | Screen: Login |
| FR-AUTH-08 | Wrong credentials are rejected | P1 | Message 'Incorrect username or password'; user stays on Login | Screen: Login |
| FR-AUTH-09 | A user can log out | P1 | Clicking Logout opens Login | Screen: Contact List |
| FR-AUTH-10 | Contacts are protected after logout | P1 | Opening /contactList after logout shows no contact data | Assumption [verify] |
| FR-AUTH-11 | Logged-out visitors are sent to Login | P2 | Opening /contactList after logout shows the Login page | SRS review SRS-R1 |

### Add contact
| ID | Requirement | Priority | Acceptance criteria | Source |
|---|---|---|---|---|
| FR-ADD-01 | A user can open the Add Contact form | P1 | Add a New Contact opens the form | Screen: Contact List |
| FR-ADD-02 | A user can add a contact | P1 | Valid data, then Submit: the contact appears in Contact List | Screen: Add Contact |
| FR-ADD-03 | First name is required | P1 | Empty first name: the error identifies the field (readability: NFR-09); nothing is saved | Screen: Add Contact |
| FR-ADD-04 | Last name is required | P1 | Empty last name: the error identifies the field (readability: NFR-09); nothing is saved | Screen: Add Contact |
| FR-ADD-05 | Only the two names are mandatory | P2 | A contact with only first and last name is saved | Assumption [verify] |
| FR-ADD-06 | Birthdate is validated | P2 | An invalid value shows 'Birthdate is invalid'; nothing is saved | Screen: Add Contact |
| FR-ADD-07 | Birthdate accepts yyyy-MM-dd | P2 | 1995-05-10 is saved and shown unchanged | Screen: Add Contact |
| FR-ADD-08 | Email format is validated | P2 | 'abc' as email shows an error; nothing is saved | Assumption [verify] |
| FR-ADD-09 | Adding can be cancelled | P3 | Cancel returns to Contact List; nothing is saved | Assumption [verify] |
| FR-ADD-10 | A future birthdate is rejected | P2 | 2090-01-01 shows an error; nothing is saved | SRS review SRS-R1 |

### View contacts
| ID | Requirement | Priority | Acceptance criteria | Source |
|---|---|---|---|---|
| FR-VIEW-01 | A user sees their contacts in a table | P1 | Columns: Name, Birthdate, Email, Phone, Address, City/State/Postal Code, Country | Screen: Contact List |
| FR-VIEW-02 | A user sees only their own contacts | P1 | User B's list does not contain user A's contacts | Assumption [verify] |
| FR-VIEW-03 | A user can open contact details | P1 | Clicking a row shows the saved values of all fields | Screen: Contact Details |
| FR-VIEW-04 | A user can return to the list | P3 | Return to Contact List opens the list | Screen: Contact Details |

### Edit and delete
| ID | Requirement | Priority | Acceptance criteria | Source |
|---|---|---|---|---|
| FR-EDIT-01 | A user can edit a contact | P1 | Edit Contact, change a value, save: the new value is shown | Assumption [verify] |
| FR-EDIT-02 | Editing keeps required names | P2 | Saving with an empty first or last name shows an error; old data remains | Assumption [verify] |
| FR-EDIT-03 | Deleting asks for confirmation | P1 | Delete Contact shows a confirmation popup | Screen: Contact Details |
| FR-EDIT-04 | A confirmed delete removes the contact | P1 | The contact is absent from Contact List | Screen: Contact Details |
| FR-EDIT-05 | A cancelled delete keeps the contact | P2 | The contact is still present | Assumption [verify] |

## 4. API requirements
| ID | Requirement | Priority | Acceptance criteria | Source |
|---|---|---|---|---|
| API-01 | POST /users/login | P1 | Valid body: 200 with user and token. Wrong password: 401 [verify] | API: Postman documentation |
| API-02 | POST /users/logout | P1 | With token: 200. The same token is then refused [verify] | API: Postman documentation |
| API-03 | POST /contacts | P1 | With token and valid body: 201 with _id and owner. Without token: 401 [verify] | API: Postman documentation |
| API-04 | GET /contacts | P1 | With token: 200 and an array of the user's contacts | API: Postman documentation |
| API-05 | GET /contacts/{id} | P1 | With token: 200 and that contact. ID format in URL [verify] | API: Postman documentation |
| API-06 | DELETE /users/me | P2 | With token: 200. Not available in the UI | API: Postman documentation |
| API-07 | POST /users | P1 | Creates a user [verify status and body] | Assumption [verify] |
| API-08 | PUT /contacts/{id} | P2 | Replaces a contact [verify status and body] | Assumption [verify] |
| API-09 | PATCH /contacts/{id} | P2 | Changes only the sent fields [verify status and body] | Assumption [verify] |
| API-10 | DELETE /contacts/{id} | P1 | Removes the contact [verify status and body] | Assumption [verify] |

## 5. Non-functional requirements
| ID | Category | Requirement | Measure |
|---|---|---|---|
| NFR-01 | Performance | Login completes within the measured limit | 3 s or less in 5 of 5 runs [verify] |
| NFR-02 | Performance | Contact List loads | 3 s or less with 20 contacts [verify] |
| NFR-03 | Performance | API reads respond | GET /contacts in 2 s or less [verify] |
| NFR-04 | Security | Traffic is encrypted | All requests use HTTPS [verify] |
| NFR-05 | Security | Passwords are not returned | No response contains a password field [verify] |
| NFR-06 | Security | Protected endpoints need a token | 401 without token [verify] |
| NFR-07 | Compatibility | Browser support | Login and add contact pass on Chromium, Firefox and WebKit [verify] |
| NFR-08 | Accessibility | Main pages are accessible | 0 critical axe violations [verify] |
| NFR-09 | Usability | Errors are readable | No message shows 'undefined' or internal field paths [verify] |
| NFR-10 | Reliability | Saved data persists | A contact is unchanged after reload and new login [verify] |

## 6. Open questions
Every item marked [verify] in sections 3 to 5 is open. Also:
- What are the length limits of names and password?
- Why did Add Contact once show "undefined"? (possible expired session, not confirmed)
- What is the minimum password length? [verify]
- What is the maximum name length? [verify]
