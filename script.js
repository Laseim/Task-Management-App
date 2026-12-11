let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


const taskForm = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const category = document.getElementById("category");
const deadline = document.getElementById("deadline");
const status = document.getElementById("status");

const taskList = document.getElementById("taskList");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function getTaskStatus(task) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(task.deadline + "T00:00:00");

    if (task.status !== "Completed" && dueDate < today) {
        return "Overdue";
    }

    return task.status;
}


function renderTasks() {
    taskList.innerHTML = "";

    const selectedCategory = categoryFilter.value;
    const selectedStatus = statusFilter.value;


    const filteredTasks = tasks.filter(task => {
        const matchesCategory =
            selectedCategory === "All" ||
            task.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "All" ||
            getTaskStatus(task) === selectedStatus;

        return matchesCategory && matchesStatus;
    });


    if (filteredTasks.length === 0) {
        const message = document.createElement("li");
        message.textContent = "No tasks found.";
        taskList.appendChild(message);
        return;
    }


    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        const displayedStatus = getTaskStatus(task);


        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = task.taskName;

        const categoryText = document.createElement("p");
        categoryText.textContent = `Category: ${task.category}`;

        const deadlineText = document.createElement("p");
        deadlineText.textContent = `Deadline: ${task.deadline}`;

        const statusText = document.createElement("p");
        statusText.textContent = `Status: ${displayedStatus}`;

        details.append(name, categoryText, deadlineText, statusText);


        const statusDropdown = document.createElement("select");

        ["Pending", "In Progress", "Completed"].forEach(optionText => {
            const option = document.createElement("option");
            option.value = optionText;
            option.textContent = optionText;

            if (task.status === optionText) {
                option.selected = true;
            }

            statusDropdown.appendChild(option);
        });


        statusDropdown.addEventListener("change", () => {
            const taskToUpdate = tasks.find(item => item.id === task.id);

            if (taskToUpdate) {
                taskToUpdate.status = statusDropdown.value;
                saveTasks();
                renderTasks();
            }
        });

        li.append(details, statusDropdown);
        taskList.appendChild(li);
    });
}


taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newTask = {
        id: Date.now(),
        taskName: taskName.value.trim(),
        category: category.value,
        deadline: deadline.value,
        status: status.value
    };


    if (!newTask.taskName) {
        alert("Please enter a task name.");
        return;
    }


    tasks.push(newTask);


    saveTasks();
    renderTasks();


    taskForm.reset();
});


categoryFilter.addEventListener("change", renderTasks);

// 8. Filter by status
statusFilter.addEventListener("change", renderTasks);


renderTasks();

