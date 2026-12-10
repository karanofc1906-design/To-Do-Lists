
// Select HTML Elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const message = document.getElementById("message");

// Add Task Function
function addTask() {

    let taskValue = taskInput.value.trim();

    // Empty Input Validation
    if (taskValue === "") {
        message.innerText = "Please enter a task!";
        return;
    }

    message.innerText = "";

    // Create New List Item
    const li = document.createElement("li");

    // Create Task Text
    const span = document.createElement("span");
    span.innerText = taskValue;
    span.classList.add("task-text");

    // Mark Task Completed
    span.addEventListener("click", function() {
        li.classList.toggle("completed");
    });

    // Create Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");

    // Delete Task
    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCount();
    });

    // Add Elements to List
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // Clear Input
    taskInput.value = "";

    // Update Total Tasks
    updateCount();
}

// Update Task Counter
function updateCount() {
    taskCount.innerText = taskList.children.length;
}

// Add Task Button Event
addBtn.addEventListener("click", addTask);

// Enter Key Event
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
