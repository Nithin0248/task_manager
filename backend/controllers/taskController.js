const { validationResult } = require("express-validator");
const Task = require("../models/Task");

// POST /api/tasks
exports.createTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const { title, description, dueDate, priority, status } = req.body;
    const task = await Task.create({
      user: req.user._id,
      title,
      description,
      dueDate,
      priority,
      status,
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/tasks?search=&status=&priority=&sortBy=&order=
exports.getTasks = async (req, res) => {
  try {
    const { search, status, priority, sortBy, order } = req.query;

    const query = { user: req.user._id }; // only MY tasks

    if (search) query.title = { $regex: search, $options: "i" }; // case-insensitive
    if (status) query.status = status;
    if (priority) query.priority = priority;

    const sortField = sortBy === "dueDate" ? "dueDate" : "createdAt";
    const sortOrder = order === "asc" ? 1 : -1;

    const tasks = await Task.find(query).sort({ [sortField]: sortOrder });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/tasks/stats  (for the dashboard cards)
exports.getStats = async (req, res) => {
  try {
    const filter = { user: req.user._id };
    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(filter),
      Task.countDocuments({ ...filter, status: "Pending" }),
      Task.countDocuments({ ...filter, status: "In Progress" }),
      Task.countDocuments({ ...filter, status: "Completed" }),
    ]);
    res.json({ total, pending, inProgress, completed });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PUT /api/tasks/:id
exports.updateTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    // Pick only the fields a user is allowed to change
    const { title, description, dueDate, priority, status } = req.body;
    const updates = { title, description, dueDate, priority, status };
    Object.keys(updates).forEach(
      (k) => updates[k] === undefined && delete updates[k]
    );

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id }, // id AND owner must match
      updates,
      { returnDocument: "after", runValidators: true }
    );

    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid task id" });
    }
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PATCH /api/tasks/:id/status
exports.updateTaskStatus = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { status: req.body.status },
      { returnDocument: "after", runValidators: true }
    );

    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid task id" });
    }
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid task id" });
    }
    res.status(500).json({ message: "Server error", error: err.message });
  }
};