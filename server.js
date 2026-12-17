const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let tasks = [];
let nextId = 1;

// Merr të gjitha detyrat
app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

// Shto detyrë
app.post("/api/tasks", (req, res) => {
    const { title } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: "Shkruaj një detyrë!"
        });
    }

    const task = {
        id: nextId++,
        title: title.trim(),
        completed: false
    };

    tasks.push(task);

    res.status(201).json(task);
});

// Ndrysho statusin e detyrës
app.patch("/api/tasks/:id", (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({
            message: "Detyra nuk u gjet!"
        });
    }

    task.completed = !task.completed;

    res.json(task);
});

// Fshi detyrën
app.delete("/api/tasks/:id", (req, res) => {
    tasks = tasks.filter(t => t.id !== Number(req.params.id));

    res.json({
        message: "Detyra u fshi!"
    });
});

app.listen(PORT, () => {
    console.log(`Serveri është aktiv: http://localhost:${PORT}`);
});