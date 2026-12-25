# Test Execution Report

Environment: GitHub Actions, ubuntu-24.04, Node 20, Playwright 1.49.1 (Chromium, Firefox, WebKit). Suite: 95 tests.

## Three full runs on the same test code
| Run | Commit | Result |
|---|---|---|
| #4 | 36cc3f4 | Success |
| #5 attempt 1 | 6d11394 | Success |
| #5 attempt 2 | 6d11394 | Success |

## Earlier failed runs
| Run | Cause | Fix |
|---|---|---|
| #1 | Browser install failed on ubuntu-latest (26.04) | Pinned ubuntu-24.04 |
| #2 | Workflow file indentation | File replaced |
| #3, first attempt | Wrong login secret (401) | Secrets updated |
| #3, re-run | 85 passed; image-alt defect, wrong table selector, logout test stricter than SRS | DEF-01 marked as known; two tests corrected |

## Flaky tests
No run failed. Retries are set to 1, so the logs still need to be checked for tests reported as "flaky". [verify]

## Quarantined
"NFR-08 images have alt text" (2 tests) is marked test.fail because of DEF-01.

## Result per SRS ID
| SRS ID | Status |
|---|---|
| FR-AUTH-01 | Pass |
| FR-AUTH-02 | Pass |
| FR-AUTH-03 | Pass |
| FR-AUTH-04 | Pass |
| FR-AUTH-05 | Pass |
| FR-AUTH-06 | Pass |
| FR-AUTH-07 | Pass |
| FR-AUTH-08 | Pass |
| FR-AUTH-09 | Pass |
| FR-AUTH-10 | Pass |
| FR-ADD-01 | Pass |
| FR-ADD-02 | Pass |
| FR-ADD-03 | Pass |
| FR-ADD-04 | Pass |
| FR-ADD-05 | Pass |
| FR-ADD-06 | Pass |
| FR-ADD-07 | Pass |
| FR-ADD-08 | Pass |
| FR-ADD-09 | Pass |
| FR-VIEW-01 | Pass |
| FR-VIEW-02 | Pass |
| FR-VIEW-03 | Pass |
| FR-VIEW-04 | Pass |
| FR-EDIT-01 | Pass |
| FR-EDIT-02 | Pass |
| FR-EDIT-03 | Pass |
| FR-EDIT-04 | Pass |
| FR-EDIT-05 | Pass |
| API-01 | Pass |
| API-02 | Pass |
| API-03 | Pass |
| API-04 | Pass |
| API-05 | Pass |
| API-06 | Pass |
| API-07 | Pass |
| API-08 | Pass |
| API-09 | Pass |
| API-10 | Pass |
| NFR-01 | Not run |
| NFR-02 | Not run |
| NFR-03 | Not run |
| NFR-04 | Not run |
| NFR-05 | Pass |
| NFR-06 | Pass |
| NFR-07 | Pass |
| NFR-08 | Fail (known) |
| NFR-09 | Fail |
| NFR-10 | Not run |
