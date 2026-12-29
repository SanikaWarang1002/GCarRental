import mongoose from "mongoose";

const pricingSchema = new mongoose.Schema({
    vehicle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vehicle",
        required: true,
        unique: true
    },
    pricePerHour: {
        type: Number,
        required: true,
    },

    pricePerDay: {
        type: Number,
        required: true
    },
    pricePerWeek:{
        type:Number,
        required: true
    },
    pricePerMonth: {
        type: Number,
        required: true,
    },
    surgeMultiplier: {
        type: Number,
        default :1
    },
    seasonalDiscount: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

const Pricing = mongoose.model("Pricing", pricingSchema);
export default Pricing;