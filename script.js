// Get the task input field, add task button, and task list
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// Initialize an empty array to store tasks
let tasks = [];

// Load tasks from local storage
if (localStorage.getItem('tasks')) {
    tasks = JSON.parse(localStorage.getItem('tasks'));
    renderTasks();
}

// Add event listener to the add task button
addTaskBtn.addEventListener('click', addTask);

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText) {
        const task = {
            text: taskText,
            completed: false
        };
        tasks.push(task);
        taskInput.value = '';
        renderTasks();
        saveTasks();
    }
}

// Function to render tasks
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const taskHtml = `
            <li class="task ${task.completed ? 'completed' : ''}">
                ${task.text}
                <button class="remove-btn" data-index="${index}">X</button>
                <button class="complete-btn" data-index="${index}">&#10004;</button>
            </li>
        `;
        taskList.insertAdjacentHTML('beforeend', taskHtml);
    });
    const removeBtns = document.querySelectorAll('.remove-btn');
    const completeBtns = document.querySelectorAll('.complete-btn');
    removeBtns.forEach((btn) => {
        btn.addEventListener('click', removeTask);
    });
    completeBtns.forEach((btn) => {
        btn.addEventListener('click', completeTask);
    });
}

// Function to remove a task
function removeTask(event) {
    const index = event.target.dataset.index;
    tasks.splice(index, 1);
    renderTasks();
    saveTasks();
}

// Function to complete a task
function completeTask(event) {
    const index = event.target.dataset.index;
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
    saveTasks();
}

// Function to save tasks to local storage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}