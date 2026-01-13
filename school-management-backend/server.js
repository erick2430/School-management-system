const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const cors = require("cors");

// Force load .env from backend root
dotenv.config({ path: path.resolve(__dirname, ".env") });

const connectDB = require("./src/config/db"); // db.js path

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
