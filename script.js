// ============================================================================
// Simple To-Do List Application
// A learning-focused vanilla JavaScript application for task management
// ============================================================================

// ============================================================================
// Module-Level State (T003)
// ============================================================================

// Array to store all Task objects; this is our single source of truth
let tasks = [];

// Counter for generating unique task IDs
// Increments each time a new task is created
let nextTaskId = 1;

// ============================================================================
// Core State Management Functions
// ============================================================================

/**
 * Render the complete UI by rebuilding the task list from the tasks array.
 * This function:
 * 1. Clears the task list container
 * 2. Creates a DOM element for each task
 * 3. Attaches event listeners to interactive elements
 * 4. Updates the pending task count
 * 
 * Called after every state change (add, complete, delete).
 * (T004, T010, T014, T021)
 */
const renderUI = () => {
    // Get the container where task items will be displayed
    const taskListContainer = document.querySelector('#task-list');
    
    // Clear existing task items from the DOM
    taskListContainer.innerHTML = '';
    
    // Loop through each task in the tasks array and create DOM elements
    tasks.forEach(task => {
        // Create a list item for the task
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';
        
        // If the task is completed, add the 'completed' class for CSS styling
        if (task.isCompleted) {
            taskItem.classList.add('completed');
        }
        
        // Create a span for the task text (this will be clickable to toggle completion)
        const taskText = document.createElement('span');
        taskText.className = 'task-text';
        taskText.textContent = task.text;
        
        // Add click handler to toggle task completion when user clicks the task text
        taskText.addEventListener('click', () => {
            toggleTaskCompletion(task.id);
        });
        
        // Create delete button for this task
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        
        // Add click handler to delete this task
        // stopPropagation() prevents triggering the task text click handler (T018)
        deleteBtn.addEventListener('click', (event) => {
            event.stopPropagation();  // Don't toggle completion when deleting
            deleteTask(task.id);
        });
        
        // Append task text and delete button to the task item
        taskItem.appendChild(taskText);
        taskItem.appendChild(deleteBtn);
        
        // Add the complete task item to the list container
        taskListContainer.appendChild(taskItem);
    });
    
    // Update the pending task count display
    updatePendingCount();
};

/**
 * Add a new task to the tasks array and refresh the UI.
 * 
 * Parameters:
 *   taskText (string): The task description entered by the user
 * 
 * This function:
 * 1. Trims whitespace from input
 * 2. Creates a Task object with a unique ID
 * 3. Adds it to the tasks array
 * 4. Clears the input field
 * 5. Re-renders the UI
 * 
 * (T005)
 */
const addTask = (taskText) => {
    // Trim whitespace from the input
    const trimmedText = taskText.trim();
    
    // Only add task if it's not empty
    if (trimmedText.length === 0) {
        return;  // Silently reject empty input
    }
    
    // Create a new Task object with the next available ID
    const newTask = {
        id: nextTaskId++,                    // Unique identifier
        text: trimmedText,                   // Task description
        isCompleted: false,                  // Initially tasks are not completed
        createdAt: Date.now()                // Timestamp for ordering
    };
    
    // Add the new task to the tasks array
    tasks.push(newTask);
    
    // Clear the input field for the next task
    const taskInput = document.querySelector('#task-input');
    taskInput.value = '';
    
    // Keep focus on input field for rapid task entry
    taskInput.focus();
    
    // Update the UI to show the new task
    renderUI();
};

/**
 * Toggle a task's completion state.
 * 
 * Parameters:
 *   taskId (number): The unique ID of the task to toggle
 * 
 * Finds the task by ID and flips its isCompleted flag.
 * (T006)
 */
const toggleTaskCompletion = (taskId) => {
    // Find the task with the matching ID
    const task = tasks.find(t => t.id === taskId);
    
    // If task found, flip its completion state
    if (task) {
        task.isCompleted = !task.isCompleted;
        
        // Update the UI to show the change
        renderUI();
    }
};

/**
 * Delete a task from the tasks array by its ID.
 * 
 * Parameters:
 *   taskId (number): The unique ID of the task to delete
 * 
 * Removes the task from the array and updates the UI.
 * (T007)
 */
const deleteTask = (taskId) => {
    // Filter out the task with the matching ID
    // This creates a new array without that task
    tasks = tasks.filter(task => task.id !== taskId);
    
    // Update the UI to reflect the deletion
    renderUI();
};

/**
 * Calculate the number of pending (incomplete) tasks.
 * 
 * Returns:
 *   number: Count of tasks where isCompleted === false
 * 
 * (T008)
 */
const getPendingTaskCount = () => {
    // Return the count of tasks that are NOT completed
    return tasks.filter(task => !task.isCompleted).length;
};

/**
 * Update the pending task count display in the UI.
 * 
 * Queries the #pending-count element and updates its text
 * with the current number of incomplete tasks.
 * 
 * Called in renderUI() to ensure count always reflects current state.
 * (T020, T021)
 */
const updatePendingCount = () => {
    // Calculate how many tasks are still pending
    const pendingCount = getPendingTaskCount();
    
    // Update the counter element in the DOM
    const pendingCountElement = document.querySelector('#pending-count');
    pendingCountElement.textContent = pendingCount;
};

// ============================================================================
// Event Listeners & Initialization
// ============================================================================

/**
 * Get references to DOM elements and attach event listeners.
 * This runs when the page loads.
 */
const initializeApp = () => {
    // Get references to the input field and add button
    const taskInput = document.querySelector('#task-input');
    const addBtn = document.querySelector('#add-btn');
    
    // (T009) Handle Add button click
    // When user clicks the Add button, take the input text and add it as a task
    addBtn.addEventListener('click', () => {
        addTask(taskInput.value);
    });
    
    // (T012) Handle Enter key press in input field
    // When user presses Enter in the input field, add the task (same as clicking button)
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask(taskInput.value);
        }
    });
    
    // Initial render (empty list)
    renderUI();
    
    // Set focus to input field so user can immediately start typing
    taskInput.focus();
};

// ============================================================================
// Application Startup
// ============================================================================

// Run initialization when the DOM is fully loaded
// This ensures all HTML elements exist before we attach listeners
if (document.readyState === 'loading') {
    // Document is still being parsed
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    // Document already fully loaded
    initializeApp();
}
