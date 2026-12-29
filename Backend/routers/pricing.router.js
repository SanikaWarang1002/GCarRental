import express from "express";
import { createPricing, getPricingRules, getPricingByType, updatePricing, deletePricing, calculatePrice } from "../controllers/pricing.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const pricingRouter = express.Router();

// 🔐 Admin routes
pricingRouter.post("/", authMiddleware, adminMiddleware, createPricing);
pricingRouter.put("/:id", authMiddleware, adminMiddleware, updatePricing);
pricingRouter.delete("/:id", authMiddleware, adminMiddleware, deletePricing);

// 💰 Price calculation
pricingRouter.post("/calculate", authMiddleware, calculatePrice);

// 🌍 Public routes
pricingRouter.get("/", getPricingRules);
pricingRouter.get("/:type", getPricingByType);


export default pricingRouter;