const express = require("express");
const router = express.Router();

// ✅ Correct path to auth controller
const { register, login } = require('../modules/auth/authController');


// POST /api/auth/register
router.post("/register", register);

// POST /api/auth/login
router.post("/login", login);

module.exports = router;
