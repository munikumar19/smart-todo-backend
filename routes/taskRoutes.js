const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// GET all tasks (exclude tasks in recycle bin)
router.get("/", async (req, res) => {
    try {
        const tasks = await Task.find({ inRecycleBin: false }).sort({ dueDate: 1 });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new task
router.post("/", async (req, res) => {
    const task = new Task(req.body);
    try {
        const savedTask = await task.save();
        res.status(201).json(savedTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT update a task (complete or edit)
router.put("/:id", async (req, res) => {
    try {
        // If task is completed, mark it in recycle bin
        const updateData = req.body.completed ? { ...req.body, inRecycleBin: true } : req.body;
        const updatedTask = await Task.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json(updatedTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Move task to recycle bin (delete)
router.put("/delete/:id", async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { inRecycleBin: true },
            { new: true }
        );
        res.json(deletedTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Restore task from recycle bin
router.put("/restore/:id", async (req, res) => {
    try {
        const restoredTask = await Task.findByIdAndUpdate(
            req.params.id,
            { inRecycleBin: false, completed: false },
            { new: true }
        );
        res.json(restoredTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Permanently delete a task
router.delete("/:id", async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: "Task permanently deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
