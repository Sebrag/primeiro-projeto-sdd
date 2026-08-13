# UI Interaction Contract: To-Do List Application

**Date**: 2026-08-13 | **Feature**: 001-simple-todo-list | **Version**: 1.0

---

## Overview

This document defines the contract between the application logic and the user interface. It specifies:
- DOM structure and element identifiers
- User interactions and expected responses
- Visual states and styling
- Performance targets

---

## HTML Structure & Element Identifiers

### Required Elements

All elements with these IDs must exist in `index.html` for JavaScript to function:

| ID | Type | Purpose | Initial State |
|----|----|---------|----------------|
| `task-input` | `<input type="text">` | Input field for new task text | Empty, focused |
| `add-btn` | `<button>` | Add task button | Visible, clickable |
| `task-list` | `<ul>` or `<ol>` or `<div>` | Container for task items | Empty |
| `pending-count` | `<span>` or `<div>` or `<p>` | Displays count of pending tasks | "0" or empty |

### Element Attributes

```html
<!-- Input field for task text -->
<input type="text" id="task-input" placeholder="Add a new task...">

<!-- Button to add task -->
<button id="add-btn">Add</button>

<!-- Container for task list items -->
<ul id="task-list"></ul>

<!-- Display pending count -->
<p>Tasks pending: <span id="pending-count">0</span></p>
```

**Note**: Exact HTML structure, class names, and styling beyond identifiers are flexible. Only the element IDs listed above are a contract.

---

## Task List Item Structure

### Runtime Generation

Task list items are dynamically created by JavaScript. Each task generates an HTML structure like:

```html
<li id="task-item-{id}" class="task-item">
  <span class="task-text">{taskText}</span>
  <button class="delete-btn" data-task-id="{id}">Delete</button>
</li>
```

**Or simplified alternative**:

```html
<li data-task-id="{id}">
  {taskText}
  <button>Delete</button>
</li>
```

**Flexibility**: Structure is implementation detail. JavaScript may use different nesting or class names, as long as:
- Each task item is a separate DOM element
- Delete button is clickable and identifiable
- Task text is clickable to toggle completion

---

## User Interactions & Responses

### Interaction 1: Add Task via Button Click

**User Action**: Click the `#add-btn` button after typing text in `#task-input`.

**Precondition**: Input text is non-empty after trimming whitespace.

**Expected Response**:
1. Task is added to the list immediately (within 500ms)
2. Task text is displayed in the task list (new `<li>` or equivalent)
3. Input field is cleared (`#task-input.value = ''`)
4. Input field retains focus (`#task-input.focus()`)
5. Pending count is incremented by 1

**Example Flow**:
- User types "Buy groceries" in input
- User clicks "Add" button
- "Buy groceries" appears in the task list
- Input field becomes empty and ready for next entry
- Pending count changes from "2" to "3"

### Interaction 2: Add Task via Enter Key

**User Action**: Type text in `#task-input` and press the Enter key.

**Precondition**: Input text is non-empty after trimming whitespace.

**Expected Response**: Identical to Interaction 1 (same as clicking Add button).

**Note**: This can be implemented as:
```javascript
taskInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    addButton.click();  // Trigger button handler
  }
});
```

### Interaction 3: Toggle Task Completion via Click

**User Action**: Click on a task in the task list (specifically, the task text/content area).

**Result**:
1. Task state toggles (`isCompleted` flips from true ↔ false)
2. Visual styling updates immediately (within 200ms)
3. Pending count updates to reflect current incomplete task count

**Visual Indication** (One of):
- Strikethrough text on completed tasks
- Grayed-out text for completed tasks
- CSS class `completed` applied/removed

**Example Flow**:
- Task list shows: "Call mom" (incomplete)
- User clicks "Call mom"
- Task now shows: ~~Call mom~~ (strikethrough)
- Pending count decreases by 1
- User clicks again
- Task returns to normal: "Call mom" (no strikethrough)
- Pending count increases by 1

### Interaction 4: Delete Task via Button

**User Action**: Click the delete button next to a task.

**Expected Response**:
1. Task is removed from the list immediately (within 500ms)
2. Task item disappears from DOM
3. Pending count updates correctly (decreases by 1 if task was incomplete)
4. No double-toggle (delete button click does NOT toggle completion; use `event.stopPropagation()`)

**Example Flow**:
- Task list shows: "Fix bug #123" with a "Delete" button next to it
- User clicks the "Delete" button
- "Fix bug #123" disappears from the list
- Pending count updates if affected

### Interaction 5: View Pending Count

**User Action**: User observes the pending task counter in the UI.

**Expected Display**:
- Shows the number of incomplete tasks (where `isCompleted === false`)
- Updates after every add, delete, or completion toggle
- Displays "0" when all tasks are complete or no tasks exist

**Example States**:
- Empty list: "0 tasks pending" or counter shows "0"
- 3 incomplete, 1 complete: "3 tasks pending"
- All 4 tasks complete: "0 tasks pending"

---

## Visual States & Styling

### Pending Task

**Criteria**: `isCompleted === false`

**Visual Style**:
- Normal text appearance
- No strikethrough
- Normal foreground color (e.g., black)
- Optional: slight indentation or different background

**CSS Class (if used)**: None, or `task-item`

**Example**: `Buy groceries`

### Completed Task

**Criteria**: `isCompleted === true`

**Visual Style**:
- Strikethrough text (or alternative indicator)
- Dimmed/grayed color
- Optional: lighter background

**CSS Class (if used)**: `completed` or `task-item completed`

**CSS Example**:
```css
.completed {
  text-decoration: line-through;
  color: #999;
  opacity: 0.6;
}
```

**Example**: ~~Buy groceries~~ (grayed out)

### Empty List

**Criteria**: Zero tasks in the array

**Visual State**:
- Task list container is visible but empty
- No task items displayed
- Pending count shows "0"
- Optional: empty state message (e.g., "No tasks yet")

---

## Performance Targets

| Interaction | Target Response Time | Measurement |
|------------|----------------------|------------|
| Add task (button) | ≤ 500ms | Time from click to visual appearance in list |
| Add task (Enter key) | ≤ 500ms | Time from key press to visual appearance |
| Toggle completion | ≤ 200ms | Time from click to visual change (strikethrough) |
| Delete task | ≤ 500ms | Time from delete click to removal from list |
| Pending count update | ≤ 100ms | Time from state change to count display update |

**Scale**: Acceptable for 20–50 tasks. No optimization required for MVP.

---

## Keyboard Navigation & Accessibility

### Basic Requirements

- Tab through interactive elements (input, button, tasks)
- Enter key adds task (as described in Interaction 2)
- Click to interact with tasks and delete buttons

### Optional Enhancements (v2+)

- Tab to navigate through task list
- Escape key to cancel/clear input
- Arrow keys to navigate tasks
- Delete key to remove focused task

---

## Edge Cases & Error Handling

| Scenario | Expected Behavior |
|----------|------------------|
| User clicks Add with empty input | Do nothing; show no error |
| User clicks Add with whitespace only | Do nothing; show no error |
| User rapidly clicks Add multiple times | Add one task per click (no debouncing needed if form is cleared) |
| User deletes a task while hovering over another | Correct task deleted; DOM updated correctly |
| Browser window resized | Task list reflows; no state loss |
| Page refreshed (F5) | All tasks lost (expected per spec) |
| Very long task text (500+ chars) | Task added and displayed; line wrapping occurs if needed |

---

## No External UI Dependencies

This contract is fulfilled using only:
- Native HTML elements (`<input>`, `<button>`, `<ul>`, `<li>`, `<span>`, etc.)
- Native DOM APIs (`getElementById`, `querySelector`, `createElement`, `appendChild`, etc.)
- CSS3 (no CSS frameworks, no animation libraries)
- No JavaScript UI frameworks or libraries

---

## Summary

The UI contract specifies the essential DOM elements and interactions required for the to-do list feature. Implementation has flexibility in HTML structure and CSS styling, as long as the required interactions and visual states are satisfied.
