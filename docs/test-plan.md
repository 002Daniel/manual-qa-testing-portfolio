# Test Plan: Booking Demo

## Objective and scope

Validate the reservation form's client-side required fields, email format, future-date rule, allowed time slots, successful confirmation and duplicate prevention. This is a personal practice project, not a client system.

## Approach

Risk-based manual functional testing in current Chrome, Firefox and Edge, plus automated logic checks in Node.js. Test data uses only fictitious `.test` addresses. Out of scope: payments, persistence, security authentication and production load.

## Entry / exit criteria

Entry: local server starts and the browser can load the form. Exit: all smoke checks pass, no untriaged blocker, and each failed case has evidence or a bug report.

## Test cases

| ID | Scenario | Type | Expected result | Status |
|---|---|---|---|---|
| TC-01 | Load home page | Positive | Form and button render | Not run manually |
| TC-02 | Submit empty form | Negative | Four required messages | Not run manually |
| TC-03 | Omit name | Negative | Name message | Not run manually |
| TC-04 | Omit email | Negative | Email message | Not run manually |
| TC-05 | Omit date | Negative | Date message | Not run manually |
| TC-06 | Omit time | Negative | Time message | Not run manually |
| TC-07 | Invalid email | Negative | Format message | Not run manually |
| TC-08 | Valid future booking | Positive | Confirmation | Not run manually |
| TC-09 | Today's date | Boundary | Accepted | Not run manually |
| TC-10 | Yesterday | Boundary | Rejected | Not run manually |
| TC-11 | Invalid calendar value | Negative | Rejected | Automated pass |
| TC-12 | 09:00 slot | Boundary | Accepted | Not run manually |
| TC-13 | 16:00 slot | Boundary | Accepted | Not run manually |
| TC-14 | 10:30 slot | Negative | Rejected | Automated pass |
| TC-15 | Exact duplicate | Negative | Duplicate message | Automated pass |
| TC-16 | Duplicate email different date | Positive | Accepted | Not run manually |
| TC-17 | Duplicate email different time | Positive | Accepted | Not run manually |
| TC-18 | Email case duplicate | Negative | Should reject | Seeded defect |
| TC-19 | Whitespace-only name | Negative | Rejected | Automated pass |
| TC-20 | Long name | Boundary | No client crash | Not run manually |
| TC-21 | Keyboard submit | Positive | Same validation | Not run manually |
| TC-22 | Status message announced | Accessibility | aria-live used | Inspected |
| TC-23 | Visible keyboard focus | Accessibility | Focus indicator | Inspected |
| TC-24 | Chrome latest | Compatibility | Core smoke passes | Pending environment |
| TC-25 | Firefox latest | Compatibility | Core smoke passes | Pending environment |

## Smoke checklist

- [ ] Page loads without console errors
- [ ] Empty submission is rejected
- [ ] Valid future reservation confirms
- [ ] Exact duplicate is rejected
- [ ] Keyboard focus is visible

## Regression set

Run TC-02, TC-07, TC-08, TC-10, TC-14, TC-15, TC-18 and the automated `npm test` suite after any form-validation change.
