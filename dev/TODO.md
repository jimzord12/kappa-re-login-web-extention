# Conventions

We must establish conventions for how we track the state of the project, including features, bugs, and tasks. This will help us maintain clarity and consistency as we develop the extension.

## Enumerations

We will define enumerations for various states and types within the project. This includes:

- **Feature Status**: Planned, In-Progress, Completed, On-Hold, Cancelled, Blocked
- **Named Entities**: Developers, Testers, Reviewers, Agents
- **Task Types**: Development, Testing, Documentation, Code Review
- **Priority Levels**: Low, Medium, High, Critical
- **Bug Severity**: Minor, Major, Critical
- **Work Entities**: Features, Bugs, Reviews, Tasks, Sub-Tasks

## IDs

Each entity (feature, bug, task, etc.) will have a unique identifier (ID) to facilitate tracking and referencing. The ID format will be as follows:

- **Epics**: E001, E002, ... | Example: E001-initial-release, E002-user-management
- **Features**: F001, F002, ... | Example: F001-user-authentication, F002-data-encryption
- **Bugs**: B001, B002, ... | Example: B001-login-error, B002-data-loss
- **Tasks**: T001, T002, ... | Example: T001-implement-login, T002-write-tests
- **Sub-Tasks**: ST001, ST002, ... | Example: ST001-design-login-ui, ST002-code-login-backend
- **Reviews**: R001, R002, ... | Example: R001-code-review-login, R002-security-audit
- **ADRs**: ADR001, ADR002, ... | Example: ADR001-database-choice, ADR002-api-design

## State Management

Whenever there is a need to have state, we will create a `status.ts` file in the relevant directory. This file will define the state of the entities within that scope using Zod schemas for validation.

## File Structure

### Work Entities: Project, Epics, Features, Tasks, Sub-Tasks, Bugs, Reviews, ADRs

> Sub-Tasks are optional and can created in the implementation plan file of the Task. They are NOT separately tracked in the file structure.

The project will be organized in a hierarchical structure to reflect the relationships between different work entities. The structure will be as follows:

```
dev/
├── epics/
│   ├── E001-initial-release/
│   │   ├── features/
│   │   │   ├── F001-user-auth/
│   │   │   │   ├── reviews/
│   │   │   │   │   ├── R001-T001-001.md
│   │   │   │   │   ├── R002-T001-002.md
│   │   │   │   │   ├── R003-T002-003.md
│   │   │   │   │   └── status.ts
│   │   │   │   ├── tasks/
│   │   │   │   │   ├── T001-implement-login.md
│   │   │   │   │   ├── T002-implement-logout.md
│   │   │   │   │   └── status.ts
│   │   │   │   └── status.ts
│   │   │   ├── F002-data-encryption/
│   │   │   │   ├── reviews/
│   │   │   │   │   ├── R004-T003-001.md
│   │   │   │   │   ├── R005-T004-001.md
│   │   │   │   │   └── status.ts
│   │   │   │   ├── tasks/
│   │   │   │   │   ├── T003-encrypt-data-at-rest.md
│   │   │   │   │   ├── T004-encrypt-data-in-transit.md
│   │   │   │   │   └── status.ts
│   │   │   │   └── status.ts
│   │   └── status.ts
├── bugs/
│   ├── B001-login-error.md
│   ├── B002-data-loss.md
│   └── status.ts
├── adrs/
│   ├── ADR001-database-choice.md
│   ├── ADR002-api-design.md
│   └── status.ts
└── status.ts
```

# Workflows

## Project State Management

There will be a `status.ts` under `dev/` that defines the overall state of the project using Zod schemas.

It should contain:

- Current active feature/bug/task/review being worked on
- Statistics on completed features, bugs, tasks, reviews

## Feature & Task Development

### Getting Current Work

How can a dev quickly pick up the current feature being worked on?

1. Check `project-state.ts` for the current active feature ID. (TODO: implement `getCurrentFeature(): Result<Feature, Error>` in `dev/scripts/get-project-info.ts`)
2. Locate the feature details in the `features/<feature-id>` directory using the ID. Each feature is responsible for its own tasks, bugs, and reviews, which are tracked in their respective subdirectories.
3. Read the `features/<feature-id>/status.ts` file to understand the current status, which Task is being worked on, and any blockers or dependencies. (TODO: implement `getFeatureStatus(feat: Feature): Result<FeatureStatus, Error>` in `dev/scripts/get-project-info.ts`). The `FeatureStatus` contains information about all the Tasks, thus also the current Task ID.
4. Now once again, we need to go one level deeper to find the current SubTask being worked on within the Task by accessing the `features/<feature-id>/tasks/<task-id>/status.ts`. (TODO: implement `getTaskStatus(task: Task): Result<TaskStatus, Error>` in `dev/scripts/get-project-info.ts`). The `TaskStatus` contains information about all the SubTasks, thus also the current SubTask ID.

> We can create a helper functions. For example, to get the current SubTask directly from the `project-state.ts` file, which will internally call the above functions to traverse down to the SubTask level. (TODO: implement `getCurrentSubTask(): Result<SubTask, Error>` in `dev/scripts/get-project-info.ts`)

We will maintain a centralized project state file (`project-state.ts`) that tracks the current state of all work entities. This file will be structured using Zod schemas to ensure data integrity and validation.

### Creating and Managing Tasks

1. I want to create a new Task under a Feature. How do I do that?
   1.1 Navigate to the `features/<feature-id>/tasks/` directory.
   1.2 Create a new Task file using the template provided in `dev/templates/task.template.md
1.3 Update the `features/<feature-id>/tasks/status.ts`to include the new Task. (TODO: implement`createTask(taskDetails: TaskCreate): Result<Task, Error>`)

## Bug Handling

1. I found a bug while working on a feature. What do I do?

1.1 Document the bug in the `dev/bugs/` directory with a unique ID and detailed description. Use the template provided in `dev/templates/bug.template.md`.
1.2 Create the bug object to `dev/bugs/status.ts`. (TODO: implement `createBug(bugDetails: BugCreate): Result<Bug, Error>`). You must fill the following fields:

- `title`: Short title of the bug
- `description`: Detailed description of the bug
- `severity`: Severity level of the bug
- `priority`: Priority level of the bug
- `reporter`: Your name or identifier
- `assignee`: Initially set to `null` (can be assigned later)
- `filePath`: Path to the bug file in the `dev/bugs/open/` directory
- `relatedTask`: Link to the related Task ID if applicable

2. I want to see all bugs related to a specific feature. How do I do that? (TODO: implement `getBugsForFeature(featureId: string): Result<Bug[], Error>`)

- Go here: `dev/bugs/status.ts` to see the list of all bugs. Each bug entry should reference the related feature ID if applicable.

3. I want to fix a bug and update the status of a bug. How do I do that?
   `updatedAt` field.
   3.1 Update: `status` field from `new or reopened` to `in_progress`, `assignee` field, `directory` field from `open` -> `in-progress`, `filePath` field, `updatedAt` field. (TODO: implement `updateBugStatus(bugId: string, newStatus: BugStatus): Result<void, Error>`)
   3.2 Move the bug file from `dev/bugs/open/` to `dev/bugs/in-progress/` when status changes to `in_progress`. (TODO: implement file move logic in `updateBugStatus` function)

4. I completed fixing a bug. How do I mark it as closed?

4.1 Update: `status`field from`in_progress`to`closed`, `directory`field from`in-progress`->`closed`, `filePath`field,`updatedAt` field. (TODO: implement`closeBug(bugId: string): Result<void, Error>`).
4.2 Move the bug file from `dev/bugs/in-progress/` to `dev/bugs/closed/` when status changes to `closed`. (TODO: implement file move logic in `closeBug` function)
4.3 Update the document by adding the "Resolution Summary (Post-Mortem)" section.
4.4 If you had to make noticable Architectural changes, document them in the `dev/architecture/` directory with a new entry.

## Review Management

A review MUST always be linked to a Task. Reviews are stored in the `reviews/` sub-directory of each Feature.

Conventions for review files:

- **File Naming**: Each review file should be named using the format `<review-id>-<task-id>-<sequence-number>.md`. For example, `R001-T001-001.md` for the first review of Task T001. If Coder requires multiple reviews for the same Task, increment the sequence number accordingly (e.g., R001-T001-002.md for the second review of Task T001).

### Creating a Review

1. To create a new review for a Task, navigate to the `features/<feature-id>/reviews/` directory.
2. Create a new review file using this template: `dev/templates/review.template.md` and the naming convention mentioned above.
3. Create a Review object to represent that file. (TODO: implement `createReview(reviewDetails: ReviewCreate): Result<Review, Error>` in `dev/epics/scripts/create-work-info.ts`)

## ADRs Management

## TODO List

### Workflows

- [ ] Write a Feature Development workflow document.
- [ ] Write a Bug Handling workflow document.
- [ ] Write a Task Management workflow document.
- [ ] Write a Review Process workflow document.

### scripts

#### get-project-info.ts

- [] Implement `getCurrentFeature(): Result<Feature, Error>`
- [] Implement `getFeatureStatus(feat: Result<Feature, Error>): Result<FeatureStatus, Error>`
- [] Implement `getTaskStatus(task: Result<Task, Error>): Result<TaskStatus, Error>`
- [] Implement `getCurrentSubTask(): Result<SubTask, Error>`
- [] Implement helper function: `getCurrentWorkEntity<T>(entityType: string): Result<T, Error>` that can return the current work entity of any type (Feature, Bug, Task, SubTask, Review) based on the provided entity type string.

```

```
