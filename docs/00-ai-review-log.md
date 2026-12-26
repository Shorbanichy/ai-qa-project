# AI Review Log

Decision is Accepted, Changed or Rejected, always with a reason.

## SRS-R1
| # | Finding | Severity | Decision | Reason |
|---|---|---|---|---|
| 1 | Sign-up error message for empty fields is not defined | Medium | Accepted | Needed to test it |
| 2 | No password length rule | Medium | Changed | Rule needed, but the limit is unknown; added as open question |
| 3 | Future birthdate is not covered | Medium | Accepted | A birthdate cannot be in the future |
| 4 | No redirect rule after logout | Medium | Accepted | Logged-out users should see Login |
| 5 | NFR-01 wording 'quickly enough' is vague | Low | Accepted | A requirement must be measurable |
| 6 | FR-ADD-03/04 expect internal name firstName, against NFR-09 | Medium | Changed | Field must be identified; readability is covered by NFR-09 |
| 7 | No maximum name length | Low | Changed | Limit unknown; added as open question |
| 8 | Add a Forgot password requirement | Low | Rejected | The app has no such feature |
| 9 | Add Bangla language support | Low | Rejected | Outside the project scope |
| 10 | Raise Cancel and Return to P1 | Low | Rejected | The main journey works without them |

The AI proposed the findings and recommended decisions; the tester approved them.

## TC-R1
| # | Finding | Severity | Decision | Reason |
|---|---|---|---|---|
| 1 | Test data says 'as described' instead of real values | Medium | Accepted | A tester must be able to repeat the case |
| 2 | Steps such as 'Cancel or Return' are unclear | Low | Accepted | One action per case |
| 3 | No test for invalid phone | Medium | Accepted | Missing negative case |
| 4 | No test for a very long name | Medium | Accepted | Missing boundary case |
| 5 | No test for a name of spaces only | Medium | Accepted | Missing negative case |
| 6 | Cases marked Not run need manual execution | Medium | Accepted | Status must reflect real execution |
| 7 | No test for invalid email during edit | Medium | Accepted | Edit must validate too |
| 8 | Add a 1000-user load test | Low | Rejected | Out of scope and could harm the public app |
| 9 | Test on Internet Explorer | Low | Rejected | The browser is retired |
| 10 | Test every country name separately | Low | Rejected | Same behaviour, one value is enough |

Approved by the tester.

## DESIGN-R1
| # | Finding | Severity | Decision | Reason |
|---|---|---|---|---|
| 1 | Profile endpoints are missing from the architecture | Medium | Accepted | Not captured, marked verify |
| 2 | Session entity in ER model is assumed | Low | Accepted | Keep the verify tag |
| 3 | UI token storage is not described | Medium | Accepted | Check in DevTools |
| 4 | Logout does not protect pages in the UI | Medium | Accepted | Raised as DEF-03 |
| 5 | No error handling design for expired login | Medium | Accepted | Raised as DEF-04 |
| 6 | Add a caching layer to the design | Low | Rejected | No requirement asks for it |
| 7 | Add a message queue for contact saves | Low | Rejected | Not part of this app |
| 8 | Add an admin role to the ER model | Low | Rejected | The app has no admin |
| 9 | Interfaces list error codes that no test checks, such as 404 on update | Medium | Accepted | Kept as verify until tested |
| 10 | Framework ADR does not compare CI cost | Low | Rejected | The run takes only a few minutes |

Proposed by the AI, pending tester approval.

## STRATEGY-R1
| # | Finding | Severity | Decision | Reason |
|---|---|---|---|---|
| 1 | Accessibility risk has no test | Medium | Accepted | axe smoke test added |
| 2 | Data isolation is not listed as a top risk | High | Accepted | It exposes personal data |
| 3 | Exit criteria are not measurable | Medium | Changed | Rewritten with counts |
| 4 | Public database purge is not a risk | Medium | Accepted | Tests create their own data |
| 5 | Performance has no planned test | Medium | Changed | Recorded as not tested |
| 6 | Run all tests on five browsers | Low | Rejected | Three engines are enough |
| 7 | Automate every P3 requirement first | Low | Rejected | P1 comes first |
| 8 | Add penetration testing | Low | Rejected | No permission to attack a public app |
| 9 | Manual test cases have no owner or date | Low | Accepted | Needed to track them |
| 10 | Require 100% automation of all test cases | Low | Rejected | Some checks are better done manually |

Proposed by the AI, pending tester approval.
