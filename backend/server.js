require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const seedTestCases = require("./template/seedTestCase");
const TestCase = require("./models/testCase");  
const testScenarioRoutes = require("./routes/testScenarioRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));


function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1]; // Bearer <token>
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRETCODE);
    req.userId = decoded.userId; // attach userId to request
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}
app.use("/test-scenarios", authMiddleware, testScenarioRoutes);

// Protected route example
/*app.get("/projects/:userId", authMiddleware, async (req, res) => {
  try {
    // Optional: enforce that userId in token matches the requested userId
    if (req.params.userId !== req.userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const projects = await Project.find({ userId: req.params.userId });
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}); */

// db
mongoose.connect("mongodb://localhost:27017/loginApp")
  .then(async() =>{
    console.log("MongoDB Connected");
  await seedTestCases();
  })
  .catch(err => console.log(err));

// User Schema
const userSchema = new mongoose.Schema({
  username: String,
  password: String,
});
const User = mongoose.model("User", userSchema);

// Project Schema
const projectSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: { type: String, required: true },
  projectTypes: [String],          
  framework: String,
  function: String,
  testingType: String,
  developmentMethodology: {
    type: String,
    enum: ["Traditional", "Agile"],
  },
  webDetails: {                    
    appUrl: { type: String, default: "" },
    frontendTech: { type: String, default: "" },
    browsers: { type: [String], default: [] },
  },
  mobileDetails: {
    platform: { type: String, default: "" },
    deviceTypes: { type: [String], default: [] },
    appType: { type: String, default: "" },
    osVersion: { type: String, default: "" },
  },

  apiDetails: {
    baseUrl: { type: String, default: "" },
    apiVersion: { type: String, default: "" },
    requestFormat: { type: String, default: "" },
    responseFormat: { type: String, default: "" },
  },

  desktopDetails: {
    os: { type: [String], default: [] },
    architecture: { type: String, default: "" },
    dependencies: { type: String, default: "" },
  },

}, { timestamps: true });
const Project = mongoose.model("Project", projectSchema);

// TestCase Schema
/*const testCaseSchema = new mongoose.Schema({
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
module.exports = mongoose.model("TestCase", testCaseSchema);  */

// Get Test Cases by Module Name
app.get("/testcases/module/:moduleName", async (req, res) => {
  const { moduleName } = req.params;

  try {
    const testCases = await TestCase.find({ module: moduleName });

    if (testCases.length === 0) {
      return res.json({ message: "No test cases found for this module" });
    }

    res.json(testCases);
  } catch (err) {
    console.error("Error fetching test cases:", err);
    res.status(500).json({ message: "Server error" });
  }
});
/*app.listen(5000, () => console.log("Server running on port 5000"));*/

// Auth
app.post("/signup", async (req, res) => {
  /**
 * @swagger
 * /signup:
 *   post:
 *     summary: User signup
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Signup successful
 */

  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ message: "Missing fields" });

  const existing = await User.findOne({ username });
  if (existing)
    return res.status(400).json({ message: "User already exists" });
    const hashedPassword = await bcrypt.hash(password, 10);

  await new User({ username, password: hashedPassword }).save();
  res.json({ message: "Signup successful" });
});


app.post("/login", async (req, res) => {
  /**
 * @swagger
 * /login:
 *   post:
 *     summary: User login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */

  const { username, password } = req.body;

  const user = await User.findOne({ username});
  if (!user)
    return res.status(401).json({ message: "Invalid credentials" });
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch)
    return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRETCODE,
    { expiresIn: "2h" }
  );
  res.json({message: "Login successful",token,  });
});

// Projects
app.post("/projects", authMiddleware, async (req, res) => {
   try {
    const project = new Project({
      ...req.body,
      userId: req.userId
    });
    
  /*console.log("Incoming project:", req.body);*/ 
  //const project = new Project(req.body);
  await project.save();
  res.json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create project" });
  }
});

app.get("/projects", authMiddleware, async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.userId });
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.delete("/projects/:id", authMiddleware, async (req, res) => {
  try{
  const project = await Project.findOne({
      _id: req.params.id,
      userId: req.userId
    });

    if (!project) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await project.deleteOne();
  res.json({ message: "Deleted" });
   } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get Test Cases by Project ID
app.get("/testcases/:projectId", authMiddleware, async (req, res) => {
  try {
    const { projectId } = req.params;
    const testCases = await TestCase.find({
      projectId: new mongoose.Types.ObjectId(projectId)
  });
      res.json(testCases);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
    });

    /*app.get("/testcases/module/:moduleName", authMiddleware, async (req, res) => {
  const { moduleName } = req.params;
  try {
    const testCases = await TestCase.find({ module: moduleName });
    if (testCases.length === 0) {
      return res.json({ message: "No test cases found for this module" });
    }
    res.json(testCases);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});*/

// test case
app.post("/testcases", authMiddleware, async (req, res) => {
  try {
    const testCase = new TestCase(req.body);
    await testCase.save();
    res.json(testCase);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Failed to create test case" });
  }
});

// server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
