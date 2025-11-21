import express from "express";
import { ThresholdsController } from "../controllers/thresholdsController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", ThresholdsController.list);
router.post("/", ThresholdsController.create);
router.get("/latest", ThresholdsController.latest);

// PROTECTED
router.post("/", verifyToken, ThresholdsController.create);

export default router;
