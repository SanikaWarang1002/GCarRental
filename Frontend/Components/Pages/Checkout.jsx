import { useLocation,useNavigate } from "react-router-dom";
import { useState } from "react";
import PaymentButton from "./PaymentButton";

const Checkout = () => {

  const { state } = useLocation();

  const navigate = useNavigate();

  const [billingData, setBillingData] = useState({
    firstName: "", lastName: "", company: "", country: "India", address1: "", address2: "", city: "", state: "", zipcode: "", phone: "", email: "",
  });

  const handleBillingChange = (e) => {
  setBillingData({
    ...billingData,
    [e.target.name]: e.target.value,
  });
};

  const validateBilling = () => {
  if (
    !billingData.firstName.trim() ||
    !billingData.lastName.trim() ||
    !billingData.address1.trim() ||
    !billingData.city.trim() ||
    !billingData.state.trim() ||
    !billingData.zipcode.trim() ||
    !billingData.phone.trim() ||
    !billingData.email.trim()
  ) {
    alert("Please fill all required billing details.");
    return false;
  }

  return true;
};

  const booking = state?.booking;
  // console.log("CHECKOUT BOOKING:", booking);
  // console.log("CHECKOUT ID:", booking?.id);


  const [paymentMethod, setPaymentMethod] = useState("");

  const handlePlaceOrder = async () => {
  try {

    if (!validateBilling()) return;

    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    const token = localStorage.getItem("token");

    const updateRes = await axios.put(
  `https://gcarrental-backend.onrender.com/api/v1/bookings/update/${booking._id}`,
  {
    fullName: `${billingData.firstName} ${billingData.lastName}`,
    email: billingData.email,
    phone: billingData.phone,
  },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

console.log("UPDATE RESPONSE:", updateRes.data);

    console.log("Booking ID:", booking.id);

    const response = await fetch(
      `https://gcarrental-backend.onrender.com/api/v1/bookings/confirm/${booking.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          paymentMethod,
        }),
      }
    );

    const data = await response.json();

    // if (!response.ok) {
    //   alert(data.message);
    //   return;
    // }

    // alert("Order placed successfully!");

    navigate("/receipt", {
      state: {
        receipt: {
          bookingId: booking.id,
          transactionId: "COD-" + Date.now(),
          vehicle: booking.name,
          pricingType: booking.pricingType,
          duration: booking.durationHours,
          amount: booking.totalPrice,
          paymentMethod: paymentMethod,
        }
      }
    });

  } catch (error) {
    console.log(error);
  }
};

  return (
    <div>

      {/* HERO SECTION */}
      <div
        className="relative h-[90vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/driver-2.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-white text-6xl font-bold">
            Checkout
          </h1>
        </div>
      </div>

      {/* MAIN SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* LOGIN NOTICE */}
        <div className="bg-blue-600 text-white px-8 py-4 rounded-lg mb-10 flex items-center gap-4 text-xl">
          <span>☐</span>
          <p>Returning customer? Click here to login</p>
        </div>

        {/* COUPON NOTICE */}
        <div className="bg-blue-600 text-white px-8 py-4 rounded-lg mb-20 flex items-center gap-4 text-xl">
          <span>☐</span>
          <p>Have a coupon? Click here to enter your code</p>
        </div>

        {/* FORM + SUMMARY */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* LEFT SIDE */}
          <div>

            <h2 className="text-4xl font-bold mb-10">
              Billing details
            </h2>

            <div className="space-y-8">

              {/* FIRST + LAST */}
              <div className="grid grid-cols-2 gap-6">

                <div>
                  <label className="block mb-3 font-semibold">
                    First name *
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    value={billingData.firstName}
                    onChange={handleBillingChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>

                <div>
                  <label className="block mb-3 font-semibold">
                    Last name *
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    value={billingData.lastName}
                    onChange={handleBillingChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>
              </div>

              {/* COMPANY */}
              <div>
                <label className="block mb-3 font-semibold">
                  Company name (optional)
                </label>

                <input
                  type="text"
                  name="company"
                  value={billingData.company}
                  onChange={handleBillingChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                />
              </div>

              {/* COUNTRY */}
              <div>
                <label className="block mb-3 font-semibold">
                  Country / Region *
                </label>

                <input
                  type="text"
                  name="country"
                  value={billingData.country}
                  onChange={handleBillingChange}
                  placeholder="India"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                />
              </div>

              {/* ADDRESS */}
              <div>
                <label className="block mb-3 font-semibold">
                  Street address *
                </label>

                <input
                  type="text"
                  name="address1"
                  value={billingData.address1}
                  onChange={handleBillingChange}
                  placeholder="House number and street name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-4 mb-3"
                />

                <input
                  type="text"
                  name="address2"
                  value={billingData.address2}
                  onChange={handleBillingChange}
                  placeholder="Apartment, suite, unit etc."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                />
              </div>

              {/* CITY */}
              <div>
                <label className="block mb-3 font-semibold">
                  Town / City *
                </label>

                <input
                  type="text"
                  name="city"
                  value={billingData.city}
                  onChange={handleBillingChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                />
              </div>

              {/* State */}

              <div>
                <label className="block mb-3 font-semibold">
                  State *
                </label>

                <input
                  type="text"
                  name="state"
                  value={billingData.state}
                  onChange={handleBillingChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                />
              </div>

              {/* Zipcode */}

              <div>
                <label className="block mb-3 font-semibold">
                  Zipcode *
                </label>

                <input
                  type="text"
                  name="zipcode"
                  value={billingData.zipcode}
                  onChange={handleBillingChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                />
              </div>

              {/* PHONE */}
              <div>
                <label className="block mb-3 font-semibold">
                  Phone *
                </label>

                <input
                  type="text"
                  name="phone"
                  value={billingData.phone}
                  onChange={handleBillingChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block mb-3 font-semibold">
                  Email address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={billingData.email}
                  onChange={handleBillingChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div>

            <h2 className="text-4xl font-bold mb-10">
              Additional information
            </h2>

            {/* NOTES */}
            <div className="mb-12">

              <label className="block mb-3 font-semibold">
                Order notes (optional)
              </label>

              <textarea
                rows="6"
                placeholder="Notes about your order..."
                className="w-full border border-gray-300 rounded-lg px-4 py-4"
              ></textarea>
            </div>

            

            {/* ORDER SUMMARY */}
            {/* <h2 className="text-4xl font-bold mb-8">Your order</h2> */}
            <div className="border border-gray-300 rounded-xl overflow-hidden">

              

              {/* HEAD */}
              <div className="bg-black text-white px-6 py-5 flex justify-between text-xl font-bold">
                <span>Product</span>
                <span>Subtotal</span>
              </div>

              {/* PRODUCT */}
              <div className="flex justify-between items-center px-6 py-6 border-b border-gray-200">

                <div className="flex items-center gap-4">

                  <img
                    src={booking?.image}
                    alt={booking?.name}
                    className="w-24 h-20 object-cover rounded-lg"
                  />

                  {/* <span className="text-xl font-medium">
                    {booking?.name}
                  </span> */}

                  <div>
                     <p className="text-gray-500">{booking?.pricingType}</p>

                </div>
                </div>

                

                <span className="text-xl">
                  ${booking?.totalPrice}
                </span>
              </div>

              <div className="px-6 py-6 border-b border-gray-200 space-y-2">

  <div className="flex justify-between">
    <span>Rental Type</span>
    <span>{booking?.pricingType}</span>
  </div>

  <div className="flex justify-between">
    <span>Duration</span>
    <span>{booking?.durationHours} Hours</span>
  </div>

  <div className="flex justify-between">
    <span>Base Price</span>
    <span>${booking?.basePrice}</span>
  </div>

  <div className="flex justify-between">
    <span>Discount</span>
    <span>${((booking?.basePrice || 0) - (booking?.totalPrice || 0)).toFixed(2)}</span>
  </div>

</div>


              {/* TOTAL */}
              <div className="flex justify-between px-6 py-6 text-2xl font-bold border-b border-gray-200">
                <span>Total</span>
                <span>${booking?.totalPrice?.toFixed(2)}</span>
              </div>

              {/* PAYMENT */}
              <div className="px-6 py-8">

                <div className="space-y-4 mb-8">

                  <label className="flex items-center gap-3">
                    <input type="radio" name="payment" value="UPI" onChange={(e) => setPaymentMethod(e.target.value)} />
                    UPI
                  </label>

                  <label className="flex items-center gap-3">
                    <input type="radio" name="payment" value="Cash" onChange={(e)=> setPaymentMethod(e.target.value)}/>
                    Cash on delivery
                  </label>

                  <label className="flex items-center gap-3">
                    <input type="radio" name="payment" value="Card" onChange={(e) => setPaymentMethod(e.target.value)}/>
                    Credit / Debit Card
                  </label>
                </div>

                {/* BUTTON */}
                {/* <button onClick={handlePlaceOrder} className="w-full bg-teal-500 text-white py-5 rounded-lg text-xl font-semibold hover:bg-black transition">
                  Place Order
                </button> */}
                {/* {paymentMethod === "UPI" || paymentMethod === "Card" ? (
                  <PaymentButton booking={booking} validateBilling={validateBilling}/>
                ):(
                  <button onClick={handlePlaceOrder} className="w-full bg-teal-500 text-white py-5 rounded-lg">Place Order</button>
                )} */}

                {booking?.paymentStatus === "paid" ? (
                  <button disabled className="w-full bg-green-600 text-white py-5 rounded-lg cursor-not-allowed">✅ Payment Completed</button>
                ): paymentMethod === "UPI" || paymentMethod === "Card" ?(
                  <PaymentButton booking={booking} validateBilling={validateBilling}/>
                ) : (
                  <button onClick={handlePlaceOrder} className="w-full bg-teal-500 text-white py-5 rounded-lg hover:bg-teal-600">Place Order</button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
    
  );
};

export default Checkout;