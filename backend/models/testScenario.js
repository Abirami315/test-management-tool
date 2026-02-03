const mongoose = require("mongoose");

const testScenarioSchema = new mongoose.Schema(
  {
    useCaseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UseCase",
      required: true,
    },
    scenarioId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("TestScenario", testScenarioSchema);
