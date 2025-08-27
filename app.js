// Select elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Load saved tasks from local storage
document.addEventListener('DOMContentLoaded', loadTasks);

// Add a new task
addTaskBtn.addEventListener('click', addTask);
taskList.addEventListener('click', handleTaskActions);

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    // Check if task already exists
    const existingTaskIndex = Array.from(taskList.children).findIndex(
        item => item.firstChild.textContent === taskText
    );

    // If task exists, remove it from current position
    if (existingTaskIndex !== -1) {
        taskList.children[existingTaskIndex].remove();
        removeTaskFromStorage(taskText);
    }

    // Create task and add it to the top
    const taskItem = createTaskElement(taskText);
    taskList.prepend(taskItem); // Adds task at the top of the list
    saveTask(taskText);
    taskInput.value = '';
}


function handleTaskActions(e) {
    const item = e.target;
    if (item.tagName === 'BUTTON') {
        deleteTask(item);
    } else if (item.tagName === 'LI') {
        toggleComplete(item);
    }
}

function createTaskElement(taskText) {
    const li = document.createElement('li');
    li.textContent = taskText;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    li.appendChild(deleteBtn);

    return li;
}

function toggleComplete(taskItem) {
    taskItem.classList.toggle('completed');
}

function deleteTask(deleteBtn) {
    const taskItem = deleteBtn.parentElement;
    taskItem.remove();
    removeTaskFromStorage(taskItem.firstChild.textContent);
}

function saveTask(taskText) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(taskText);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(taskText => {
        const taskItem = createTaskElement(taskText);
        taskList.appendChild(taskItem);
    });
}

function removeTaskFromStorage(taskText) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks = tasks.filter(task => task !== taskText);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
