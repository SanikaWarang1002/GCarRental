import Pricing from "../models/pricing.model.js";
import Vehicle from "../models/vehicle.model.js";
import { calculatePrice as calculateRentalPrice } from "../utils/calculatePrice.js";

// ✅ Create pricing rule
export const createPricing = async (req, res) => {
  try {
    const pricing = await Pricing.create(req.body);
    res.status(201).json({ success: true, pricing });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get all pricing rules
export const getPricingRules = async (req, res) => {
  try {
    const pricing = await Pricing.find().populate("vehicle");
    res.json(pricing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get pricing by vehicle type
export const getPricingByType = async (req, res) => {
  try {
    const pricing = await Pricing.findOne({
      vehicleType: req.params.type
    });

    if (!pricing) {
      return res.status(404).json({ message: "Pricing not found" });
    }

    res.json(pricing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update pricing rule
export const updatePricing = async (req, res) => {
  try {
    const updated = await Pricing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete pricing rule
export const deletePricing = async (req, res) => {
  try {
    await Pricing.findByIdAndDelete(req.params.id);
    res.json({ message: "Pricing rule deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Calculate price

export const calculatePrice = async (req, res) => {
  try {
    const { vehicleId, days } = req.body;

    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    const pricing = await Pricing.findOne({
      vehicleType: vehicle.type
    });

    if (!pricing) {
      return res.status(404).json({ message: "Pricing not found" });
    }

    const result = calculateRentalPrice({
      pricing,
      days
    });

    res.json(result);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};