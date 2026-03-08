const express = require("express");
const router = express.Router();
const registerUser = require("../models/registerModel")

// REGISTER USER
router.post("/newuser", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingUser = await registerUser.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create new user (password stored directly)
    const newUser = new registerUser({
        username,
        email,
        password
    });

    await newUser.save();

    res.status(201).json({ message: "Registered Successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;