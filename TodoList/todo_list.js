
// Step 1: Access HTML Elements

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");


// Step 2: Initialize Empty Array

let tasks = [];


// Step 3: Add Task Function

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText !== "") {

        tasks.push({ text: taskText });

        taskInput.value = "";

        displayTasks();
    }
}


// Step 4: Display Tasks Function

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `<input type="checkbox" id="task-${index}" ${task.completed ? "checked" : ""}>
            <label for="task-${index}">${task.text}</label>`;

        li.querySelector("input").addEventListener("change", () => toggleTask(index));

        taskList.appendChild(li);
    });
}


// Step 5: Toggle Task Function

function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    displayTasks();
}


// Step 6: Clear Completed Tasks Function

function clearCompletedTasks() {

    tasks = tasks.filter(task => !task.completed);

    displayTasks();
}


// Step 7: Add Event Listeners

addTaskBtn.addEventListener("click", addTask);

clearCompletedBtn.addEventListener("click", clearCompletedTasks);


// Step 8: Display Initial Tasks

displayTasks();
