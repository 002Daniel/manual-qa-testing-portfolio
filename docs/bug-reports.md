# Bug Reports

## BUG-001: Case-variant email bypasses duplicate prevention

- **Classification:** seeded defect, deliberately retained for testing practice
- **Severity:** Medium
- **Priority:** High
- **Precondition:** create a reservation for `daniel@example.test`, date `2099-01-10`, time `09:00`.
- **Steps:** submit the same date and time using `DANIEL@example.test`.
- **Expected:** the reservation is rejected because email identity should be case-insensitive.
- **Actual:** confirmation is displayed.
- **Reproducibility:** Always; covered by the final automated test in `tests/booking.test.mjs`.
- **Suggested fix:** normalize email with `trim().toLowerCase()` before comparing and storing it.
