import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    vehicle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vehicle",
        required: true
    },
    fullName: {
        type: String,
        required: true,
        trim:true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    pickupAddress: {
        type: String,
        required: true,
        trim: true
    },
    pickupDate: {
        type: Date,
        required: true,
    },
    pickupTime: {
        type: String,
        required: true,
    },
    dropAddress: {
        type: String,
        required: true,
        trim: true
    },
    dropDate: {
        type: Date,
        required: true
    },
    dropTime: {
        type: String,
        required: true
    },
    basePrice: {
        type: Number,
        required: true
    },
    durationHours: {
        type: Number,
        required: true
    },
    pricingType: {
        type: String,
        enum: ["hourly", "daily", "weekly", "monthly"],
        required: true
    },

    totalPrice: {
        type: Number,
        required: true
    },
    bookingType: {
        type: String, 
        enum:["request", "instant"],
        default: "request"
    },
    paymentStatus: {
        type: String,
        enum: ["pending", "paid"],
        default: "pending",
    },
    paymentMethod: {
        type: String,
        enum: [ "Cash","Razorpay"],
        default: "Cash",
    },
    transactionId: {
        type: String,
        default: "",
    },
    status: {
        type: String,
        enum: ["pending", "confirmed", "cancelled", "completed"],
        default: "pending"
    }
}, {timestamps: true});

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;