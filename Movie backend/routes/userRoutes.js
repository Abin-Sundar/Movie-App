const express = require("express");
const router = express.Router();
const User = require("../models/userModel");
const jwt = require('jsonwebtoken')


router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    // find user by username
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // check password
    if (user.password !== password) {
      return res.status(400).json({ message: "Wrong password" });
    }

    // success
    const payload = {uname:req.body.username, pwd:req.body.password};
    const token = jwt.sign(payload, "secret");
    res.status(200).send({message:"login successsful", usertoken:token})

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;



































