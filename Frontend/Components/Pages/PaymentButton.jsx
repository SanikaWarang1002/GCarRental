import axios from "axios";
import { useNavigate } from "react-router-dom";

const PaymentButton = ({ booking, validateBilling }) => {

  const navigate = useNavigate();

  const bookingId = booking.id;
  const amount = booking.totalPrice;

  const handlePayment = async () => {

    try {

      if (!validateBilling()) return;

      const token = localStorage.getItem("token");

      // CREATE ORDER
      const { data } = await axios.post(
        "https://gcarrental-backend.onrender.com/api/v1/payments/create-order",
        {
          amount,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
      );

      const options = {
        key: "rzp_test_SuItLkhJfEAm1b",

        amount: data.order.amount,

        currency: data.order.currency,

        name: "Luxury Car Rental",

        description: "Booking Payment",

        order_id: data.order.id,

        handler: async function (response) {
        try{
          // VERIFY PAYMENT
          const verifyRes = await axios.post(
            "https://gcarrental-backend.onrender.com/api/v1/payments/verify-payment",
            {
              razorpay_order_id: response.razorpay_order_id,

              razorpay_payment_id: response.razorpay_payment_id,

              razorpay_signature:response.razorpay_signature,

              booking: bookingId,

              amount,

              paymentMethod: "Razorpay",
            },
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

          if (verifyRes.data.success) {

            // const token = localStorage.getItem("token");

            await axios.put(`https://gcarrental-backend.onrender.com/api/v1/bookings/confirm/${bookingId}`,
              {
                paymentMethod: "Razorpay",
                transactionId: response.razorpay_payment_id,
              },{
                
                headers: {
                Authorization: `Bearer ${token}`
              }
            });

            alert("Payment Successful");

            navigate("/receipt", {
              state:{
                receipt: {
                  bookingId: booking.id,
                  transactionId: verifyRes.data.payment.transactionId,
                  vehicle: booking.name,
                  pricingType: booking.pricingType,
                  duration: booking.durationHours,
                  amount: booking.totalPrice,
                  paymentMethod: "Razorpay"
                }
              }
            });

          }

          } catch(err) {
            console.log(err);

            alert("Payment Verification Failed");
          }
        },

        theme: {
          color: "#111111",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.open();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <button
      onClick={handlePayment}
      className="bg-black text-white px-6 py-3 rounded-lg"
    >
      Pay Now
    </button>
  );
};

export default PaymentButton;