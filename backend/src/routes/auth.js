import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
 // Sequelize model

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ msg: "All fields required" });
    }

    // check if exists
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ msg: "User already exists" });

    const hash = await bcrypt.hash(password, 10);
    
    const newUser = await User.create({
      email,
      passwordHash: hash,
      role
    });

    res.json({ msg: "User registered", id: newUser.id });
  } catch (err) {
    res.status(500).json({ msg: "user not registerd", error: err.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) 
      return res.status(404).json({ msg: "User not found" });

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) 
      return res.status(401).json({ msg: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token, role: user.role });
  } catch (err) {
    res.status(500).json({ msg: "user not found ", error: err.message });
  }
});

export default router;
