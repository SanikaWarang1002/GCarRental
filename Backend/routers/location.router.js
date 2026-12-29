import express from "express";
import { createLocation, getLocations} from "../controllers/location.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const locationRouter = express.Router();

locationRouter.post("/create",authMiddleware,adminMiddleware, createLocation);
locationRouter.get("/", getLocations);
// locationRouter.get("/:locationId/vehicles", getVehiclesByLocation);

export default locationRouter;