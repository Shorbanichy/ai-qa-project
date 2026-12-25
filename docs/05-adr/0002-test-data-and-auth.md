# ADR 2: Test data and authentication
Status: proposed by AI, to be approved by the tester.
Options: fixed shared data; data created through the API per test; a new user per test.
Choice: one test account whose credentials come from .env or GitHub Secrets, UI login once and saved state, contacts created through the API and removed after the test, temporary users for isolation and logout tests.
