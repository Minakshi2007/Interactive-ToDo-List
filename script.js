
const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");

const completedCount = document.getElementById("completedCount");

const emptyMessage = document.getElementById("emptyMessage");

const clearBtn = document.getElementById("clearBtn");


// Get tasks from LocalStorage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Save tasks in LocalStorage

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// Display Tasks

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();

            displayTasks();

        });


        // Task Text

        const span = document.createElement("span");

        span.textContent = task.text;


        // Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "deleteBtn";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {

                return item.id !== task.id;

            });

            saveTasks();

            displayTasks();

        });


        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });


    // Update Counter

    taskCount.textContent = "Total Tasks: " + tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    completedCount.textContent = "Completed: " + completed;


    // Empty Message

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";

}


// Add New Task

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task!");

        return;

    }

    const newTask = {

        id: Date.now(),

        text: text,

        completed: false

    };

    tasks.push(newTask);

    saveTasks();

    displayTasks();

    taskInput.value = "";

}


// Add Button Click

addBtn.addEventListener("click", addTask);


// Enter Key Event

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


// Clear All Tasks

clearBtn.addEventListener("click", function() {

    if (tasks.length === 0) return;

    const confirmClear = confirm("Delete all tasks?");

    if (confirmClear) {

        tasks = [];

        saveTasks();

        displayTasks();

    }

});


// Load Tasks When Page Opens

displayTasks();
