import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { state } = useLocation();

  {state?.message && (
  <div className="bg-green-100 text-green-700 px-4 py-3 rounded-lg mb-6">
    {state.message}
  </div>
)}

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://gcarrental-backend.onrender.com/api/v1/bookings/my-bookings",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setOrders(data.bookings);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-3xl">
        Loading...
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <div
        className="relative h-[70vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-white text-6xl font-bold">
            My Orders
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {orders.length === 0 ? (
          <div className="text-center text-2xl">
            No orders found.
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div
                key={order._id}
                className="border rounded-xl shadow-md p-8"
              >
                <div className="flex flex-col lg:flex-row justify-between gap-8">
                  <div>
                    <h2 className="text-3xl font-bold mb-4">
                      {order.vehicle?.name || "Car"}
                    </h2>

                    <div className="space-y-2 text-lg">
                      <p>
                        <strong>Pickup:</strong>{" "}
                        {order.pickupAddress}
                      </p>

                      <p>
                        <strong>Drop:</strong>{" "}
                        {order.dropAddress}
                      </p>

                      <p>
                        <strong>Pickup Date:</strong>{" "}
                        {new Date(
                          order.pickupDate
                        ).toLocaleDateString()}
                      </p>

                      <p>
                        <strong>Drop Date:</strong>{" "}
                        {new Date(
                          order.dropDate
                        ).toLocaleDateString()}
                      </p>

                      <p>
                        <strong>Duration:</strong>{" "}
                        {order.durationHours} Hours
                      </p>

                      <p>
                        <strong>Rental Type:</strong>{" "}
                        {order.pricingType}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-4xl font-bold mb-4">
                      ${order.totalPrice?.toFixed(2)}
                    </p>

                    <span
                      className={`px-4 py-2 rounded-full text-white font-semibold ${
                        order.status === "confirmed"
                          ? "bg-green-500"
                          : order.status === "cancelled"
                          ? "bg-red-500"
                          : "bg-yellow-500"
                      }`}
                    >
                      {order.status}
                    </span>

                    <div className="mt-4">
                      <p>
                        Booking Type:{" "}
                        {order.bookingType}
                      </p>
                    </div>
                  </div>
                </div>

                {order.vehicle?.image && (
                  <img
                    src={order.vehicle.image}
                    alt={order.vehicle.name}
                    className="w-full lg:w-72 h-48 object-cover rounded-lg mt-8"
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;