const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },        // Task title
    completed: { type: Boolean, default: false },   // Is task completed?
    priority: { type: String, enum: ["Low","Medium","High"], default: "Low" },
    dueDate: { type: Date },                         // Optional due date
    inRecycleBin: { type: Boolean, default: false }

}, { timestamps: true });                            // Automatically adds createdAt and updatedAt

module.exports = mongoose.model("Task", taskSchema);
