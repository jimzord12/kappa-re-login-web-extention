# Bug Report: User Cannot Complete Checkout After Adding Promo Code

**Bug ID**: BUG-047
**Reporter**: Sarah Chen (QA Team)
**Assigned To**: Alex Rodriguez
**Status**: In Progress
**Severity**: High
**Priority**: P1
**Date Reported**: 2025-12-02
**Last Updated**: 2025-12-03

---

## Summary

Checkout process fails with 500 error when user applies a promotional code with special characters in the code field.

---

## Environment

### System Information

- **OS**: Windows 11 Pro (Build 22621)
- **Browser/Client**: Google Chrome
- **Browser Version**: 120.0.6099.109
- **Application Version**: v2.3.1 (commit: a8f3d92)
- **Device**: Desktop (Dell XPS 15)

### Configuration

- **Environment**: Staging
- **User Role**: Standard Customer
- **Account Type**: Registered User (Premium tier)

---

## Steps to Reproduce

1. Navigate to https://staging.shop.example.com
2. Log in with test account: test.user@example.com / TestPass123!
3. Add any product to cart (tested with Product SKU: ABC-123)
4. Click "Proceed to Checkout"
5. Fill in shipping information with valid data
6. In the "Promo Code" field, enter: WELCOME-2025!
7. Click "Apply Code" button
8. Observe the error

---

## Expected Result

The promotional code should be validated and applied to the order total. A success message "Promo code WELCOME-2025! applied successfully. You saved $10.00" should appear below the promo code field, and the order total should be updated to reflect the discount.

---

## Actual Result

Instead of applying the code, the application displays a generic error message: "Something went wrong. Please try again later." The checkout page becomes partially unresponsive - the "Place Order" button is grayed out and cannot be clicked. The user is stuck and cannot complete the purchase.

---

## Visual Evidence

### Screenshots

- Screenshot 1: Shows the promo code field with "WELCOME-2025!" entered
- Screenshot 2: Shows the error message displayed after clicking "Apply Code"
- Screenshot 3: Shows the Network tab with 500 error response

### Screen Recording

Link: https://drive.example.com/bug-reports/BUG-047-checkout-failure.mp4

---

## Console Output & Logs

### Browser Console Errors

```
POST https://staging.shop.example.com/api/checkout/apply-promo 500 (Internal Server Error)
Error: Request failed with status code 500
at createError (axios.js:16:15)
at settle (axios.js:17:12)
at CheckoutService.applyPromoCode (checkout.service.ts:142:8)

Uncaught (in promise) TypeError: Cannot read property 'discountAmount' of undefined
at PromoCodeComponent.handleResponse (promo-code.component.ts:89:24)
```

### Network Requests

```
POST /api/checkout/apply-promo
Status: 500 Internal Server Error
Request Payload:
{
"userId": "user_12345",
"cartId": "cart_abc789",
"promoCode": "WELCOME-2025!"
}

Response:
{
"error": "Internal server error",
"message": "Invalid character in promo code validation",
"timestamp": "2025-12-02T14:23:17Z"
}
```

### Server Logs

```
[ERROR] 2025-12-02 14:23:17 - PromoCodeService: Validation failed for code 'WELCOME-2025!'
at validatePromoCode (promo-code.service.ts:67)
Caused by: RegexException: Unescaped special character '!' in pattern
Stack trace:
at RegExp.test (native)
at PromoCodeService.isValidFormat (promo-code.service.ts:45)

```

---

## Additional Context

### Frequency

- **Consistent**: Bug occurs 100% of the time with promo codes containing special characters (!, @, #, %)
- Tested with multiple codes: "SAVE-10!" (fails), "HOLIDAY@2025" (fails), "NEWUSER" (works)
- Does not occur with alphanumeric-only codes

### Impact

This is a high-severity issue affecting customer purchases during the holiday promotion campaign. Based on analytics, approximately 15% of customers use promo codes, and 30% of active codes contain special characters. This could result in significant lost revenue and poor customer experience.

Affected customers are abandoning carts and contacting support, increasing support ticket volume by 40% since the v2.3.1 deployment.

### Related Issues

- Related to PR #456: "Add promo code validation" (merged Dec 1)
- Possibly related to BUG-042: "Input sanitization too strict on email fields"
- Feature request FR-089: "Support for emoji in promo codes" (deferred)

### Workaround

**Temporary solution**: Customer support can manually apply the discount code to orders via the admin panel after checkout fails. This requires customers to contact support, which adds friction.

**Alternative**: Advise customers to use alternative promo codes without special characters (e.g., "WELCOME2025" instead of "WELCOME-2025!"), but this undermines the current marketing campaign.

---

## Severity & Priority Definitions

### Severity: High

This bug blocks a key e-commerce feature (checkout with promo code) during a major sales campaign. It affects multiple users and directly impacts revenue.

### Priority: P1 (Urgent - same day)

Needs immediate fix because:

1. Holiday promotion is currently running
2. Customer complaints are increasing
3. Revenue impact is measurable
4. Support team is overwhelmed with manual workarounds

---

## Checklist for Reporter

- [x] Title is clear and specific
- [x] Environment details are complete
- [x] Steps to reproduce are numbered and clear
- [x] Expected vs actual results clearly described
- [x] Severity and priority are set appropriately
- [x] Screenshots and logs attached
- [x] No duplicate of existing bug (searched for "promo code", "checkout", "special characters")
- [x] Related issues linked

---

## Developer Notes

### Investigation Findings

**Root Cause Identified** (2025-12-03 10:30 AM by Alex Rodriguez):

The issue is in `src/services/promo-code.service.ts` line 45. The regex pattern used to validate promo code format does not properly escape special characters. When a code contains `!`, `@`, or other regex metacharacters, the `RegExp.test()` throws an exception instead of returning false.

```
// Current problematic code:
isValidFormat(code: string): boolean {
const pattern = new RegExp(code); // BUG: treats code as regex pattern
return pattern.test(this.allowedPattern);
}

// Should be:
isValidFormat(code: string): boolean {
const pattern = /^[A-Z0-9-!@#%]+$/; // Define allowed characters
return pattern.test(code);
}
```

Additionally, the error handling in the API controller doesn't catch this exception properly, resulting in a 500 error instead of a 400 Bad Request with a user-friendly message.

### Fix Details

**Solution** (2025-12-03):

1. Fix the regex validation logic to define allowed characters instead of treating the input as a pattern
2. Add proper exception handling in the controller to return 400 status with clear error message
3. Add unit tests for promo codes with special characters
4. Add input validation on frontend to prevent submission of unsupported characters (graceful degradation)

**Estimated Time**: 2-3 hours
**Testing Requirements**:

- Unit tests for `PromoCodeService.isValidFormat()`
- Integration tests for `/api/checkout/apply-promo` endpoint
- E2E test for checkout flow with special character codes

### PR Reference

PR #478: "Fix promo code validation for special characters"
https://github.com/org/project/pull/478

**Changes**:

- `src/services/promo-code.service.ts` - Fixed regex validation
- `src/controllers/checkout.controller.ts` - Improved error handling
- `tests/unit/promo-code.service.spec.ts` - Added test cases
- `tests/e2e/checkout.spec.ts` - Added E2E test

---

## QA Verification

**Testing Completed** (2025-12-03 4:00 PM by Sarah Chen):

- [x] Bug no longer reproducible in staging environment
- [x] Tested with all previously failing codes: "WELCOME-2025!", "HOLIDAY@2025", "SAVE#10" - all work correctly
- [x] Verified error message is user-friendly when invalid characters are used
- [x] Tested in Chrome 120, Firefox 121, Safari 17 - all pass
- [x] No regressions observed in checkout flow
- [x] Performance not impacted (checkout still completes in <2s)
- [x] Approved for production release

**Verified By**: Sarah Chen
**Verified Date**: 2025-12-03

---

## Notes

This bug was introduced in PR #456 when the promo code validation was refactored. The original implementation didn't have this issue. A code review missed this because the logic change was subtle and unit tests didn't cover edge cases with special characters.

**Lesson learned**: Always include boundary and edge case testing for user input validation, especially with regex patterns.

**Follow-up**: Create task to audit all other input validation code for similar pattern misuse (TASK-234).
