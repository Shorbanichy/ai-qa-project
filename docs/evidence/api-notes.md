# API notes (copied parts of the Postman documentation)

Base URL: https://thinking-tester-contact-list.herokuapp.com
Auth: Authorization: Bearer <token>

- POST /contacts: contact fields as JSON; 201 returns _id, owner
- GET /contacts: 200, array
- GET /contacts/{id}: 200, one contact
- POST /users/login: email, password; 200 returns user, token
- POST /users/logout: 200, no body
- DELETE /users/me: 200, no body

Not captured [verify]: add user, get/update user, update and delete contact.
