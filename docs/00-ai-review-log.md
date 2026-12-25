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
