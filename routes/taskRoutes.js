const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();

// Create task (protected)
router.post("/", auth, async (req, res) => {
  const task = new Task({
    title: req.body.title,
    assignedTo: req.user.id
  });

  await task.save();
  res.json(task);
});

// Get tasks of logged-in user
router.get("/", auth, async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user.id });
  res.json(tasks);
});

module.exports = router;
