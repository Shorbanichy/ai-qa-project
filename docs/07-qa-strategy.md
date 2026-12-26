# QA strategy v2 (A10)
## Risks (impact x likelihood, 1-3)
| Risk | Impact | Likelihood | Priority | SRS IDs |
|---|---|---|---|---|
| A user sees another user's contacts | 3 | 1 | P1 | FR-VIEW-02 |
| Login or sign-up fails | 3 | 2 | P1 | FR-AUTH-02, 07, 08 |
| Contacts are lost or saved wrongly | 3 | 2 | P1 | FR-ADD-02, FR-EDIT-01, 04 |
| Access continues after logout | 2 | 3 | P1 | FR-AUTH-09, 10, 11 |
| Invalid data is accepted | 2 | 3 | P2 | FR-ADD-06, 08, 10 |
| Unreadable errors | 1 | 3 | P3 | NFR-09 |
| Accessibility barriers | 2 | 3 | P2 | NFR-08 |

## Test mix
API tests for rules and isolation, UI tests for journeys, one end-to-end journey, axe smoke test, manual exploration.

## Entry criteria
App reachable, test account login returns 200, GitHub Secrets set.

## Exit criteria
100% of P1 requirements have a passing automated test; 3 successful full runs; 0 open High severity defects.

## Not tested
Performance (NFR-01 to 03), HTTPS check (NFR-04), persistence after new login (NFR-10).

Review findings: 00-ai-review-log.md (STRATEGY-R1).
