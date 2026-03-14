const express = require("express");
const router = express.Router();
const Problem = require("../models/Problem");

router.get("/problems", async (req, res) => {
  const problems = await Problem.find();
  res.json(problems);
});

router.post("/problems", async (req, res) => {
  const problem = new Problem(req.body);
  await problem.save();
  res.json(problem);
});

module.exports = router;