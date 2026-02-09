import express from "express";

import { protect } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/adminMiddleware.js";
import { getAllPayments } from "../controllers/adminController.js";

const router = express.Router();

router.get("/payments", protect, isAdmin, getAllPayments);

export default router;
 