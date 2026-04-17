
// Select DOM elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// State for storing tasks
let tasks = [];

// Function to render tasks
function renderTasks() {
  todoList.innerHTML = ''; // Clear the current list

  tasks.forEach((task, index) => {
    const listItem = document.createElement('li');
    listItem.textContent = task;

    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTask(index));

    listItem.appendChild(deleteBtn);
    todoList.appendChild(listItem);
  });
}

// Function to add a task
function addTask(event) {
  event.preventDefault();
  const newTask = todoInput.value.trim();

  if (newTask) {
    tasks = [...tasks, newTask]; // Use spread operator to add the new task
    todoInput.value = '';
    renderTasks();
  }
}

// Function to delete a task
function deleteTask(index) {
  tasks = [...tasks.slice(0, index), ...tasks.slice(index + 1)]; // Use spread operator to remove the task
  renderTasks();
}

// Event listener for form submission
todoForm.addEventListener('submit', addTask);
