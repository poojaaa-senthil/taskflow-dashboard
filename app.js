const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const themeBtn = document.getElementById("themeBtn");
const toast = document.getElementById("toast");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Toast Notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update Dashboard Stats
function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const active = total - completed;

    totalTasks.textContent = total;
    activeTasks.textContent = active;
    completedTasks.textContent = completed;

    const progress =
        total === 0
            ? 0
            : Math.round((completed / total) * 100);

    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${progress}%`;
}

// Render Tasks
function renderTasks() {

    taskList.innerHTML = "";

    const searchTerm =
        searchInput.value.toLowerCase();

    let filteredTasks = tasks.filter(task =>
        task.text.toLowerCase().includes(searchTerm)
    );

    if (currentFilter === "active") {
        filteredTasks =
            filteredTasks.filter(
                task => !task.completed
            );
    }

    if (currentFilter === "completed") {
        filteredTasks =
            filteredTasks.filter(
                task => task.completed
            );
    }

    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <div class="task-card">
                <div class="task-info">
                    <h3>No Tasks Found</h3>
                    <p>Add a task to get started 🚀</p>
                </div>
            </div>
        `;

        updateStats();
        return;
    }

    filteredTasks.forEach(task => {

        const priorityClass =
            task.priority.toLowerCase();

        const taskCard =
            document.createElement("div");

        taskCard.className = `task-card ${
            task.completed
                ? "completed-task"
                : ""
        }`;

        taskCard.innerHTML = `
            <div class="task-info">

                <h3>${task.text}</h3>

                <p>
                    Due:
                    ${
                        task.date
                            ? task.date
                            : "No Date"
                    }
                </p>

                <br>

                <span class="priority ${priorityClass}">
                    ${task.priority}
                </span>

            </div>

            <div class="actions">

                <button
                    class="complete-btn"
                    onclick="toggleTask(${task.id})"
                >
                    ✓
                </button>

                <button
                    class="edit-btn"
                    onclick="editTask(${task.id})"
                >
                    ✎
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})"
                >
                    🗑
                </button>

            </div>
        `;

        taskList.appendChild(taskCard);
    });

    updateStats();
}

// Add Task
addTaskBtn.addEventListener("click", () => {

    const text =
        taskInput.value.trim();

    const priority =
        priorityInput.value;

    const date =
        dueDateInput.value;

    if (!text) {
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        text,
        priority,
        date,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    dueDateInput.value = "";

    showToast("Task Added Successfully");
});

// Delete Task
function deleteTask(id) {

    tasks = tasks.filter(
        task => task.id !== id
    );

    saveTasks();
    renderTasks();

    showToast("Task Deleted");
}

// Toggle Complete
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed =
                !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();

    showToast("Task Updated");
}

// Edit Task
function editTask(id) {

    const task =
        tasks.find(
            task => task.id === id
        );

    const updatedText =
        prompt(
            "Edit Task",
            task.text
        );

    if (
        updatedText &&
        updatedText.trim()
    ) {

        task.text =
            updatedText.trim();

        saveTasks();
        renderTasks();

        showToast("Task Edited");
    }
}

// Search
searchInput.addEventListener(
    "input",
    renderTasks
);

// Filters
document
    .querySelectorAll(".filter-btn")
    .forEach(btn => {

        btn.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(
                        ".filter-btn"
                    )
                    .forEach(button =>
                        button.classList.remove(
                            "active"
                        )
                    );

                btn.classList.add(
                    "active"
                );

                currentFilter =
                    btn.dataset.filter;

                renderTasks();
            }
        );
    });

// Theme Toggle
themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light-theme"
        );

        localStorage.setItem(
            "theme",
            document.body.classList.contains(
                "light-theme"
            )
                ? "light"
                : "dark"
        );
    }
);

// Load Saved Theme
const savedTheme =
    localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add(
        "light-theme"
    );
}

// Initial Render
renderTasks();
const monthYear = document.getElementById("monthYear");
const calendarDays = document.getElementById("calendarDays");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

let currentDate = new Date();

function renderCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  monthYear.textContent =
    currentDate.toLocaleString("default", {
      month: "long",
      year: "numeric",
    });

  calendarDays.innerHTML = "";

  for (let i = 0; i < firstDay; i++) {
    calendarDays.innerHTML += "<div></div>";
  }

  for (let day = 1; day <= lastDate; day++) {
    const dayBox = document.createElement("div");
    dayBox.textContent = day;

    const today = new Date();

    if (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      dayBox.classList.add("today");
    }

    calendarDays.appendChild(dayBox);
  }
}

prevMonth.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
});

nextMonth.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
});

renderCalendar();