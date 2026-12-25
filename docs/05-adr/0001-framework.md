# ADR 1: Test framework
Status: proposed by AI, to be approved by the tester.
| Option | For | Against |
|---|---|---|
| Playwright (JavaScript) | UI and API in one tool, three browsers, auto-wait | Browser download in CI |
| Cypress | Good debugging | Limited WebKit support |
| Selenium with pytest | Widely used | More setup and manual waits |
Choice: Playwright, because the project needs UI, API and three browsers.
