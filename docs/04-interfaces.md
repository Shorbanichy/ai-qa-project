# Interfaces (A6)

| ID | Name | Call | Request | Response | Auth | Error cases | Contract test | SRS ID |
|---|---|---|---|---|---|---|---|---|
| IF-01 | Log in | POST /users/login | email, password | 200 user, token | none | 401 wrong password | tests/api/api.spec.js: API-01 | API-01 |
| IF-02 | Register | POST /users | names, email, password | 201 user, token | none | used email | tests/api/api.spec.js: API-07 | API-07 |
| IF-03 | Log out | POST /users/logout | - | 200 | Bearer | 401 | tests/api/api.spec.js: API-02 | API-02 |
| IF-04 | Delete user | DELETE /users/me | - | 200 | Bearer | 401 | tests/api/api.spec.js: API-06 | API-06 |
| IF-05 | Add contact | POST /contacts | contact fields | 201 contact | Bearer | 400 invalid, 401 | tests/api/api.spec.js: API-03 | API-03 |
| IF-06 | List contacts | GET /contacts | - | 200 array | Bearer | 401 | tests/api/api.spec.js: API-04 | API-04 |
| IF-07 | Get contact | GET /contacts/{id} | id | 200 contact | Bearer | 404 | tests/api/api.spec.js: API-05 | API-05 |
| IF-08 | Replace contact | PUT /contacts/{id} | contact fields | 200 contact | Bearer | 400, 404 verify | tests/api/api.spec.js: API-08 | API-08 |
| IF-09 | Patch contact | PATCH /contacts/{id} | changed fields | 200 contact | Bearer | 400, 404 verify | tests/api/api.spec.js: API-09 | API-09 |
| IF-10 | Delete contact | DELETE /contacts/{id} | id | 200 | Bearer | 404 verify | tests/api/api.spec.js: API-10 | API-10 |
