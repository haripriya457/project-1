let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";
    saveTasks();
    displayTasks();
}

function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td style="${task.completed ? 'text-decoration:line-through; color:#ccc;' : ''}">
                ${task.text}
            </td>

            <td>
                <button class="complete-btn"
                onclick="toggleComplete(${index})">
                ${task.completed ? "Undo" : "Done"}
                </button>
            </td>

            <td>
                <button class="delete-btn"
                onclick="deleteTask(${index})">
                Delete
                </button>
            </td>
        `;

        taskList.appendChild(row);
    });
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}