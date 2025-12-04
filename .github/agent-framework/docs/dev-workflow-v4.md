# Development Workflow Guide

## Purpose

This guide explains how to use our documentation system to manage software development projects from concept to delivery. It defines when to create each document type and the order of operations for our 8-10 person development team [web:64][web:70].

## Workflow Phases

### Phase 1: Product Definition & Planning

**When**: At the start of a new project or major initiative
**Who**: Product Manager/Owner, Tech Lead, Key Stakeholders

**Steps**:

1. **Create PRD (Product Requirements Document)**

   - Document the problem statement and why we're building this
   - Define target users and their needs
   - List core features for MVP
   - Set success metrics and timeline
   - Status: Draft → In Review → Approved

2. **Review & Alignment**
   - Share PRD with entire team for feedback
   - Conduct kickoff meeting to ensure shared understanding
   - Get stakeholder sign-off before proceeding

**Output**: Approved PRD that answers "What are we building?" and "Why?"

---

### Phase 2: Technical Architecture & Design

**When**: After PRD approval, before feature breakdown
**Who**: Tech Lead, Senior Engineers, Architect (if applicable)

**Steps**:

1. **Create TDD (Technical Design Document)**

   - Design high-level architecture
   - Choose technology stack with justification
   - Define data models and API contracts
   - Identify technical risks and mitigation strategies
   - Outline implementation phases
   - Status: Draft → In Review → Approved

2. **Create ADRs (Architecture Decision Records)**

   - Document each significant architectural decision separately
   - For example: "ADR-001: Choosing PostgreSQL over MongoDB"
   - Each ADR is immutable once accepted
   - ADRs created throughout the project as decisions arise

3. **Technical Review**
   - Conduct architecture review session with team
   - Address open questions and risks
   - Get team consensus on technical approach

**Output**: Approved TDD and initial ADRs that answer "How will we build this technically?"

---

### Phase 3: Feature Decomposition

**When**: After TDD approval, before sprint planning
**Who**: Product Manager, Tech Lead, Development Team

**Steps**:

1. **Break Down PRD into Features**

   - Identify distinct features from the PRD
   - Each feature should be independently valuable
   - Aim for features that can be completed in 1-3 sprints

2. **Create FRD (Feature Requirements Document) for Each Feature**

   - Write detailed functional requirements
   - Define user flows and acceptance criteria
   - Document edge cases
   - Include technical notes from TDD
   - Specify non-functional requirements (performance, security)

3. **Prioritize Features**
   - Order features by business value and dependencies
   - Create feature backlog
   - Identify which features are in MVP vs. future releases

**Output**: Multiple FRDs, one per feature, that answer "What does this feature do?", "Why is it needed?", and "How should it behave?"

---

### Phase 4: Task Breakdown & Sprint Planning

**When**: During sprint planning or feature kickoff
**Who**: Development Team, Scrum Master/Project Manager

**Steps**:

1. **Select Feature(s) for Upcoming Sprint**

   - Choose FRDs to work on based on priority and capacity
   - Ensure dependencies are satisfied

2. **Break Each Feature into Tasks**

   - Create Task Documents for each implementation piece
   - Each task should be completable by one developer in 1-4 days
   - Assign clear acceptance criteria and definition of done

3. **Break Tasks into Sub-Tasks**

   - Decompose complex tasks into smaller sub-tasks
   - Assign sub-tasks to specific developers
   - Document dependencies between tasks

4. **Estimate & Commit**
   - Team estimates effort for each task (story points or hours)
   - Commit to sprint scope based on team velocity

**Output**: Sprint backlog with detailed Task Documents ready for development

---

### Phase 5: Implementation & Code Review

**When**: During sprint execution
**Who**: Developers, Code Reviewers

**Steps**:

1. **Pick Up Task**

   - Developer selects task from sprint backlog
   - Updates task status to "In Progress"
   - Creates feature branch from main

2. **Implement**

   - Write code following SOLID, KISS, YAGNI, DRY principles
   - Adhere to TypeScript best practices
   - Write unit tests as you go (TDD if applicable)
   - Update task time log regularly

3. **Self-Review**

   - Run through Code Review Checklist personally
   - Ensure all acceptance criteria are met
   - Verify tests pass locally

4. **Submit Pull Request**

   - Reference task number in PR title/description
   - Provide context for reviewers
   - Mark task as "In Review"

5. **Code Review**

   - Reviewer uses Code Review Checklist
   - Provides constructive feedback
   - Ensures quality, security, and maintainability standards

6. **Address Feedback & Merge**
   - Developer addresses review comments
   - Gets approval from reviewer(s)
   - Merges to main branch
   - Marks task as "Done"

**Output**: High-quality code merged to main branch

---

### Phase 6: Documentation & Knowledge Sharing

**When**: Throughout development and at major milestones
**Who**: Entire Team

**Steps**:

1. **Update ADRs**

   - Create new ADR if architectural decisions change
   - Mark old ADRs as deprecated/superseded if needed

2. **Update TDD**

   - Keep TDD current as implementation details evolve
   - Document deviations from original design with rationale

3. **Knowledge Sharing**
   - Demo completed features in sprint reviews
   - Update team wiki or internal docs
   - Share learnings in retrospectives

**Output**: Living documentation that reflects current system state

---

## Document Lifecycle Summary

```
PROJECT START
↓
Create PRD → Approve​
↓
Create TDD → Approve​
↓
[2a] Create ADRs (as needed)
↓
Break into Features → Create FRDs​
↓
Sprint Planning → Create Tasks​
↓
[4a] Break Tasks into Sub-Tasks
↓
Implementation → Code Review​
↓
Update Docs (ongoing)​
↓
FEATURE COMPLETE → Return to for next feature​
```

---

## Key Principles

### Start with Why

Always begin with the PRD to establish the business case before diving into technical details [web:64].

### Document Decisions, Not Just Code

Use ADRs to capture the "why" behind architectural choices. Future developers will thank you [web:21][web:45].

### Keep Documents Living

Documentation should evolve with the codebase. Update TDDs and FRDs when requirements or implementations change [web:29].

### Right-Size Documentation

For a team of 8-10, avoid enterprise bloat. Focus on essential information that aids decision-making and onboarding [web:43].

### Single Source of Truth

Each document type serves a specific purpose. Avoid duplicating information across documents—link instead [web:7].

### Review Before Building

Never skip straight to coding. Proper planning via PRD/TDD/FRD prevents costly rework [web:64][web:70].

---

## When to Create Each Document

| Document    | When                                | Frequency                           | Owner                |
| ----------- | ----------------------------------- | ----------------------------------- | -------------------- |
| PRD         | Start of new project/initiative     | Once per project                    | PM/Product Owner     |
| TDD         | After PRD approval                  | Once per project, updated as needed | Tech Lead            |
| ADR         | When making architectural decisions | As needed throughout project        | Tech Lead/Senior Dev |
| FRD         | After TDD, during feature planning  | Once per feature                    | PM + Tech Lead       |
| Task        | During sprint planning              | Multiple per feature                | Dev Team             |
| Code Review | For every PR                        | Per pull request                    | Reviewer             |

---

## Common Pitfalls to Avoid

❌ **Skipping PRD and jumping straight to coding** - Leads to building the wrong thing
❌ **Creating TDD without PRD** - Technical design without business context
❌ **Starting tasks before FRD is complete** - Developers lack clear requirements
❌ **Not creating ADRs for significant decisions** - Lost context over time
❌ **Outdated documentation** - Documents that don't reflect reality are worse than no docs
❌ **Over-documenting** - Spending more time on docs than code is counterproductive

---

## Questions?

If you're unsure which document to create or when, ask:

- **"What problem are we solving?"** → PRD
- **"How do we build this technically?"** → TDD
- **"Why did we choose this approach?"** → ADR
- **"What should this feature do exactly?"** → FRD
- **"What specific work needs to be done?"** → Task
- **"Is this code ready to merge?"** → Code Review Checklist
