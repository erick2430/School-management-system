const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const cors = require("cors");

// Load env variables
dotenv.config({ path: path.resolve(__dirname, ".env") });

// DB connection
const connectDB = require("./src/config/db");
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
const authRoutes = require("./src/routes/authRoutes");

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Auth routes
app.use("/api/auth", authRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
