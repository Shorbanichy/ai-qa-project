# Requirements Traceability Matrix

Status is for the automated test in GitHub Actions run #4. Test cases marked Not run are in 10-test-cases.csv.

| Requirement | Priority | Scenario | Test cases | Automated test | Status | Defect |
|---|---|---|---|---|---|---|
| FR-AUTH-01 | P1 | 09-acceptance/auth.feature | TC-001 | tests/ui/auth.spec.js | Pass | - |
| FR-AUTH-02 | P1 | 09-acceptance/auth.feature | TC-002 | tests/ui/auth.spec.js | Pass | - |
| FR-AUTH-03 | P1 | 09-acceptance/auth.feature | TC-003 | tests/ui/auth.spec.js | Pass | - |
| FR-AUTH-04 | P1 | 09-acceptance/auth.feature | TC-004 | tests/ui/auth.spec.js | Pass | - |
| FR-AUTH-05 | P3 | - | TC-005 | tests/ui/auth.spec.js | Pass | - |
| FR-AUTH-06 | P2 | 09-acceptance/auth.feature | TC-006 | tests/ui/auth.spec.js | Pass | - |
| FR-AUTH-07 | P1 | 09-acceptance/auth.feature | TC-007, TC-057 | tests/ui/auth.spec.js | Pass | - |
| FR-AUTH-08 | P1 | 09-acceptance/auth.feature | TC-008, TC-053, TC-054, TC-055, TC-056 | tests/ui/auth.spec.js | Pass | - |
| FR-AUTH-09 | P1 | 09-acceptance/auth.feature | TC-009, TC-058 | tests/ui/auth.spec.js | Pass | - |
| FR-AUTH-10 | P1 | 09-acceptance/auth.feature | TC-010, TC-059 | tests/ui/auth.spec.js | Pass | - |
| FR-AUTH-11 | P2 | 09-acceptance/auth.feature | TC-063 | manual | Fail | DEF-03 |
| FR-ADD-01 | P1 | 09-acceptance/add.feature | TC-011 | tests/ui/contacts.spec.js | Pass | - |
| FR-ADD-02 | P1 | 09-acceptance/add.feature | TC-012 | tests/ui/contacts.spec.js | Pass | - |
| FR-ADD-03 | P1 | 09-acceptance/add.feature | TC-013 | tests/ui/contacts.spec.js | Pass | DEF-02 |
| FR-ADD-04 | P1 | 09-acceptance/add.feature | TC-014 | tests/ui/contacts.spec.js | Pass | DEF-02 |
| FR-ADD-05 | P2 | 09-acceptance/add.feature | TC-015 | tests/ui/contacts.spec.js | Pass | - |
| FR-ADD-06 | P2 | 09-acceptance/add.feature | TC-016, TC-039, TC-040, TC-041, TC-042, TC-046, TC-047, TC-048, TC-049, TC-050, TC-051, TC-052 | tests/ui/contacts.spec.js | Pass | - |
| FR-ADD-07 | P2 | 09-acceptance/add.feature | TC-017 | tests/ui/contacts.spec.js | Pass | - |
| FR-ADD-08 | P2 | 09-acceptance/add.feature | TC-018, TC-043, TC-044, TC-045 | tests/ui/contacts.spec.js | Pass | - |
| FR-ADD-09 | P3 | - | TC-019 | tests/ui/contacts.spec.js | Pass | - |
| FR-ADD-10 | P2 | 09-acceptance/add.feature | TC-064 | manual | Fail | DEF-05 |
| FR-VIEW-01 | P1 | 09-acceptance/view.feature | TC-020 | tests/ui/contacts.spec.js | Pass | - |
| FR-VIEW-02 | P1 | 09-acceptance/view.feature | TC-021 | tests/api/api.spec.js | Pass | - |
| FR-VIEW-03 | P1 | 09-acceptance/view.feature | TC-022 | tests/ui/contacts.spec.js | Pass | - |
| FR-VIEW-04 | P3 | - | TC-023 | tests/ui/contacts.spec.js | Pass | - |
| FR-EDIT-01 | P1 | 09-acceptance/edit.feature | TC-024 | tests/ui/contacts.spec.js | Pass | - |
| FR-EDIT-02 | P2 | 09-acceptance/edit.feature | TC-025 | tests/ui/contacts.spec.js | Pass | - |
| FR-EDIT-03 | P1 | 09-acceptance/edit.feature | TC-026 | tests/ui/contacts.spec.js | Pass | - |
| FR-EDIT-04 | P1 | 09-acceptance/edit.feature | TC-027, TC-061 | tests/ui/contacts.spec.js | Pass | - |
| FR-EDIT-05 | P2 | 09-acceptance/edit.feature | TC-028, TC-060 | tests/ui/contacts.spec.js | Pass | - |
| API-01 | P1 | 09-acceptance/api.feature | TC-029 | tests/api/api.spec.js | Pass | - |
| API-02 | P1 | 09-acceptance/api.feature | TC-030 | tests/api/api.spec.js | Pass | - |
| API-03 | P1 | 09-acceptance/api.feature | TC-031 | tests/api/api.spec.js | Pass | - |
| API-04 | P1 | 09-acceptance/api.feature | TC-032 | tests/api/api.spec.js | Pass | - |
| API-05 | P1 | 09-acceptance/api.feature | TC-033 | tests/api/api.spec.js | Pass | - |
| API-06 | P2 | 09-acceptance/api.feature | TC-034 | tests/api/api.spec.js | Pass | - |
| API-07 | P1 | 09-acceptance/api.feature | TC-035 | tests/api/api.spec.js | Pass | - |
| API-08 | P2 | 09-acceptance/api.feature | TC-036 | tests/api/api.spec.js | Pass | - |
| API-09 | P2 | 09-acceptance/api.feature | TC-037 | tests/api/api.spec.js | Pass | - |
| API-10 | P1 | 09-acceptance/api.feature | TC-038, TC-062 | tests/api/api.spec.js | Pass | - |

P1 coverage: 25 of 25 P1 functional and API requirements have test cases and an automated test.

## Non-functional
| ID | Automated | Status | Defect |
|---|---|---|---|
| NFR-01 | - | Not run | - |
| NFR-02 | - | Not run | - |
| NFR-03 | - | Not run | - |
| NFR-04 | - | Not run | - |
| NFR-05 | tests/api/api.spec.js (login only) | Pass | - |
| NFR-06 | tests/api/api.spec.js | Pass | - |
| NFR-07 | P1 UI on 3 browsers | Pass | - |
| NFR-08 | tests/ui/a11y.spec.js | Fail (known) | DEF-01 |
| NFR-09 | manual | Fail | DEF-02, DEF-04 |
| NFR-10 | - | Not run | - |
