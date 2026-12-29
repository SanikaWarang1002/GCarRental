import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    brand: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    passengers: {
      type: Number,
      required: true,
    },

    luggage: {
      type: Number,
      required: true,
    },

    transmission: {
      type: String,
      enum: ["Auto", "Manual"],
      default: "Auto",
    },

    location: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["available", "rented", "maintenance"],
      default: "available",
    },
    rating: {
      type: Number,
      default: 5,
    },

    reviews: {
      type: Number,
      default: 0,
    },

    features: {
      type: [String],
      default: [],
    },

    slug: {
      type: String,
      unique: true,
    },

    doors: {
      type: Number,
      default: 4,
    },
    images: [{
      type: String,
    }],
    video: {
      type: String,
    }

  },
  { timestamps: true }
);

const Vehicle = mongoose.model("Vehicle", vehicleSchema);

export default Vehicle;