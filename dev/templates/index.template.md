# Documentation Templates Index

**Purpose**: This document helps AI assistants and team members quickly locate the appropriate documentation template for their needs [web:62][web:68].

**Last Updated**: [Date]

---

## Quick Template Selector

### I need to document...

**...what we're building and why** → [PRD Template](#prd-template)

**...how to build it technically** → [TDD Template](#tdd-template)

**...an architectural decision we made** → [ADR Template](#adr-template)

**...detailed requirements for a specific feature** → [FRD Template](#frd-template)

**...a specific development task** → [Task Template](#task-template)

**...code review standards** → [Code Review Checklist](#code-review-checklist)

**...how our development process works** → [Development Workflow Guide](#development-workflow-guide)

---

## Template Catalog

### PRD Template

**Full Name**: Product Requirements Document
**Purpose**: Defines what product/feature to build and why it matters
**When to Use**: Start of new project or major initiative
**Key Audience**: Product Manager, Stakeholders, Development Team
**File Location**: `/templates/prd-template.md`
**Keywords**: product requirements, business case, user stories, success metrics, MVP, goals

**Use this when**:

- Starting a new project
- Planning a major feature set
- Need to align stakeholders on vision
- Answering "what are we building?"

---

### TDD Template

**Full Name**: Technical Design Document
**Purpose**: Outlines technical architecture, implementation approach, and design decisions
**When to Use**: After PRD approval, before implementation begins
**Key Audience**: Tech Lead, Senior Engineers, Development Team
**File Location**: `/templates/tdd-template.md`
**Keywords**: technical design, architecture, implementation, system design, API design, data model, technology stack

**Use this when**:

- Designing system architecture
- Planning technical implementation
- Choosing technology stack
- Answering "how do we build this technically?"

---

### ADR Template

**Full Name**: Architecture Decision Record
**Purpose**: Documents significant architectural decisions with context and rationale
**When to Use**: Whenever making important architectural choices
**Key Audience**: Tech Lead, Senior Engineers, Future Developers
**File Location**: `/templates/adr-template.md`
**Keywords**: architecture decision, technical choice, decision rationale, alternatives considered, consequences

**Use this when**:

- Choosing between technology options (database, framework, library)
- Making architectural tradeoffs
- Establishing patterns or conventions
- Answering "why did we make this decision?"

**Note**: ADRs are immutable once accepted. Create new ADR to supersede old ones.

---

### FRD Template

**Full Name**: Feature Requirements Document
**Purpose**: Specifies detailed functional requirements for a single feature
**When to Use**: After TDD, during feature breakdown phase
**Key Audience**: Product Manager, Development Team, QA
**File Location**: `/templates/frd-template.md`
**Keywords**: feature requirements, functional requirements, user flow, acceptance criteria, edge cases, behavior specification

**Use this when**:

- Breaking down PRD into implementable features
- Defining specific feature behavior
- Creating detailed requirements for developers
- Answering "what should this feature do exactly?"

---

### Task Template

**Full Name**: Task Document
**Purpose**: Tracks individual development tasks with acceptance criteria and sub-tasks
**When to Use**: During sprint planning or feature kickoff
**Key Audience**: Developers, Project Manager
**File Location**: `/templates/task-template.md`
**Keywords**: task, sub-task, sprint, backlog, acceptance criteria, definition of done, implementation

**Use this when**:

- Breaking features into implementable work items
- Planning sprint backlog
- Tracking individual developer work
- Answering "what specific work needs to be done?"

---

### Code Review Checklist

**Full Name**: Code Review Checklist
**Purpose**: Ensures consistent code quality standards during pull request reviews
**When to Use**: For every pull request before merging
**Key Audience**: Code Reviewers, Developers
**File Location**: `/templates/code-review-checklist.md`
**Keywords**: code review, pull request, quality standards, SOLID principles, testing, security, TypeScript

**Use this when**:

- Reviewing a pull request
- Self-reviewing before submitting PR
- Ensuring code meets quality standards
- Answering "is this code ready to merge?"

---

### Development Workflow Guide

**Full Name**: Development Workflow Guide
**Purpose**: Explains how to use all templates and the order of development operations
**When to Use**: Reference throughout project lifecycle
**Key Audience**: Entire Development Team, New Team Members
**File Location**: `/guides/development-workflow.md`
**Keywords**: workflow, process, documentation order, development lifecycle, how to use templates

**Use this when**:

- Onboarding new team members
- Clarifying which document to create when
- Understanding the development process
- Answering "how do we work?"

---

## Document Creation Workflow

```
PRD (Product Requirements)
↓

TDD (Technical Design) + ADRs (Architecture Decisions)
↓

FRDs (Feature Requirements) - one per feature
↓

Tasks (Implementation Work) - multiple per feature
↓

Code Review (Quality Check) - per pull request
```

---

## Routing Logic for LLMs

### If user asks about...

**Business requirements, product vision, user stories**
→ Route to: PRD Template

**Technical architecture, system design, implementation approach**
→ Route to: TDD Template

**Why a technical decision was made, alternatives considered**
→ Route to: ADR Template

**Specific feature behavior, functional requirements, acceptance criteria**
→ Route to: FRD Template

**Individual work items, sprint tasks, sub-tasks**
→ Route to: Task Template

**Code quality, pull request review standards**
→ Route to: Code Review Checklist

**Process, workflow, when to create documents, how team works**
→ Route to: Development Workflow Guide

---

## Keyword Mapping

Use this mapping to route user queries to appropriate templates:

| Keywords                                                                                 | Route To           |
| ---------------------------------------------------------------------------------------- | ------------------ |
| product, business case, why build, user story, MVP, goals, metrics                       | **PRD**            |
| architecture, technical design, implementation, system design, API, database, tech stack | **TDD**            |
| decision, why chose, alternatives, tradeoffs, architectural choice                       | **ADR**            |
| feature, functional requirement, behavior, acceptance criteria, user flow                | **FRD**            |
| task, sprint, backlog, implementation work, sub-task, assignee                           | **Task**           |
| code review, pull request, quality, SOLID, testing, security                             | **Code Review**    |
| process, workflow, how to, when to create, team workflow                                 | **Workflow Guide** |

---

## Template Relationships

```
PRD (What & Why)
├── TDD (How - Technical)
│ └── ADR (Why - Specific Decisions)
└── FRD (What - Feature Detail)
└── Task (Implementation Unit)
└── Code Review (Quality Gate)
```

---

## Best Practices for LLM Usage

1. **Identify intent first**: Understand what the user wants to document before suggesting a template
2. **Suggest workflow**: If user is unsure, reference the Development Workflow Guide
3. **Recommend lightweight approach**: For team of 8-10 devs, avoid over-documentation
4. **Link related templates**: If creating FRD, mention it should reference PRD and TDD
5. **Maintain context**: ADRs are immutable; TDDs and FRDs are living documents
6. **Follow principles**: SOLID, KISS, YAGNI, DRY, SoC, Law of Demeter

---

## Contact

For questions about which template to use, consult the [Development Workflow Guide](#development-workflow-guide).
