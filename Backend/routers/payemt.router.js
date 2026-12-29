import express from "express";
import {createOrder, getAllPayments, verifyPayment} from "../controllers/payment.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const paymentRouter = express.Router();

paymentRouter.post("/create-order", authMiddleware, createOrder);
paymentRouter.post("/verify-payment", authMiddleware, verifyPayment);
paymentRouter.get("/admin", authMiddleware, adminMiddleware, getAllPayments)

export default paymentRouter;