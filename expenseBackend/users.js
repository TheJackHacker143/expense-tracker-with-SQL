// Load environment variables from .env file
require("dotenv").config();

const express = require("express");
const app = express();

const bodyParser = require('body-parser'); // Used to parse form data (urlencoded)
const cors = require('cors');              // Allows frontend (different port) to access backend
const path = require('path');              // Helps in handling file paths safely

// Importing external route files
const paymentRoutes = require('../Cashfree_update_on_5.0.8/routes/paymentRoutes');
const db = require("./dbconnection"); // Sequelize DB connection
const usersRoutes = require("./routers/usersRouters");
const expenseRoutes = require("./routers/expenseRoutes");

// Importing model relationships (important for associations)
require("./models/userToexpense");
require("./models/ForgotPasswordRequests");
require("./models/userToForgotPasswordRequests");

// Importing Gemini AI SDK
const { GoogleGenAI } = require("@google/genai");

// Middleware to parse JSON body (same work as bodyParser.json())
app.use(express.json());

// Middleware to parse form data like: name=abc&age=20
app.use(bodyParser.urlencoded({ extended: true }));

// Makes "public" folder accessible directly in browser
app.use(express.static(path.join(__dirname, 'public')));

// Enable CORS so frontend (like localhost:5500) can call this backend
app.use(cors());


// Creating Gemini AI instance using API key from .env file
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// ================= GEMINI ROUTE =================
app.post("/ask", async (req, res) => {
  try {
    // Getting prompt from frontend request body
    const { prompt } = req.body;

    // If no prompt sent, return error
    if (!prompt) {
      return res.status(400).json({ response: "Prompt is required" });
    }

    // Calling Gemini model
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite", // Fast lightweight model
      contents: prompt,              // User question
    });

    // Sending Gemini response back to frontend
    res.json({ response: response.text });

  } catch (error) {
    console.log("Gemini Error:", error);

    // If AI fails, send server error
    res.status(500).json({ response: "Gemini failed to respond" });
  }
});


// ================= ROUTES =================

// All user-related routes will start with /users
app.use("/users", usersRoutes);

// Payment routes (like Cashfree callbacks etc.)
app.use('/', paymentRoutes);

// Premium-related routes
app.use("/premium", require("./routers/premiumRoutes"));

// Expense CRUD routes
app.use("/expense", expenseRoutes);

// Forgot password routes
app.use("/password", require("./routers/forgetpasswordrouter"));


// ================= DATABASE SYNC =================

// Sync Sequelize models with database
// force: false means it will NOT delete existing tables
db.sync({ force: false }).then(() => {

  // Start server only after DB is connected successfully
  app.listen(3000, () => {
    console.log("Server is running");
    console.log(`Server running at http://localhost:3000`);

    // Checking if API key loaded properly
    console.log(
      "Loaded Key:",
      process.env.OPENAI_API_KEY ? "Exists" : "Missing"
    );
  });

}).catch((err) => {
  // If DB connection fails
  console.log(err);
});