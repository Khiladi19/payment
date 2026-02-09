import express from "express";
import {
  addPayment,
  getMyPayments,
  updatePayment,
  deletePayment
} from "../controllers/paymentController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.post("/", addPayment);
router.get("/", getMyPayments);
router.put("/:id", updatePayment);
router.delete("/:id", deletePayment);

export default router;
