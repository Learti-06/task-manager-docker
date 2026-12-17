const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

// Shfaq detyrat
async function loadTasks() {
    try {
        const response = await fetch("/api/tasks");
        const tasks = await response.json();

        taskList.innerHTML = "";

        emptyMessage.style.display =
            tasks.length === 0 ? "block" : "none";

        tasks.forEach(task => {
            const li = document.createElement("li");

            const title = document.createElement("span");
            title.className = "task-title";

            title.textContent = task.title;

            if (task.completed) {
                title.classList.add("completed");
            }

            const actions = document.createElement("div");
            actions.className = "task-actions";

            const doneButton = document.createElement("button");
            doneButton.className = "done-btn";
            doneButton.textContent = task.completed ? "Rikthe" : "Përfundo";

            doneButton.onclick = () => toggleTask(task.id);

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Fshi";

            deleteButton.onclick = () => deleteTask(task.id);

            actions.append(doneButton, deleteButton);
            li.append(title, actions);

            taskList.appendChild(li);
        });

    } catch (error) {
        console.error("Gabim gjatë ngarkimit:", error);
    }
}

// Shto detyrë
async function addTask() {
    const title = taskInput.value.trim();

    if (!title) {
        alert("Ju lutem shkruani një detyrë!");
        return;
    }

    try {
        const response = await fetch("/api/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        if (!response.ok) {
            throw new Error("Detyra nuk u shtua");
        }

        taskInput.value = "";
        loadTasks();

    } catch (error) {
        alert("Ndodhi një gabim!");
    }
}

// Përfundo ose rikthe detyrën
async function toggleTask(id) {
    await fetch(`/api/tasks/${id}`, {
        method: "PATCH"
    });

    loadTasks();
}

// Fshi detyrën
async function deleteTask(id) {
    const confirmDelete = confirm(
        "A dëshiron ta fshish këtë detyrë?"
    );

    if (!confirmDelete) return;

    await fetch(`/api/tasks/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}

// Shto detyrë edhe me Enter
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Ngarko detyrat kur hapet faqja
loadTasks();