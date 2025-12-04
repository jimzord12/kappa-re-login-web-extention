# Bug Report: [Bug Title]

**Bug ID**: BUG-[Number]
**Reporter**: [Name]
**Assigned To**: [Developer Name or Unassigned]
**Status**: New | In Progress | In Review | Fixed | Closed | Reopened
**Severity**: Critical | High | Medium | Low
**Priority**: P0 | P1 | P2 | P3
**Date Reported**: [YYYY-MM-DD]
**Last Updated**: [YYYY-MM-DD]

---

## Summary

[One sentence describing the bug clearly and specifically]

**Example**: "Login button becomes unresponsive after 5 failed password attempts"

---

## Environment

### System Information

- **OS**: [Windows 11 / macOS 14.2 / Ubuntu 22.04]
- **Browser/Client**: [Chrome 120 / Firefox 121 / Mobile Safari / Postman / CLI]
- **Browser Version**: [Exact version number]
- **Application Version**: [Version number or commit hash]
- **Device**: [Desktop / Tablet / Mobile / Specific model]

### Configuration

- **Environment**: Development | Staging | Production
- **User Role**: [Admin / User / Guest]
- **Account Type**: [If applicable]

---

## Steps to Reproduce

Clear, numbered steps that anyone can follow:

1. [First action]
2. [Second action]
3. [Third action - where bug occurs]
4. [Any additional steps]

**Example**:

1. Navigate to https://app.example.com/login
2. Enter valid email: test@example.com
3. Click "Sign In" button
4. Observe the login spinner starts but never completes

---

## Expected Result

[What should happen]

**Example**: "User should be authenticated and redirected to the dashboard within 2-3 seconds"

---

## Actual Result

[What actually happens]

**Example**: "Login spinner continues indefinitely, user remains on login page after 10+ seconds, no error message displayed"

---

## Visual Evidence

### Screenshots

[Attach relevant screenshots showing the bug]

- Screenshot 1: [Description of what is shown]
- Screenshot 2: [Description of what is shown]

### Screen Recording

[Optional: Link to screen recording if complex interaction]

---

## Console Output & Logs

### Browser Console Errors

```
[Paste any JavaScript errors from browser console]

Example:
TypeError: Cannot read property 'response' of undefined
at authenticateUser (auth.service.ts:45:12)
at async LoginComponent.onSubmit (login.component.ts:23:5)
```

### Network Requests

[Describe any failed API calls]

```
POST /api/auth/login
Status: 500 Internal Server Error
Response: {"error": "Database connection timeout"}
```

### Server Logs

[Paste relevant server-side error logs if available]

```
[ERROR] 2025-12-03 14:30:22 - AuthService: Connection refused to database at localhost:5432
```

---

## Additional Context

### Frequency

- **Consistent**: Bug occurs every time
- **Intermittent**: Bug occurs sometimes (approximately \_\_% of the time)
- **One-time**: Bug occurred once, cannot reproduce reliably

### Impact

[Describe how this bug affects users or system functionality]

**Example**: "Users cannot log in to the application, blocking all access. Critical for production."

### Related Issues

- [Link to similar bugs or feature requests]
- [Related pull requests or commits]

### Workaround

[If available, describe any temporary workaround]

**Example**: "Users can clear browser cache and try again. Success rate: ~60%"

---

## Severity & Priority Definitions

### Severity (How serious is the bug?)

| Level        | Definition                                     | Example                                                |
| ------------ | ---------------------------------------------- | ------------------------------------------------------ |
| **Critical** | Blocks core functionality, prevents app usage  | Login completely broken, data loss                     |
| **High**     | Major feature doesn't work, significant impact | Payment processing fails, export feature broken        |
| **Medium**   | Feature partially works or has notable issues  | Pagination doesn't work on first page, UI misalignment |
| **Low**      | Minor cosmetic or edge-case issue              | Typo in error message, button color inconsistent       |

### Priority (When should it be fixed?)

| Level  | Timeframe            | Definition                                           |
| ------ | -------------------- | ---------------------------------------------------- |
| **P0** | Immediate (< 1 hour) | Production outage, security vulnerability, data loss |
| **P1** | Urgent (same day)    | Critical feature broken, blocking multiple users     |
| **P2** | High (next sprint)   | Important feature impacted, workaround exists        |
| **P3** | Normal (backlog)     | Minor issue, low impact, can be deferred             |

---

## Checklist for Reporter

- [ ] Title is clear and specific (not "App doesn't work")
- [ ] Environment details are complete
- [ ] Steps to reproduce are numbered and clear
- [ ] Expected vs actual results clearly described
- [ ] Severity and priority are set appropriately
- [ ] Screenshots or logs attached if applicable
- [ ] No duplicate of existing bug (search first)
- [ ] Related issues or PRs linked if known

---

## Checklist for Developer (Before Closing)

- [ ] Bug reproduced locally
- [ ] Root cause identified and documented
- [ ] Fix implemented and tested
- [ ] Unit tests added if needed
- [ ] Related code reviewed
- [ ] No regressions introduced
- [ ] Bug marked as "Fixed"
- [ ] Related PR linked
- [ ] Changelog updated if applicable

---

## Developer Notes

[Private notes for developer working on the bug - not visible to reporter]

### Investigation Findings

[What was discovered during investigation]

### Fix Details

[Technical details of the fix]

### PR Reference

[Link to pull request that fixes this bug]

Example: https://github.com/org/project/pull/345

---

## Resolution Summary (Post-Mortem)

**To be filled out by the developer after the fix is complete.**

### Root Cause Analysis

[A concise explanation of what the fundamental problem was. Go beyond the surface-level fix.]

**Example**: "The root cause was not just a missing null check. It was a failure in our API contract design, where the `/users/{id}` endpoint could return `null` instead of a 404 error for a non-existent user, violating RESTful principles. The frontend was not architected to handle this unexpected `null` response for a successful 200 OK status."

### Solution Implemented

[A clear description of how the problem was solved. Mention both the immediate fix and any preventative measures.]

**Example**:

1.  **Immediate Fix**: Added a null check in the `UserProfile` component to prevent the crash.
2.  **Systemic Fix**: Updated the backend `/users/{id}` endpoint to return a proper 404 Not Found error.
3.  **Client-Side Enhancement**: Wrapped the API call in the frontend service with a try/catch block that correctly handles non-2xx responses.

### Key Learnings & Takeaways

[What did we learn from this bug? Is there a pattern? What can we share with the team?]

- **Process Improvement**: Our code review checklist needs a specific item to "Verify API responses align with HTTP status codes."
- **Technical Knowledge**: Zod's `.optional()` is not the same as `.nullable()`. When an API can explicitly return `null`, we must use `.nullable()` in our schemas to catch these cases at the type level.
- **Architectural Insight**: We should consider implementing a global API error handler in our frontend client to standardize how 4xx and 5xx errors are processed, rather than handling them in each component.
- **Action Item**: Schedule a 15-minute tech talk to share the findings about Zod's `.nullable()` vs `.optional()` handling with the rest of the team. (Assigned to: [Developer Name])

---

## QA Verification

[To be filled by QA/reporter after fix]

- [ ] Bug no longer reproducible in staging
- [ ] No related regressions observed
- [ ] Approved for production release

**Verified By**: [Name]
**Verified Date**: [Date]

---

## Notes

[Any additional information relevant to the bug]
