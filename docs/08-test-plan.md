# Test Plan: Contact List App

## Scope
In: sign-up, login, logout, add, view, edit, delete contacts, REST API. Out: load testing, penetration testing, admin features.

## Approach and levels
Risk-based: P1 first. API tests for rules and data isolation, UI tests for user journeys, one end-to-end journey, axe accessibility smoke test, manual exploration.

## Environments
Public app at thinking-tester-contact-list.herokuapp.com. CI: ubuntu-24.04, Chromium, Firefox, WebKit.

## Schedule
2026-12-25: SRS, framework, automation, CI. 2026-12-26: execution, defects, reports, video.

## Roles
Tester (repo owner): exploration, review decisions, execution, defect reports. AI (Claude chat): drafts of documents and code.

## Risks and mitigations
| Risk | Mitigation |
|---|---|
| Database may be purged | Tests create their own data; recreate the test account |
| Shared public app may be slow or down | One worker, one retry, rerun later |
| Secrets leak | GitHub Secrets, traces off, test account only |
| Short schedule | P1 first; state what was not tested |

## Entry criteria
App reachable, test account works, secrets set.

## Exit criteria
All P1 requirements have a passing automated test, 3 successful full runs, no open High severity defect.

## Suspension criteria
Login fails for the test account, or the app is unreachable.

## Deliverables
SRS, test plan, acceptance scenarios, test cases, automated tests, execution report, defects, traceability, summary report.

## AI review of this plan
| # | Finding | Severity | Decision | Reason |
|---|---|---|---|---|
| 1 | Performance NFRs are in the SRS but no test is planned | Medium | Accepted | Listed as not tested |
| 2 | Only one role does review and testing | Low | Rejected | This is an individual project |
| 3 | No mobile viewport testing | Low | Rejected | Not required by the SRS |
| 4 | Exit criteria ignore P2 requirements | Medium | Accepted | P2 failures are reported as defects |
