// Get DOM elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// Add event listeners
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// Function to add a new to-do
function addTodo() {
    const todoText = todoInput.value.trim();
    
    if (todoText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create list item
    const li = document.createElement('li');
    li.className = 'todo-item';

    // Create checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'checkbox';
    checkbox.addEventListener('change', (e) => {
        li.classList.toggle('completed');
    });

    // Create text span
    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todoText;

    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        li.remove();
        updateEmptyState();
    });

    // Append elements
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);

    // Clear input
    todoInput.value = '';
    todoInput.focus();
    
    updateEmptyState();
}

// Function to show/hide empty state message
function updateEmptyState() {
    if (todoList.children.length === 0) {
        const emptyMsg = document.createElement('li');
        emptyMsg.className = 'empty-state';
        emptyMsg.textContent = 'No tasks yet. Add one to get started!';
        todoList.appendChild(emptyMsg);
    } else {
        const emptyState = todoList.querySelector('.empty-state');
        if (emptyState) {
            emptyState.remove();
        }
    }
}

// Initialize empty state
updateEmptyState();
