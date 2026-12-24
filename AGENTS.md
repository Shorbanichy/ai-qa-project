# Rules for the AI

## App
Contact List App: https://thinking-tester-contact-list.herokuapp.com (UI and REST API).
API documentation is Postman; our notes are in docs/evidence/api-notes.md.

## Stack
Playwright Test with JavaScript, Page Object Model (src/pages), API client (src/api), fixtures (src/fixtures), tests in tests/ui and tests/api.

## Rules
- Never invent endpoints, fields or messages. If unsure, write [verify].
- Every requirement, test case, test and bug report cites an SRS ID (FR-, API-, NFR-).
- Secrets live only in .env. Never write a password or token in code, docs or prompts.
- Tests create their own data and clean it up. Use only our own account.
- Never weaken an assertion to make a test pass.
- The AI drafts, the human decides. Log decisions in docs/00-ai-review-log.md.
