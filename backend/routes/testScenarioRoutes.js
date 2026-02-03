const express = require("express");
const router = express.Router();
const TestScenario = require("../models/TestScenario");

// CREATE Test Scenario
router.post("/", async (req, res) => {
  try {
    const { useCaseId, title, description } = req.body;
    const scenario = new TestScenario({
      useCaseId,
      title,
      description,
      scenarioId: `SCN-${Date.now()}`,
    });

    await scenario.save();
    res.status(201).json(scenario);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET scenarios by Use Case
router.get("/:useCaseId", async (req, res) => {
  try {
    const scenarios = await TestScenario.find({
      useCaseId: req.params.useCaseId,
    });
    res.json(scenarios);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
