# Data Model: To-Do List Application

**Date**: 2026-08-13 | **Feature**: 001-simple-todo-list | **Version**: 1.0

---

## Overview

The to-do list application uses a simple in-memory data structure. All state is managed through a single array of Task objects. No persistence to storage or database; data is lost on page reload.

---

## Core Entity: Task

### Definition

A **Task** represents a single to-do item created by the user.

### Structure

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **id** | Number | Yes | Unique identifier, auto-assigned at creation. Used internally to reference tasks in update/delete operations. |
| **text** | String | Yes | The task description entered by the user. Non-empty after trimming whitespace. |
| **isCompleted** | Boolean | Yes | Flag indicating whether the task is marked as complete (true) or pending (false). Defaults to false. |
| **createdAt** | Number | No | Timestamp (milliseconds since epoch) when task was created. Used for ordering. Can be derived from `Date.now()`. |

### Example Instance

```javascript
{
  id: 1,
  text: "Buy groceries",
  isCompleted: false,
  createdAt: 1692043200000
}
```

### Validation Rules

| Rule | Enforcement | Error Behavior |
|------|-------------|-----------------|
| **id uniqueness** | Auto-enforced by incrementing counter | N/A (always unique) |
| **text non-empty** | Input validation before creation | Reject if `text.trim().length === 0`; show no error UI (just don't add) |
| **text type** | Expected string from user input | Always string from `<input>.value` |
| **isCompleted type** | Boolean only | Always initialized as boolean; toggled with `!` operator |

---

## Application State Container

### State Array

```javascript
let tasks = [];  // Array of Task objects
```

**Characteristics**:
- Single source of truth for all task data
- Module-level scope (not global `window` object)
- Mutated in place (not immutable, for simplicity)
- Re-render triggered after every mutation

### ID Counter

```javascript
let nextTaskId = 1;  // Increments for each new task
```

**Characteristics**:
- Ensures unique ID for each task
- Simplest approach (no UUID library required)
- Resets to 1 on page reload (acceptable since no persistence)

---

## State Transitions

### Task Creation

**When**: User types task text and clicks Add or presses Enter.

**Precondition**: Input text is non-empty after trimming.

**Action**:
```javascript
const addTask = (taskText) => {
  const task = {
    id: nextTaskId++,
    text: taskText.trim(),
    isCompleted: false,
    createdAt: Date.now()
  };
  tasks.push(task);
  renderUI();  // Update view
};
```

**Result**: Task object added to `tasks` array and visible in UI.

### Task Completion Toggle

**When**: User clicks on a task in the list.

**Action**:
```javascript
const toggleTaskCompletion = (taskId) => {
  const task = tasks.find(t => t.id === taskId);
  if (task) {
    task.isCompleted = !task.isCompleted;
    renderUI();  // Update view
  }
};
```

**Result**: `isCompleted` flag flipped; visual styling updated (strikethrough applied/removed).

### Task Deletion

**When**: User clicks delete button next to a task.

**Action**:
```javascript
const deleteTask = (taskId) => {
  tasks = tasks.filter(t => t.id !== taskId);
  renderUI();  // Update view
};
```

**Result**: Task removed from array and from UI.

---

## Computed Values

### Pending Task Count

**Definition**: Number of tasks where `isCompleted === false`.

**Calculation**:
```javascript
const getPendingTaskCount = () => {
  return tasks.filter(task => !task.isCompleted).length;
};
```

**Usage**: Display in UI as "N tasks pending" or similar.

**Update Trigger**: Recalculated and displayed after every state change (in `renderUI()`).

---

## Constraints & Assumptions

| Constraint | Rationale |
|-----------|-----------|
| **In-memory only** | No persistence per spec. Acceptable for learning project. |
| **No null/undefined tasks in array** | Tasks always fully initialized with all required fields. |
| **ID never reused** | Counter increments indefinitely (sufficient for single session). |
| **Text never null or empty string** | Validation rejects empty/whitespace input before creation. |
| **isCompleted always boolean** | Never `null` or `undefined`. Toggled with `!` operator. |
| **No duplicate task text** | Allowed (user might add same task twice). |
| **Max 50 tasks per session** | No arbitrary limit enforced; performance acceptable. |

---

## Migration & Extensibility

### For Future Persistence (localStorage)

If v2 adds localStorage persistence, the Task structure remains unchanged. Only the state initialization and update functions would change:

```javascript
// Initialize from localStorage
const loadTasks = () => {
  const stored = localStorage.getItem('tasks');
  tasks = stored ? JSON.parse(stored) : [];
};

// Persist after every change
const renderUI = () => {
  // ... render logic ...
  localStorage.setItem('tasks', JSON.stringify(tasks));
};
```

### For Future Database Integration

Task structure already simple enough to serialize to JSON and send to a backend. No schema changes needed.

---

## Type Hints (Pseudo JSDoc)

```javascript
/**
 * Represents a single to-do item.
 * @typedef {Object} Task
 * @property {number} id - Unique identifier
 * @property {string} text - Task description (non-empty)
 * @property {boolean} isCompleted - Whether task is complete
 * @property {number} createdAt - Creation timestamp (optional)
 */

/**
 * Add a new task to the list.
 * @param {string} taskText - The task description (will be trimmed)
 * @returns {void}
 */
const addTask = (taskText) => { /* ... */ };

/**
 * Get count of pending (incomplete) tasks.
 * @returns {number} Number of tasks where isCompleted === false
 */
const getPendingTaskCount = () => { /* ... */ };
```

---

## Summary

The data model is intentionally simple: one Task entity with four fields, one global array, basic validation. This design prioritizes clarity for learning and can be extended incrementally for future features (persistence, filtering, sorting, due dates, etc.).
