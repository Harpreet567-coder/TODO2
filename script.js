const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Load tasks on start
renderTasks();

// ENTER key event
taskInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        e.preventDefault();

        const text = taskInput.value.trim();
        if (!text) return;

        const task = {
            id: Date.now(),
            name: text,
            completed: false
        };

        tasks.push(task);
        saveTasks();
        renderTasks();

        taskInput.value = "";
    }
});

// Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render UI
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task-item";

        // LEFT SIDE
        const left = document.createElement("div");
        left.className = "task-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const span = document.createElement("span");
        span.innerText = task.name;

        if (task.completed) {
            span.classList.add("completed");
        }

        checkbox.onchange = () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        };

        left.appendChild(checkbox);
        left.appendChild(span);

        // ACTIONS
        const actions = document.createElement("div");
        actions.className = "actions";

        // ✏️ EDIT
        const edit = document.createElement("span");
        edit.innerText = "✏️";

        edit.onclick = () => {
            const newName = prompt("Edit task:", task.name);
            if (newName && newName.trim()) {
                task.name = newName.trim();
                saveTasks();
                renderTasks();
            }
        };

        // ❌ DELETE
        const del = document.createElement("span");
        del.innerText = "❌";

        del.onclick = () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        };

        actions.appendChild(edit);
        actions.appendChild(del);

        div.appendChild(left);
        div.appendChild(actions);

        taskList.appendChild(div);
    });
}