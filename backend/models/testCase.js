const mongoose = require("mongoose");

const testCaseSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: false, 
  },
  testCaseId: String,
  title: String,
  expectedResult: String,
  module: String,
});

module.exports = mongoose.model("TestCase", testCaseSchema);
