import Booking from "../models/booking.model.js";
import Vehicle from "../models/vehicle.model.js";
import Pricing from "../models/pricing.model.js";
import { calculatePrice } from "../utils/calculatePrice.js";


// ✅ Create booking (with price calculation)
export const createBooking = async (req, res) => {

  try {
    console.log("BOOKING REQUEST:", req.body);

    const {
      vehicle: vehicleId,
      pickupDate,
      pickupTime,
      dropDate,
      dropTime,
    } = req.body;

    // 🚗 Find vehicle
    const vehicle = await Vehicle.findById(vehicleId);

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

// Combine pickup date + time
const requestedPickup = new Date(
  `${pickupDate.split("T")[0]}T${pickupTime}`
);

// Combine drop date + time
const requestedDrop = new Date(
  `${dropDate.split("T")[0]}T${dropTime}`
);

// Validate booking time
if (requestedDrop <= requestedPickup) {
  return res.status(400).json({
    success: false,
    message: "Drop date & time must be after pickup date & time.",
  });
}

// Fetch all active bookings for this vehicle
const existingBookings = await Booking.find({
  vehicle: vehicleId,
  status: {
    $in: ["confirmed"], // or ["pending","confirmed"] depending on your workflow
  },
});

// Check if any booking overlaps
const overlappingBooking = existingBookings.find((booking) => {

  const bookedPickup = new Date(
    `${booking.pickupDate.toISOString().split("T")[0]}T${booking.pickupTime}`
  );

  const bookedDrop = new Date(
    `${booking.dropDate.toISOString().split("T")[0]}T${booking.dropTime}`
  );

  return (
    requestedPickup < bookedDrop &&
    requestedDrop > bookedPickup
  );
});

if (overlappingBooking) {
  return res.status(400).json({
    success: false,
    message:
      "This vehicle is already booked for the selected date and time.",
  });
}

    console.log("Vehicle Found:", vehicle);
    console.log("Vehicle Type:", vehicle.type);

    // 💰 Find pricing
    const pricing = await Pricing.findOne({
     vehicle: vehicle._id,
    });

    if (!pricing) {
      return res.status(404).json({
        message: "Pricing not found",
      });
    }

    // 📅 Calculate days automatically
    // const start = new Date(pickupDate);
    // const end = new Date(dropDate);

    // if (end < start) {
    //   return res.status(400).json({
    //     message: "Drop date must be after pickup date",
    //   });
    // }

    // const timeDifference = end - start;

    // const days = Math.max(1, Math.ceil(
    //   timeDifference / (1000 * 60 * 60 * 24)
    // ));

    // 💵 Calculate price
    const priceData = calculatePrice({ pricing, pickupDate, pickupTime, dropDate, dropTime,  });
    console.log("USER:", req.user);
    console.log("Vehicle Found:", vehicle)
    console.log("Pricing Found:", pricing);
    console.log("Price Data:", priceData);

    // ✅ Create booking
    const booking = await Booking.create({

      ...req.body,

      user: req.user.id,

      basePrice: priceData.base,

      durationHours: priceData.hours,

      pricingType: priceData.pricingType,

      totalPrice: priceData.finalPrice,
      
    });

    console.log("BOOKING SAVED:", booking);

    // 🚗 Make unavailable
    // await Vehicle.findByIdAndUpdate(vehicleId, {
    //   available: false,
    // });

    res.status(201).json({
      success: true,
      booking,
      priceBreakdown: priceData,
    });

  } catch (error) {

    console.error("CREATE BOOKING ERROR:", error);
  
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get user bookings
export const getUserBookings = async (req, res) => { 
    try{
      const bookings = await Booking.find({ 
        user: req.user.id 
      })
      .populate("vehicle")
      .populate("user", "-password")
      .sort({ createdAt: -1 }); 

      res.status(200).json({
        success: true,
        bookings,
      })

    }catch(error){
      res.status(500).json({
        message: error.message,
      })
    }
  }; 

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
    .populate("vehicle");

    console.log("ADMIN BOOKINGS:", bookings);

    res.status(200).json({
      success: true,
      bookings,
    });

  }catch (error) {
    console.log(error);
    
    res.status(500).json({
    message: error.message,
    });
  }
};

// Update status (admin)
export const updateBookingStatus = async (req, res) => { 
  try{
    const { status } = req.body;

    const booking = await Booking.findById(req.params.id);
         
        if (!booking) {
          return res.status(404).json({
            message: "Booking not found",
          });
        }

        booking.status = status;

        await booking.save();
        res.status(200).json({
          success: true,
          message: "Booking status updated successfully",
          booking,
        });
    }catch(error){
      res.status(500).json({
        message:error.message,
      })
    }    
};

// Cancel
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ 
        message: "Booking not found" });
    }

    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Already cancelled" });
    }

    booking.status = "cancelled";
    await booking.save();

    res.json({ message: "Booking cancelled" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const confirmBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        paymentMethod: req.body.paymentMethod,
        paymentStatus: "paid",
        transactionId: req.body.transactionId,
        status: "confirmed",
      },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    res.json({
      success: true,
      booking,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateBookingDetails = async (req, res) => {
  try {
    console.log("Booking ID:", req.params.id);
    console.log("Request Body:", req.body);

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        fullName: req.body.fullName,
        email: req.body.email,
        phone: req.body.phone,
      },
      { new: true }
    );

    console.log("Updated Booking:", booking);

    res.json({
      success: true,
      booking,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};