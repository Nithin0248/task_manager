const express = require("express");
const { body } = require("express-validator");
const { protect } = require("../middleware/authMiddleware");
const {
  createTask,
  getTasks,
  getStats,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

router.use(protect); // every route below requires login

const statuses = ["Pending", "In Progress", "Completed"];
const priorities = ["Low", "Medium", "High"];

const createRules = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("dueDate").isISO8601().withMessage("Enter a valid due date"),
  body("priority").optional().isIn(priorities).withMessage("Invalid priority"),
  body("status").optional().isIn(statuses).withMessage("Invalid status"),
];

const updateRules = [
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  body("dueDate").optional().isISO8601().withMessage("Enter a valid due date"),
  body("priority").optional().isIn(priorities).withMessage("Invalid priority"),
  body("status").optional().isIn(statuses).withMessage("Invalid status"),
];

router.route("/").get(getTasks).post(createRules, createTask);
router.get("/stats", getStats); // must be before "/:id"
router.route("/:id").put(updateRules, updateTask).delete(deleteTask);
router.patch(
  "/:id/status",
  body("status").isIn(statuses).withMessage("Invalid status"),
  updateTaskStatus
);

module.exports = router;