const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
const PORT = 5000;
const DATA_FILE = './tasks.json';

app.use(cors());
app.use(express.json());

const readData = () => {
    if (!fs.existsSync(DATA_FILE)) return [];
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
};

const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

app.get('/tasks', (req, res) => {
    res.json(readData());
});

app.post('/tasks', (req, res) => {
    const tasks = readData();
    const newTask = {
        id: Date.now(),
        title: req.body.title,
        completed: false,
        owner: "Argiansyah"
    };
    tasks.push(newTask);
    writeData(tasks);
    res.status(201).json(newTask);
});

app.delete('/tasks/:id', (req, res) => {
    let tasks = readData();
    tasks = tasks.filter(t => t.id !== parseInt(req.params.id));
    writeData(tasks);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`GianNews Backend running at http://localhost:${PORT}`);
});