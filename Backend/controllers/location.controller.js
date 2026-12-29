import RentalLocation from "../models/location.model.js";


// Create
export const createLocation = async (req, res) => {
  try{
    const { name, address, city, state, pincode } = req.body;
    
    const location = await RentalLocation.create({
      name, 
      address, 
      city,
      state,
      pincode,
    });
    
    res.status(201).json({
      success: true,
      message: "Location added successfully",
      location,
    });
  }catch (error){
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
};

// Get all locations
export const getLocations = async (req, res) => {
  try{
    const locations = await RentalLocation.find();
    
    res.status(200).json({
      success: true,
      locations,
    });
  } catch (error){
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get vehicles at location
export const getVehiclesByLocation = async (req, res) => {
  const vehicles = await Vehicle.find({
    location: req.params.locationId,
    status: "available"
  });
  res.json(vehicles);
};