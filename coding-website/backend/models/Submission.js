const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema({
  user: String,
  problem: String,
  code: String,
  result: String
});

module.exports = mongoose.model("Submission", SubmissionSchema);