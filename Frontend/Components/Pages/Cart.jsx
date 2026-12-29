import { useLocation, useNavigate } from "react-router-dom";

const Cart = () => {

  const navigate = useNavigate();

  const { state } = useLocation();

  const booking = state?.booking;

  const token = localStorage.getItem("token");

  // console.log("CART BOOKING:", booking);
  // console.log("CART ID:", booking?.id);

  const priceBreakdown = state?.priceBreakdown;

  if (!token) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">

        <div className="text-7xl mb-4">🛒</div>

        <h2 className="text-3xl font-bold mb-3">
          Your Cart is Empty
        </h2>

        <p className="text-gray-500 mb-8">
          Please login to view and manage your bookings.
        </p>

        <button
          onClick={() => navigate("/login")}
          className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-xl transition"
        >
          Login
        </button>

      </div>
    </div>
  );
}

  if (!booking) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">

        <div className="text-7xl mb-4">🚗</div>

        <h2 className="text-3xl font-bold mb-3">
          No Vehicle Added
        </h2>

        <p className="text-gray-500 mb-8">
          Browse our luxury collection and add a vehicle to your cart.
        </p>

        <button
          onClick={() => navigate("/cars")}
          className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-xl transition"
        >
          Browse Cars
        </button>

      </div>

    </div>
  );
}

  // console.log("CART BOOKING:", booking);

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
          {/* <h1 className="text-white text-6xl font-bold">
            Cart
          </h1> */}
        </div>
      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* TABLE */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">

          {/* HEAD */}
          <div className="bg-black text-white grid grid-cols-5 py-5 px-8 font-bold text-xl">
            <div></div>
            <div>Product</div>
            <div>Price</div>
            <div>Quantity</div>
            <div>Subtotal</div>
          </div>

          {/* BODY */}
          <div className="grid grid-cols-5 items-center px-2 py-8 border-b border-gray-200">

            {/* REMOVE */}
            <button className="text-xl text-gray-400 hover:text-black">
              ✕ Cancel
            </button>

            {/* PRODUCT */}
            <div className="flex items-center gap-2">

              <img
                src={booking.image}
                alt={booking.name}
                className="w-25 h-20 object-cover rounded-lg"
              />

              <h2 className="text-2xl">
                {booking.name}
              </h2>

            </div>

            {/* PRICE */}
            <h2 className="text-2xl">
              ${booking.totalPrice}
            </h2>

            {/* QUANTITY */}
            <input
              type="number"
              value="1"
              className="w-24 border border-gray-300 rounded-lg px-4 py-3 text-center"
              readOnly
            />

            {/* SUBTOTAL */}
            <h2 className="text-2xl font-bold">
              ${booking.totalPrice}
            </h2>
          </div>

          {/* COUPON */}
          <div className="flex justify-between items-center px-6 py-6 bg-gray-50">

            <div className="flex gap-4">

              <input
                type="text"
                placeholder="Coupon code"
                className="border border-gray-300 rounded-lg px-4 py-3 w-[250px]"
              />

              <button className="bg-gray-200 px-6 py-3 rounded-lg hover:bg-black hover:text-white transition">
                Apply coupon
              </button>
            </div>

            <button className="bg-gray-200 px-6 py-3 rounded-lg hover:bg-black hover:text-white transition">
              Update cart
            </button>
          </div>
        </div>

        {/* TOTALS */}
        <div className="mt-16">

          <h2 className="text-4xl font-bold mb-8">
            Cart totals
          </h2>

          <div className="border border-gray-200 rounded-lg overflow-hidden">

            <div className="flex justify-between px-6 py-6 border-b border-gray-200">
              <span className="text-2xl font-semibold">
                Subtotal
              </span>

              <span className="text-2xl">
                ${booking.totalPrice}
              </span>
            </div>

            <div className="flex justify-between px-6 py-6">
              <span className="text-2xl font-bold">
                Total
              </span>

              <span className="text-3xl font-bold">
                ${booking.totalPrice}
              </span>
            </div>
          </div>

          {/* CHECKOUT BUTTON */}
          <div className="flex justify-end mt-10">

            <button onClick={()=> navigate("/checkout", { state: { booking },})} className="bg-teal-500 text-white px-10 py-5 rounded-lg text-xl font-semibold hover:bg-black transition">
              Proceed to checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;