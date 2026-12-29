import express from "express";
import { createBooking, getUserBookings, getAllBookings,updateBookingStatus, cancelBooking, confirmBooking, updateBookingDetails } from "../controllers/booking.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";
import { verify } from "crypto";

const bookingRouter = express.Router();

bookingRouter.post("/create", authMiddleware, createBooking);
bookingRouter.get("/my-bookings", authMiddleware, getUserBookings);
bookingRouter.get("/admin",authMiddleware,adminMiddleware,getAllBookings);
bookingRouter.put("/status/:id", authMiddleware, adminMiddleware, updateBookingStatus);
bookingRouter.delete("/cancel/:id", authMiddleware, cancelBooking);
bookingRouter.put("/confirm/:id", authMiddleware, confirmBooking);
bookingRouter.put("/update/:id", authMiddleware, updateBookingDetails);

export default bookingRouter;