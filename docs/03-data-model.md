# Data flow and data model (A5)
## DFD level 0
```mermaid
flowchart LR
  U[User] -->|credentials, contact data| S((Contact List system))
  S -->|pages, messages, contact data| U
```
## DFD level 1
```mermaid
flowchart LR
  U[User] --> P1((1 Register)) --> D1[(D1 Users)]
  U --> P2((2 Log in)) --> D2[(D2 Sessions, verify)]
  P2 --> D1
  U --> P3((3 Log out)) --> D2
  U --> P4((4 Add or edit contact)) --> D3[(D3 Contacts)]
  P4 --> P6((6 Validate)) --> D4[(D4 Validation rules, verify)]
  U --> P5((5 View or delete contact)) --> D3
```
## ER diagram
```mermaid
erDiagram
  USER ||--o{ CONTACT : owns
  USER ||--o{ SESSION : has
  USER { string _id PK
    string email
    string password }
  CONTACT { string _id PK
    string owner FK
    string firstName
    string lastName
    date birthdate }
  SESSION { string token PK
    string userId FK }
```
SESSION is an assumption [verify]: only the token is visible.

## Test ideas
1. A contact's owner equals the logged-in user.
2. User B cannot read user A's contact.
3. Duplicate email is rejected.
4. Missing first name is rejected.
5. Future birthdate (DEF-05).
6. Token is refused after logout.
7. Deleted contact returns 404.
8. Deleting a user invalidates the token.
9. PATCH keeps other fields.
10. Password is never returned.
