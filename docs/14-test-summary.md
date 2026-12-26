# Test summary report (B11)
## Results
95 automated tests. Three full CI runs succeeded (run #4, run #5 twice). Two accessibility tests are expected failures for DEF-01.

## Coverage
All P1 functional and API requirements have test cases and a passing automated test (13-traceability.md). Performance NFRs were not tested.

## Open defects
DEF-01 image alt text (Medium), DEF-02 internal field paths (Low), DEF-03 page opens after logout (Low), DEF-04 "undefined" message (Medium), DEF-05 future birthdate (Medium). Details: 12-defect-summary.md.

## Risks
Public app that may be purged; several SRS items still marked [verify]; many manual test cases not run.

## Recommendation
Conditional GO for a practice release: no High severity defect and all P1 automated tests pass. Fix DEF-04 and DEF-05 first.

## Reflection: where the AI was wrong
1. CI used ubuntu-latest, where browser installation failed. Found in the run log; pinned ubuntu-24.04.
2. A table selector assumed column header roles. Found by failing tests in all three browsers.
3. The logout test checked a button, which was stricter than the SRS. Found in the failing log.
4. FR-ADD-03 expected the internal name firstName, against NFR-09. Found in review SRS-R1.
5. The SRS missed future birthdates. Found by manual testing (DEF-05).
6. The AI said uploaded files were in the right place, but they were in docs/docs. Found through a 404 page.
7. The AI first suggested forking the class project, which the brief forbids. Found on reading the brief.
