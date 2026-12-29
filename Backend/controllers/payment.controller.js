import Razorpay from "razorpay";
import crypto from "crypto";
import Payment from "../models/payment.model.js";
import Booking from "../models/booking.model.js";

// console.log("KEY : ",process.env.RAZORPAY_KEY_ID);
// console.log("SECRET : ",process.env.RAZORPAY_SECRET);

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
})


// Create order
export const createOrder = async(req, res) => {
  try{
    const { amount } = req.body;

    const usdToInr = 86;
    const amountInInr = amount * usdToInr;

    const options = {
      amount: Math.round(amountInInr * 100),
      currency: "INR", 
      receipt: `receipt_${Date.now()}`, 
    };

    const order = await razorpay.orders.create(options);

    res.status(200).json({
      success: true,
      order,
    });

    console.log(order);

  } catch(error){
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Order creation failed",
    });
  }
};

export const createPricing = async (req, res) => {
  try {
    console.log("PRICING BODY:", req.body);

    const pricing = await Pricing.create(req.body);

    res.status(201).json({
      success: true,
      pricing,
    });

  } catch (error) {
    console.log("PRICING ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// Get payments
export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("booking")
      .sort({ createdAt: -1 });

      console.log(payments);

    res.status(200).json({
      success: true,
      payments,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// export const getAllPayments = async (req, res) => {
//   try {
//     console.log("INSIDE GET PAYMENTS");

//     const payments = await Payment.find();

//     console.log(payments);

//     res.status(200).json({
//       success: true,
//       payments,
//     });

//   } catch (error) {
//     console.log("ERROR:");
//     console.log(error);

//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };


// Verify payment
export const verifyPayment = async(req, res) =>{
  try{
    const{razorpay_order_id, razorpay_payment_id, razorpay_signature, booking, amount, paymentMethod,} = req.body;

    const existingBooking = await Booking.findById(booking);

    if (existingBooking.paymentStatus === "paid") {
      return res.status(400).json({
        success: false,
        message: "This booking has already been paid.",
      });
    }

    const generatedSignature = crypto.createHmac("sha256", process.env.RAZORPAY_SECRET)
    .update(razorpay_order_id + "|" + razorpay_payment_id).digest("hex");

    if(generatedSignature !== razorpay_signature){
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    // Save Payment
    const payment = await Payment.create({
      booking, amount, paymentMethod, status: "completed", transactionId: razorpay_payment_id,
    });

    return res.status(200).json({
      success: true,
      payment,
    });
  } catch(error){
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Payment verification failed",
    })
  }
}