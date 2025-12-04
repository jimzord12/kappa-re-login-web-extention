# Code Review Checklist

**PR**: [Link]
**Author**: [Name]
**Reviewer**: [Name]
**Date**: [Date]

## Functionality

- [ ] Code fulfills requirements/acceptance criteria
- [ ] Edge cases are handled
- [ ] Error conditions are handled gracefully
- [ ] No obvious bugs or logic errors

## Code Quality

- [ ] Follows SOLID principles where appropriate
- [ ] Functions/methods have single responsibility
- [ ] Code is DRY (no unnecessary duplication)
- [ ] Proper separation of concerns
- [ ] Naming is clear and descriptive
- [ ] Comments explain "why", not "what"

## TypeScript Specific

- [ ] Proper type annotations (no `any` without justification)
- [ ] Interfaces/types are well-defined
- [ ] Null/undefined handled safely
- [ ] Enums used where appropriate

## Testing

- [ ] Unit tests added/updated
- [ ] Tests cover edge cases
- [ ] Tests are meaningful (not just for coverage)
- [ ] Integration tests added if needed

## Performance

- [ ] No obvious performance issues (N+1 queries, inefficient loops)
- [ ] Database queries are optimized
- [ ] Appropriate use of async/await
- [ ] Memory leaks prevented

## Security

- [ ] Input validation present
- [ ] SQL injection prevented (using parameterized queries)
- [ ] XSS prevention implemented
- [ ] Authentication/authorization checked
- [ ] Sensitive data not logged
- [ ] Dependencies are up to date

## Maintainability

- [ ] Code is easy to understand
- [ ] Complex logic is documented
- [ ] No magic numbers/strings
- [ ] Configuration externalized
- [ ] Follows team conventions

## Architecture

- [ ] Follows Law of Demeter
- [ ] Doesn't violate existing architecture patterns
- [ ] ADRs followed or new ADR created if needed

## Documentation

- [ ] README updated if needed
- [ ] API documentation updated
- [ ] Inline documentation for complex logic

## Final Checks

- [ ] No console.logs or debugging code
- [ ] All linter warnings addressed
- [ ] Build passes
- [ ] Tests pass locally
