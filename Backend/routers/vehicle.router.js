import express from "express";
import { createVehicle, getVehicles, getVehicleBySlug , getVehicleById, updateVehicle, deleteVehicle } from "../controllers/vehicle.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const vehicleRouter = express.Router();

vehicleRouter.post("/", authMiddleware, adminMiddleware, createVehicle);
vehicleRouter.get("/", getVehicles);
vehicleRouter.get("/slug/:slug", getVehicleBySlug);
vehicleRouter.get("/:id", getVehicleById);
vehicleRouter.put("/:id", authMiddleware, adminMiddleware, updateVehicle);
vehicleRouter.delete("/:id", authMiddleware, adminMiddleware, deleteVehicle);

export default vehicleRouter;