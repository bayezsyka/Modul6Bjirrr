// src/routes/authRoutes.js
import express from "express";
import { login, me, register } from "../controllers/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// REGISTER
router.post("/register", register);

// LOGIN
router.post("/login", login);

// GET USER INFO (protected)
router.get("/me", verifyToken, me);

export default router;
