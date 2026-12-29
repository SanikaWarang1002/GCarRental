// import dotenv from "dotenv";
// dotenv.config();
// console.log("RUNNING FILE:", process.cwd());
// console.log("DEBUG ROUTE VERSION: 123");
// console.log("CURRENT INDEX.JS IS RUNNING");
import "dotenv/config";

// console.log("KEY:", process.env.RAZORPAY_KEY_ID);
// console.log("SECRET:", process.env.RAZORPAY_SECRET);

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// Routes
import userRouter from "./Backend/routers/user.router";
import vehicleRouter from "./Backend/routers/vehicle.router";
import bookingRouter from "./Backend/routers/booking.router";
import pricingRouter from "./Backend/routers/pricing.router";
import locationRouter from "./Backend/routers/location.router";
import paymentRouter from "./Backend/routers/payemt.router";

const PORT = process.env.PORT || 8000;

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res)=>{
    res.send("Backend is working");
})

// app.get("/debug-check-123", (req, res) => {
//   console.log("DEBUG ROUTE WAS HIT");
//   res.send("UPDATED INDEX FILE IS WORKING");
// });

// console.log(
//   "DEBUG ROUTE REGISTERED:",
//   app.router.stack.some(
//     (layer) => layer.route?.path === "/debug-check-123"
//   )
// );

app.get("/api/v1/test", (req, res) => {
  res.json({
    success: true,
    message: "API is working!"
  });
});



app.use("/api/v1/users", userRouter);
app.use("/api/v1/vehicles", vehicleRouter);
app.use("/api/v1/bookings", bookingRouter);
app.use("/api/v1/pricing", pricingRouter);
app.use("/api/v1/locations", locationRouter);
app.use("/api/v1/payments", paymentRouter);

app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
});

// mongoose.connect("mongodb://127.0.0.1:27017/vehicle-rental")
//   .then(() => {
//     console.log("Connected to Mongo DB");
//   })
//   .catch(err => {
//     console.error("Something went wrong while connecting to MongoDB");
// });

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB Atlas");
  })
  .catch(err => {
    console.error("Something went wrong while connecting to MongoDB", err.message);
});