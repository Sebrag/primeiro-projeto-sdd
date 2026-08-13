# Tasks: Simple To-Do List

**Input**: Design documents from `specs/001-simple-todo-list/`

**Branch**: `001-simple-todo-list` | **Date**: 2026-08-13

**Prerequisites**: plan.md (Design decisions documented), spec.md (5 user stories, 11 functional requirements), data-model.md (Task entity), contracts/ui-interactions.md (UI contract), research.md (Vanilla JS patterns), quickstart.md (Validation scenarios)

**Tests**: None (manual browser testing per plan.md; no automated test framework)

**Organization**: Tasks grouped by user story to enable independent implementation and browser testing of each story.

---

## Implementation Strategy

### MVP Scope (Minimal Viable Product)

**Phase 3 + Phase 4** complete the MVP:
- ✅ Users can add tasks (US1 + US2)
- ✅ Users can see the list
- ✅ Users can mark complete (US3)
- ✅ Users can delete (US4)
- ⏭️ Pending count (US5) is "nice-to-have" and can follow

**Total Tasks**: 24 tasks across 7 phases

**Parallel Opportunities**:
- Phase 1 (Setup): All 3 tasks can run in parallel (separate files)
- Phase 2 (Foundational): T005-T007 can run in parallel (different concerns)
- Phase 3 (US1 + US2): T010-T013 can run in parallel (models), T014 depends on models
- Phase 4 (US3): T015-T016 can run in parallel
- Phase 5 (US4): T017-T018 can run in parallel
- Phase 6 (US5): T019-T020 linear (simple feature)

**Browser Testing**: After each phase completion, use [quickstart.md](specs/001-simple-todo-list/quickstart.md) scenarios to validate

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the static file structure and basic HTML/CSS boilerplate

- [x] T001 Create index.html file at project root with basic HTML5 structure, input field (#task-input), button (#add-btn), list container (#task-list), counter (#pending-count)
- [x] T002 Create style.css file at project root with basic layout (flexbox), styling for list container, task items, delete buttons, and .completed class for strikethrough
- [x] T003 [P] Create script.js file at project root with module-level variables (tasks array, nextTaskId) and placeholder for functions

**Checkpoint**: Static files created, open index.html in browser shows input field, button, and empty list

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Implement core state management and rendering foundation that all user stories depend on

**⚠️ CRITICAL**: No user story features work until this phase is complete

- [x] T004 Implement renderUI() function in script.js that clears #task-list and rebuilds all task items from tasks array using createElement and appendChild
- [x] T005 [P] Implement addTask(taskText) function in script.js that: creates Task object with id/text/isCompleted/createdAt, pushes to tasks array, calls renderUI(), clears input field, refocuses input
- [x] T006 [P] Implement toggleTaskCompletion(taskId) function in script.js that finds task by ID and flips isCompleted flag, then calls renderUI()
- [x] T007 [P] Implement deleteTask(taskId) function in script.js that filters task from array and calls renderUI()
- [x] T008 Implement getPendingTaskCount() function in script.js that returns count of tasks where isCompleted === false
- [x] T009 Add event listener to #add-btn that calls addTask() with trimmed input value, validates non-empty, prevents empty task submission

**Checkpoint**: Core state management ready; renderUI() displays tasks correctly; event handlers attached to button

---

## Phase 3: User Story 1 & 2 (P1) - Add Task & View Task List 🎯 MVP Start

**Goal**: Users can type a task description and add it to the list by clicking button or pressing Enter; all added tasks display in order

**Independent Test**: 
1. Type "Buy groceries" and click Add → task appears in list with correct formatting
2. Type "Call mom" and press Enter → task appears in list, input clears
3. Add 3 tasks → all visible simultaneously in insertion order

### Implementation for User Story 1 & 2

- [x] T010 [P] [US1-US2] Create task DOM structure in renderUI(): `<li>` with task text, clickable area, and delete button for each task
- [x] T011 [P] [US1-US2] Add click handler to task text that calls toggleTaskCompletion() per Principle III (small, single-purpose function)
- [x] T012 [P] [US1-US2] Implement keypress listener on #task-input for Enter key that calls addTask() (reuse button click handler via event.key === 'Enter')
- [ ] T013 [US1-US2] Test in browser: add tasks via button, add tasks via Enter key, verify they appear in list in correct order, verify input clears after each add

**Checkpoint**: Users can add tasks and see them displayed; Enter key works; list maintains insertion order

---

## Phase 4: User Story 3 (P1) - Mark Task as Complete

**Goal**: Users can click on a task to toggle completion; completed tasks show strikethrough styling and appear visually distinct

**Independent Test**:
1. Add task, click it → strikethrough appears within 200ms
2. Click again → strikethrough removed, task returns to normal
3. Multiple tasks with mixed completion → completed and incomplete clearly visually different

### Implementation for User Story 3

- [x] T014 [P] [US3] In renderUI(), apply CSS class 'completed' to task `<li>` when task.isCompleted === true
- [x] T015 [P] [US3] Verify style.css has .completed class with text-decoration: line-through and opacity/color change for visual distinction
- [ ] T016 [US3] Test in browser: click task to toggle completion, verify strikethrough appears/disappears, verify style matches design, test toggle back to incomplete

**Checkpoint**: Task completion toggle works with visual feedback; CSS styling applied correctly per design

---

## Phase 5: User Story 4 (P1) - Remove a Task

**Goal**: Users can delete tasks via a delete button next to each task; deleted tasks are removed from list and state

**Independent Test**:
1. Add task "Fix bug #123" with delete button
2. Click delete → task disappears from list within 500ms
3. Add multiple tasks, delete one → others remain unchanged

### Implementation for User Story 4

- [x] T017 [P] [US4] In renderUI(), add delete button to each task `<li>` with click handler that calls deleteTask(taskId)
- [x] T018 [P] [US4] Implement event.stopPropagation() on delete button to prevent triggering task toggle handler
- [ ] T019 [US4] Test in browser: click delete on various tasks, verify correct task removed, verify other tasks unaffected, verify pending count updates if applicable

**Checkpoint**: Delete functionality works; correct tasks are removed; no side effects on other tasks

---

## Phase 6: User Story 5 (P2) - View Pending Task Count

**Goal**: Application displays the count of incomplete (pending) tasks; count updates whenever tasks are added, completed, or deleted

**Independent Test**:
1. Empty list → count shows 0
2. Add 3 tasks → count shows 3
3. Mark 1 complete → count shows 2
4. Delete 1 → count shows 1

### Implementation for User Story 5

- [x] T020 [US5] Implement updatePendingCount() function in script.js that calls getPendingTaskCount() and updates #pending-count text content
- [x] T021 [US5] Call updatePendingCount() in renderUI() after DOM rebuild (ensures count always reflects current state)
- [ ] T022 [US5] Test in browser: add tasks and verify count increases, complete tasks and verify count decreases, delete tasks and verify count updates correctly, verify count reaches 0 when all complete

**Checkpoint**: Pending count displays and updates correctly for all operations

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Code review, validation, and final polish per project constitution

- [x] T023 Code review: Verify all functions follow Principle III (small, under 20 lines, single responsibility), check for clear function names (addTaskToList, markTaskComplete, renderUI pattern), review per plan.md architecture
- [ ] T024 Validation: Run through all 10 scenarios from quickstart.md in 2+ modern browsers (Chrome + Firefox minimum), verify no console errors (F12), confirm each scenario passes with correct output, verify performance (all operations < 500ms), test edge cases (empty input rejection, long task names, rapid clicks)

**Checkpoint**: Code follows constitution; all validation scenarios pass in modern browsers; MVP ready for deploy

---

## Dependency Graph & Parallel Execution

### Executive Summary

```
Phase 1: Setup (3 tasks, all parallel)
  ↓
Phase 2: Foundational (6 tasks, T005-T007 parallel)
  ↓
Phase 3: US1 + US2 (4 tasks, T010-T012 parallel)
  ↓
Phase 4: US3 (3 tasks, T014-T015 parallel)
  ↓
Phase 5: US4 (3 tasks, T017-T018 parallel)
  ↓
Phase 6: US5 (3 tasks)
  ↓
Phase 7: Polish (2 tasks)

Total: 24 tasks
```

### Parallel Execution Example (Fastest Path)

**Day 1 Morning** (2 hours):
- T001, T002, T003 in parallel (Setup all files)

**Day 1 Afternoon** (3 hours):
- T004 (renderUI foundation)
- Then T005, T006, T007 in parallel (Core functions)
- Then T008, T009 (Helpers & event setup)

**Day 2 Morning** (2 hours):
- T010, T011, T012 in parallel (US1/US2 DOM & listeners)
- T013 (Browser test US1/US2)

**Day 2 Afternoon** (1.5 hours):
- T014, T015 in parallel (US3 styling & logic)
- T016 (Browser test US3)

**Day 3 Morning** (1.5 hours):
- T017, T018 in parallel (US4 delete & event handling)
- T019 (Browser test US4)

**Day 3 Afternoon** (1.5 hours):
- T020, T021 (US5 pending count)
- T022 (Browser test US5)

**Day 4 Morning** (1 hour):
- T023, T024 in parallel (Code review & comprehensive validation)

**Total Developer Time**: ~12 hours (with parallelization)

---

## Browser Testing Checklist (Task T013, T016, T019, T022, T024)

After each phase, manually test using these criteria from [quickstart.md](specs/001-simple-todo-list/quickstart.md):

### Scenario Set for Phase 3 (US1 + US2)
- [ ] Add task via button: text appears in list
- [ ] Add task via Enter key: text appears and input clears
- [ ] Add multiple tasks: all visible in insertion order

### Scenario Set for Phase 4 (US3)
- [ ] Click task: strikethrough applied within 200ms
- [ ] Click completed task again: strikethrough removed
- [ ] Multiple tasks: completed distinguished from incomplete

### Scenario Set for Phase 5 (US4)
- [ ] Click delete button: task removed within 500ms
- [ ] Delete one task: others unaffected
- [ ] Delete last task: list becomes empty

### Scenario Set for Phase 6 (US5)
- [ ] Empty → count is 0
- [ ] Add 3 tasks → count is 3
- [ ] Mark 1 complete → count is 2
- [ ] Delete 1 → count updates correctly

### Edge Cases (Task T024)
- [ ] Empty input rejection: typing spaces and clicking Add does not add task
- [ ] Long task names: 500-char task displays with text wrapping, no layout break
- [ ] Page reload: tasks lost (expected per spec)
- [ ] Rapid clicks: only one task per legitimate input (input cleared after each add)

---

## Code Review Checklist (Task T023)

Per [project constitution](../../.specify/memory/constitution.md):

### Principle I — Code Simplicity & Readability
- [ ] Code reads like teaching material (explain "why" before "how")
- [ ] No clever one-liners or obfuscated logic
- [ ] Straightforward control flow (if/else, loops)
- [ ] No advanced functional patterns

### Principle III — Small, Well-Named Functions
- [ ] All functions named descriptively: `addTaskToList()`, `markTaskComplete()`, etc.
- [ ] Each function under 20 lines
- [ ] Single responsibility per function
- [ ] Data management separate from DOM updates

### Principle IV — Self-Documenting Code with Strategic Comments
- [ ] Variable names are full words (task, isCompleted, pendingCount)
- [ ] Function signatures have JSDoc comments with parameters/return types
- [ ] Complex DOM queries and event handlers have single-line comments
- [ ] No commented-out code
- [ ] Comments in English

### Principle V — Modern Browser Compatibility
- [ ] ES6+ syntax only (const/let, arrow functions, template literals)
- [ ] Native DOM APIs only (querySelector, classList, textContent, addEventListener)
- [ ] Tested in 2+ modern browsers (Chrome + Firefox minimum)
- [ ] No IE11 compatibility code

---

## Success Criteria

### Phase 1 Completion
- ✅ index.html opens in browser, shows labeled input and button and empty list
- ✅ style.css loads and applies basic layout

### Phase 2 Completion
- ✅ renderUI() displays tasks correctly (if manually called with test data)
- ✅ addTask/deleteTask/toggleTaskCompletion functions work (if manually called)
- ✅ Button click event listener attached and functional

### Phase 3 Completion (MVP Core)
- ✅ Users can add tasks via button and Enter key
- ✅ Tasks display in list in insertion order
- ✅ Input field clears after adding
- ✅ All 10 quickstart.md scenarios for US1 + US2 pass
- ✅ 0 console errors in modern browsers
- ✅ Performance targets met (< 500ms for add, display, refresh)

### Phase 4-6 Completion (Full Feature)
- ✅ Complete toggle works (strikethrough applied/removed)
- ✅ Delete removes tasks correctly
- ✅ Pending count displays and updates
- ✅ All user stories (P1 + P2) fully functional
- ✅ All 10 quickstart.md scenarios pass
- ✅ All edge cases handled

### Phase 7 Completion (Ready for Commit)
- ✅ All code follows project constitution
- ✅ All validation scenarios pass in 2+ browsers
- ✅ No console errors
- ✅ Ready to commit: `git commit -m "feat: implement simple to-do list (001-simple-todo-list)"`

---

## File Paths Reference

| File | Purpose | Status |
|------|---------|--------|
| `/index.html` | HTML entry point (T001) | To create |
| `/style.css` | CSS styling (T002) | To create |
| `/script.js` | Application logic (T003+) | To create |
| `specs/001-simple-todo-list/spec.md` | Feature spec (reference only) | ✅ Exists |
| `specs/001-simple-todo-list/plan.md` | Implementation plan (reference only) | ✅ Exists |
| `specs/001-simple-todo-list/data-model.md` | Data model & entities (reference only) | ✅ Exists |
| `specs/001-simple-todo-list/contracts/ui-interactions.md` | UI contract (reference only) | ✅ Exists |
| `specs/001-simple-todo-list/quickstart.md` | Validation guide (use for testing) | ✅ Exists |

---

## Notes for Implementation

1. **No Build Step**: Files run directly when opening index.html in browser
2. **No npm/Dependencies**: All functionality uses vanilla JavaScript and browser APIs
3. **No Database/Backend**: Tasks stored in memory (tasks array); lost on page reload
4. **No Framework**: No React, Vue, or other UI framework
5. **No Testing Framework**: Manual browser testing only; no jest/mocha/etc.
6. **Learning-Focused**: Code prioritizes clarity and teaching value per constitution

---

## Summary

✅ **24 tasks** organized across **7 phases**  
✅ **5 user stories** mapped to parallel-executable tasks  
✅ **MVP achievable** after Phase 4 (US1–US4 complete)  
✅ **Browser testing** criteria specified per [quickstart.md](specs/001-simple-todo-list/quickstart.md)  
✅ **Constitution compliance** verified via code review checklist  
✅ **Ready for implementation** — proceed with Phase 1 tasks
