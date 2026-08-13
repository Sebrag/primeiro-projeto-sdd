# Quickstart & Validation Guide: To-Do List Application

**Date**: 2026-08-13 | **Feature**: 001-simple-todo-list | **Duration**: ~5 minutes to verify all features

---

## Prerequisites

- **Browser**: Modern browser (Chrome, Firefox, Safari, or Edge from last 2 major versions)
- **Files**: `index.html`, `style.css`, `script.js` in project root
- **Server** (optional): Can run locally or via simple HTTP server; direct file:// protocol works for static HTML/CSS/JS

---

## Setup

### Option 1: Direct File Access (Simplest)

1. Navigate to project root directory
2. Double-click `index.html` to open in default browser
3. Application loads with empty task list

### Option 2: HTTP Server (Better for Development)

```bash
# If you have Python installed
cd /path/to/project
python -m http.server 8000
# Then open http://localhost:8000 in browser

# Or with Node.js
npx http-server
# Then open URL shown in terminal
```

---

## Validation Scenarios

### Scenario 1: Add a Task via Button

**Objective**: Verify that users can add tasks by typing and clicking the button.

**Steps**:
1. Open the application
2. Locate the input field (labeled or placeholder text visible)
3. Type: `Buy groceries`
4. Click the "Add" button
5. Verify the task appears in the task list below the input

**Expected Result**: ✅ Task "Buy groceries" visible in list, input field cleared, ready for next entry

**Acceptance Criteria**:
- [ ] Task appears within 500ms
- [ ] Input field is cleared after adding
- [ ] Input field retains focus
- [ ] Task list shows no duplicates

---

### Scenario 2: Add a Task via Enter Key

**Objective**: Verify that pressing Enter also adds a task.

**Steps**:
1. Click in the input field
2. Type: `Call mom`
3. Press the Enter key (do not click button)
4. Verify the task "Call mom" appears in the list

**Expected Result**: ✅ Task added without clicking the button; Enter key triggers add action

**Acceptance Criteria**:
- [ ] Task appears after pressing Enter
- [ ] Input field clears
- [ ] Behavior matches button click (Scenario 1)

---

### Scenario 3: View Multiple Tasks

**Objective**: Verify that multiple tasks are displayed correctly in order.

**Steps**:
1. Add three tasks in order:
   - "Task A"
   - "Task B"
   - "Task C"
2. Verify all three tasks appear in the list

**Expected Result**: ✅ All tasks visible in the same order they were added (Task A, then Task B, then Task C)

**Acceptance Criteria**:
- [ ] All tasks visible simultaneously
- [ ] Tasks maintain insertion order
- [ ] No tasks are lost or duplicated

---

### Scenario 4: Mark a Task as Complete

**Objective**: Verify that clicking a task toggles completion and applies visual styling.

**Steps**:
1. Ensure at least one task exists (from previous scenarios, e.g., "Buy groceries")
2. Click on the task text "Buy groceries"
3. Verify the task now shows with strikethrough or visual completion marker
4. Observe the pending task count decreases by 1

**Expected Result**: ✅ Task shows strikethrough (or dimmed) and is visually distinct from incomplete tasks

**Acceptance Criteria**:
- [ ] Strikethrough (or similar) applied within 200ms
- [ ] Pending count decreases by 1
- [ ] Task remains in the list (not deleted)
- [ ] Task can be clicked again to toggle back to incomplete

---

### Scenario 5: Toggle Task Completion Back to Pending

**Objective**: Verify that clicking a completed task toggles it back to incomplete state.

**Steps**:
1. Start with a completed task (from Scenario 4, e.g., ~~Buy groceries~~)
2. Click on the task again
3. Verify the strikethrough is removed and the task appears normal

**Expected Result**: ✅ Task returns to incomplete state; strikethrough removed

**Acceptance Criteria**:
- [ ] Strikethrough removed within 200ms
- [ ] Pending count increases by 1
- [ ] Task returns to normal appearance

---

### Scenario 6: Delete a Task

**Objective**: Verify that the delete button removes a task from the list.

**Steps**:
1. Add a task: `Fix bug #123`
2. Locate the delete button next to this task
3. Click the delete button
4. Verify the task "Fix bug #123" disappears from the list

**Expected Result**: ✅ Task removed from list within 500ms; pending count updated if affected

**Acceptance Criteria**:
- [ ] Task disappears from list
- [ ] Deletion does not affect other tasks
- [ ] Pending count updates correctly

---

### Scenario 7: View Pending Task Count

**Objective**: Verify the pending count reflects the correct number of incomplete tasks.

**Steps**:
1. Start fresh or clear the list (reload page)
2. Add three tasks:
   - "Task 1"
   - "Task 2"
   - "Task 3"
3. Verify pending count shows "3"
4. Mark "Task 1" as complete
5. Verify pending count updates to "2"
6. Mark "Task 2" as complete
7. Verify pending count updates to "1"
8. Mark "Task 3" as complete
9. Verify pending count shows "0"

**Expected Result**: ✅ Pending count accurately reflects number of incomplete tasks at all times

**Acceptance Criteria**:
- [ ] Initial count is 3 after adding 3 tasks
- [ ] Count decreases with each completion
- [ ] Count reaches 0 when all tasks complete
- [ ] Count updates before visual refresh (immediate)

---

### Scenario 8: Reject Empty Input

**Objective**: Verify that empty or whitespace-only input is rejected.

**Steps**:
1. Leave the input field empty
2. Click the Add button
3. Verify no task is added; input remains empty

**Alternative Step**:
1. Type only spaces or tabs in the input field
2. Click Add button
3. Verify no task is added

**Expected Result**: ✅ Empty/whitespace input is rejected silently; no task created

**Acceptance Criteria**:
- [ ] No task added when input is empty
- [ ] No task added when input is only whitespace
- [ ] No error message shown (silent rejection)
- [ ] Input field remains focused

---

### Scenario 9: Handle Long Task Names

**Objective**: Verify that long task names are handled gracefully.

**Steps**:
1. Type a very long task: `This is a very long task name that might wrap across multiple lines depending on the screen width and container size`
2. Click Add
3. Verify the task is added and displays correctly with text wrapping if needed

**Expected Result**: ✅ Long task added and displayed without breaking the layout

**Acceptance Criteria**:
- [ ] Task is added successfully
- [ ] Text wraps or is displayed without truncation
- [ ] Layout does not break

---

### Scenario 10: Performance with Multiple Tasks

**Objective**: Verify the application remains responsive with many tasks.

**Steps**:
1. Add 20–25 tasks (e.g., "Task 1", "Task 2", etc.)
2. Toggle completion on several tasks
3. Delete a few tasks
4. Verify operations still complete within performance targets

**Expected Result**: ✅ All operations respond immediately (within targets from [UI Interaction Contract](contracts/ui-interactions.md))

**Acceptance Criteria**:
- [ ] No lag when adding tasks
- [ ] Toggle completion responds within 200ms
- [ ] Delete responds within 500ms
- [ ] Pending count updates quickly

---

## State Verification (Data Model)

After running the validation scenarios, verify:

1. **Task Object Structure** (Per [data-model.md](data-model.md)):
   - Each task has `id`, `text`, `isCompleted`, `createdAt`
   - IDs are unique
   - `isCompleted` is always a boolean

2. **Array Integrity**:
   - All added tasks remain in the array (including completed ones)
   - Deletion removes tasks from array (not just DOM)
   - No duplicate tasks

3. **State vs. View Consistency**:
   - DOM reflects current state accurately
   - Pending count matches filter of incomplete tasks
   - Completed tasks show the class/styling

---

## Browser Compatibility Check

**Test in at least 2 modern browsers**:

- [ ] Chrome (latest 2 versions)
- [ ] Firefox (latest 2 versions)
- [ ] Safari (latest 2 versions)
- [ ] Edge (latest 2 versions)

**Verify in each browser**:
- [ ] All scenarios pass
- [ ] No console errors (open DevTools: F12)
- [ ] Performance targets met
- [ ] Visual styling appears correct

---

## Failure & Recovery

If any scenario fails:

1. Check browser console (F12 → Console tab) for error messages
2. Verify HTML elements exist with correct IDs (see [UI Interaction Contract](contracts/ui-interactions.md))
3. Confirm event listeners are attached to buttons and inputs
4. Check CSS file loads (in DevTools → Network tab)
5. Refer to implementation tasks (tasks.md) for debugging hints

---

## Completion Criteria

✅ **All 10 scenarios pass** in at least 2 modern browsers

✅ **Performance targets met** (response times within specified limits)

✅ **No console errors** in DevTools

✅ **Pending count accuracy verified** across all operations

✅ **Visual styling correct** (strikethrough on completed tasks, normal on pending)

---

## Next Steps

Once all validation scenarios pass:

1. Run code review checklist from [project constitution](../../.specify/memory/constitution.md)
2. Verify code follows principles (simplicity, vanilla JS, small functions, comments, modern browsers)
3. Commit to git with message: `feat: implement simple to-do list (001-simple-todo-list)`
4. Mark feature complete in project tracking

---

## Notes for Learners

If you're learning from this project:

1. **Try modifying scenarios**: Add more tasks, verify behavior with edge cases
2. **Inspect the code**: Open `script.js` and trace through the functions
3. **Experiment with CSS**: Modify `style.css` to change colors, fonts, layout
4. **Add console logs**: Add `console.log()` statements to understand function flow
5. **Read error messages**: Browser console shows helpful debugging info

---

## No External Tools Required

This guide uses only:
- Your browser's built-in developer tools (F12)
- Manual interaction with the UI
- Visual inspection

No external testing frameworks, build tools, or deployment required.
