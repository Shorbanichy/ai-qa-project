# Architecture (A4)
## Context diagram
```mermaid
flowchart LR
  U[Guest or user] --> B[Web UI]
  B --> A[REST API]
  C[API client or tests] --> A
  A --> D[(Database) verify]
```
## Endpoints
| Method and path | Auth | SRS ID | Checked by test |
|---|---|---|---|
| POST /users | No | API-07 | Yes |
| POST /users/login | No | API-01 | Yes |
| POST /users/logout | Bearer | API-02 | Yes |
| DELETE /users/me | Bearer | API-06 | Yes |
| POST /contacts | Bearer | API-03 | Yes |
| GET /contacts | Bearer | API-04 | Yes |
| GET /contacts/{id} | Bearer | API-05 | Yes |
| PUT /contacts/{id} | Bearer | API-08 | Yes |
| PATCH /contacts/{id} | Bearer | API-09 | Yes |
| DELETE /contacts/{id} | Bearer | API-10 | Yes |

Get and update user profile endpoints are not captured in our notes [verify].

## Authentication flow
```mermaid
sequenceDiagram
  Client->>API: POST /users/login (email, password)
  API-->>Client: user and token
  Client->>API: request with Bearer token
  Client->>API: POST /users/logout
  API-->>Client: token no longer accepted
```
How the web UI stores the token is not checked [verify].

## Test seams
API calls for data setup and cleanup; saved browser state after one login; form fields and error text in the UI.

## Testability risks
1. Shared public app; the database may be purged.
2. No test environment or reset endpoint.
3. Error messages expose internal field names (DEF-02).
4. Logged-out pages still open (DEF-03), so UI access control is hard to assert.
5. No OpenAPI file; the contract comes from Postman documentation.
6. Few accessible names, so some locators depend on element IDs.
