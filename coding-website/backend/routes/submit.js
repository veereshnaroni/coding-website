const express = require("express");
const router = express.Router();
const Submission = require("../models/Submission");

router.post("/submit", async (req, res) => {
  const submission = new Submission(req.body);
  await submission.save();
  res.json({ message: "Submission saved" });
});

module.exports = router;