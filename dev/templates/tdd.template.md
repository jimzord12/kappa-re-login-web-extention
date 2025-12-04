# TDD: [Feature/System Name]

**Author**: [Lead Engineer Name]
**Reviewers**: [Team Members]
**Status**: Draft | In Review | Approved
**Date**: [Date]
**Related PRD**: [Link]

## Overview

[2-3 sentence summary of what we're building technically]

## Goals

- [Technical goal 1]
- [Technical goal 2]

## Current State

[Brief description of existing system/architecture this touches]

## Proposed Solution

### Architecture

[Describe high-level architecture - diagrams welcome but optional]

**Components**:

- **[Component A]**: [Purpose and responsibilities]
- **[Component B]**: [Purpose and responsibilities]

### Technology Choices

- **Language/Framework**: [Choice] - [Why?]
- **Database**: [Choice] - [Why?]
- **External Services**: [List any third-party APIs/services]

### Data Model

```ts
// Key interfaces/types
interface Entity {
  id: string;
  // ... fields
}
```

### API Design

```
// Key endpoints or function signatures
POST /api/resource
GET /api/resource/:id
```

## Implementation Plan

1. **Phase 1**: [What gets built first]
2. **Phase 2**: [What comes next]
3. **Phase 3**: [Final pieces]

## Security Considerations

- [Auth/authorization approach]
- [Data protection measures]
- [Known vulnerabilities we're addressing]

## Performance Considerations

- [Expected load/scale]
- [Caching strategy]
- [Query optimization notes]

## Testing Strategy

- **Unit Tests**: [What we'll unit test]
- **Integration Tests**: [What we'll integration test]
- **E2E Tests**: [Critical user flows to test]

## Monitoring & Observability

- [Key metrics to track]
- [Logging approach]
- [Error tracking]

## Risks & Open Questions

- **Risk**: [Risk 1] → **Mitigation**: [How we'll handle it]
- **Question**: [Technical question needing resolution]

## Alternatives Considered

- **[Alternative approach]**: [Why we didn't choose this]
