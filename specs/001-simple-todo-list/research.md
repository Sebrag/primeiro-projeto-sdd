# Research Findings: Vanilla JavaScript To-Do List Patterns

**Date**: 2026-08-13 | **Feature**: 001-simple-todo-list

## Overview

This document consolidates research and best practices for implementing a vanilla JavaScript to-do list application using only native browser APIs and ES6+ JavaScript. No NEEDS CLARIFICATION items remain; all clarifications were addressed by the user's implementation guidance and project constitution.

---

## Decision 1: State Management Architecture

**Decision**: Keep task state in a simple JavaScript array stored as a module-level variable, updated synchronously, with DOM re-renders triggered after every state change.

**Rationale**: 
- Simplest mental model for learning JavaScript
- No framework abstractions (Redux, MobX, etc.)
- Direct cause-effect: change data → update DOM
- Teaches fundamental web app pattern: update model, refresh view

**Alternatives Considered**:
- **Global object with methods** (rejected: less organized)
- **Closure-based state manager** (rejected: too advanced for learner audience)
- **localStorage** (rejected: out of scope per spec; in-memory simpler for v1)
- **Database/Backend API** (rejected: violates Principle II, adds complexity)

**Implementation Pattern**:
```javascript
// Module-level state
let tasks = [];
let nextTaskId = 1;

// Function to add task (modifies state)
const addTask = (taskText) => {
  tasks.push({ id: nextTaskId++, text: taskText, isCompleted: false });
  renderUI();  // Re-render after state change
};

// Function to update DOM after state change
const renderUI = () => {
  // Clear and rebuild task list HTML
};
```

---

## Decision 2: DOM Manipulation Pattern

**Decision**: Use native DOM APIs (`document.createElement`, `appendChild`, `textContent`, `addEventListener`, `classList`) without jQuery or template libraries. Render by clearing and rebuilding the task list on each state change.

**Rationale**:
- Native APIs are what learners must understand anyway
- No hidden abstractions or "magic"
- Clear, literal: `const li = document.createElement('li')` shows what's happening
- Aligns with Principle II (no external libraries) and Principle I (simplicity)

**Alternatives Considered**:
- **Template literals with innerHTML** (rejected: XSS risk; createElement is safer for learners)
- **Virtual DOM** (rejected: too advanced)
- **jQuery** (rejected: violates Principle II)
- **Web Components** (rejected: overkill for simple list)

**Implementation Pattern**:
```javascript
const renderUI = () => {
  // Get the container element
  const taskListContainer = document.querySelector('#task-list');
  
  // Clear existing items (simple approach)
  taskListContainer.innerHTML = '';
  
  // Loop through tasks and create DOM elements
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.textContent = task.text;
    
    if (task.isCompleted) {
      li.classList.add('completed');  // CSS class with strikethrough
    }
    
    taskListContainer.appendChild(li);
  });
  
  // Update pending count
  updatePendingCount();
};
```

---

## Decision 3: Task Completion Toggle UI

**Decision**: Click on a task text to toggle completion state. Use CSS class `completed` to apply strikethrough styling.

**Rationale**:
- Clicking the task text is intuitive (task itself is the toggle, not a separate button)
- CSS class approach separates concerns: CSS handles styling, JavaScript handles state + DOM structure
- Teaches importance of class-based styling patterns

**Alternatives Considered**:
- **Separate checkbox input** (rejected: more DOM complexity)
- **Completion checkbox next to task** (rejected: learner-overkill)
- **Inline `style` attribute** (rejected: poor practice, teaches bad habits)
- **Data attributes** (rejected: adds complexity; class is simpler)

**Implementation Pattern**:
```javascript
// Create task list item with click handler
const li = document.createElement('li');
li.textContent = task.text;

// Toggle completion on click
li.addEventListener('click', () => {
  task.isCompleted = !task.isCompleted;  // Update state
  renderUI();  // Re-render all tasks
});

// Apply completed styling via CSS class
if (task.isCompleted) {
  li.classList.add('completed');
}
```

---

## Decision 4: Delete Button Placement & Implementation

**Decision**: Add a delete button (`<button>`) adjacent to each task (or inside the task list item). Use `event.stopPropagation()` to prevent task toggle when clicking delete.

**Rationale**:
- Delete button visually distinct from task toggle
- `event.stopPropagation()` teaches event handling best practice
- Keeps delete action separate from completion toggle
- Clear user interaction (button clearly indicates "delete")

**Alternatives Considered**:
- **Delete button as last item in list** (rejected: users skip it, poor UX)
- **Right-click context menu** (rejected: too advanced)
- **Hover-to-reveal** (rejected: poor for learners, teaches bad UX patterns)

**Implementation Pattern**:
```javascript
// Create list item with delete button
const li = document.createElement('li');
li.textContent = task.text;

// Create delete button
const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Delete';

// Delete handler (prevent task toggle on button click)
deleteBtn.addEventListener('click', (event) => {
  event.stopPropagation();  // Don't trigger task toggle
  tasks = tasks.filter(t => t.id !== task.id);  // Remove from state
  renderUI();  // Re-render
});

li.appendChild(deleteBtn);
```

---

## Decision 5: Pending Count Calculation & Display

**Decision**: Calculate pending count by filtering incomplete tasks. Display in a simple counter element updated after every render.

**Rationale**:
- `Array.filter()` is a fundamental learner concept
- Recalculating from state ensures accuracy (no sync bugs)
- Simple, transparent calculation (not hidden in a computed property)

**Alternatives Considered**:
- **Maintain separate count variable** (rejected: requires manual syncing, teaches bad practice)
- **DOM query to count visible items** (rejected: coupling presentation to state, teaches wrong pattern)

**Implementation Pattern**:
```javascript
const updatePendingCount = () => {
  // Calculate pending tasks (isCompleted === false)
  const pendingTaskCount = tasks.filter(task => !task.isCompleted).length;
  
  // Update DOM element
  const pendingCounter = document.querySelector('#pending-count');
  pendingCounter.textContent = pendingTaskCount;
};
```

---

## Decision 6: Input Field Handling & Validation

**Decision**: Listen for both button click and Enter key press. Trim whitespace; reject if empty after trimming.

**Rationale**:
- User expects both interactions to work (FR-002, FR-003)
- Trimming prevents accidental whitespace-only tasks (edge case)
- `String.trim()` is simple, commonly used pattern

**Alternatives Considered**:
- **Only button click** (rejected: violates FR-003)
- **Only Enter key** (rejected: violates FR-002)
- **Complex validation** (rejected: overkill, teaches over-engineering)

**Implementation Pattern**:
```javascript
// Get input element
const taskInput = document.querySelector('#task-input');
const addButton = document.querySelector('#add-btn');

// Add task on button click
addButton.addEventListener('click', () => {
  const taskText = taskInput.value.trim();  // Trim whitespace
  if (taskText.length > 0) {  // Reject if empty
    addTask(taskText);
    taskInput.value = '';  // Clear input for next task
    taskInput.focus();      // Keep focus for rapid entry
  }
});

// Add task on Enter key
taskInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    addButton.click();  // Reuse button handler (DRY principle)
  }
});
```

---

## Decision 7: CSS Strategy

**Decision**: Minimal CSS file with:
- Basic layout (header, input row, list, counter)
- `.completed` class for strikethrough styling
- Simple responsive container (flexbox)
- No animations or advanced styling

**Rationale**:
- Matches Principle I (simplicity)
- Focuses effort on JavaScript logic (core learning goal)
- Uses CSS3 Flexbox (modern standard, no preprocessors)

---

## Decision 8: Browser Testing Requirements

**Decision**: Test in at least 2 modern browsers (e.g., Chrome + Firefox, or Chrome + Safari). Verify:
- Tasks add/display correctly
- Completion toggle works with visual feedback
- Delete removes tasks
- Pending count updates
- Enter key works
- Empty input rejected

**Rationale**:
- Catches API differences across browsers
- Aligns with Principle V (modern browser compatibility)
- Manual testing sufficient for v1 MVP

---

## Key Learning Points Embedded in Design

1. **State vs. View**: State lives in JavaScript array; DOM is generated from state
2. **Event Handling**: Click handlers on dynamic elements, keyboard listeners on inputs
3. **DOM Manipulation**: Native APIs teach fundamentals without framework magic
4. **Function Decomposition**: Separate data management, rendering, event handling
5. **Array Methods**: Use of `filter()`, `forEach()`, `find()`, `map()` in practical context
6. **ES6+ Features**: Template literals, arrow functions, const/let in real code
7. **Event Object**: `event.stopPropagation()` teaches event flow concepts

---

## No External Dependencies Required

Confirmed: All functionality achievable with native JavaScript and browser APIs.
- No polyfills needed (ES6+ features standard in modern browsers)
- No npm packages required
- No build step
- No third-party CDN libraries

---

## Readiness Confirmation

✅ All design decisions made. No NEEDS CLARIFICATION markers remain. Ready for Phase 1 design artifacts (data-model.md, contracts, quickstart.md).
