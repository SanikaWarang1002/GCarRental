import Vehicle from "../models/vehicle.model.js";
import slugify from "slugify";

// Create
export const createVehicle = async (req, res) => {
  try {
    req.body.slug = slugify(req.body.name, {
      lower: true,
    });
    
    const vehicle = await Vehicle.create(req.body);

    res.status(201).json({
      success: true,
      vehicle,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all
export const getVehicles = async (req, res) => {
  try {
    const { type, location, brand, available } = req.query;

    const filter = {};

    if (type) filter.type = type;

    if (location) filter.location = location;

    if (brand) filter.brand = brand;

    if (available) filter.status = "available";

    const vehicles = await Vehicle.find(filter);

    res.status(200).json({
      success: true,
      vehicles,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single
export const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    res.status(200).json({
      success: true,
      vehicle,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update
export const updateVehicle = async (req, res) => {
  try {
    const updatedVehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      updatedVehicle,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete
export const deleteVehicle = async (req, res) => {
  try {
    await Vehicle.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Vehicle deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const calculatePrice = async (req, res) => {
  try {

    const {
      vehicleId,
      pickupDate,
      pickupTime,
      dropDate,
      dropTime
    } = req.body;

    const vehicle = await Vehicle.findById(vehicleId);

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found"
      });
    }

    const pricing = await Pricing.findOne({
      vehicleType: vehicle.type
    });

    if (!pricing) {
      return res.status(404).json({
        message: "Pricing not found"
      });
    }

    const result = calculateRentalPrice({
      pricing,
      pickupDate,
      pickupTime,
      dropDate,
      dropTime
    });

    res.json(result);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

export const getVehicleBySlug = async (req, res) => {

  try {

    const vehicle = await Vehicle.findOne({
      slug: req.params.slug,
    });

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    res.status(200).json({
      success: true,
      vehicle,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};