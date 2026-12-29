import { useEffect, useState } from "react";
import { FaUserCircle, FaHistory, FaUserEdit, FaCog, FaCar, FaMoneyBillWave, FaCheckCircle, } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";

const MyAccount = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState("history");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalRentals: 0,
    activeRentals: 0,
    completedRentals: 0,
    totalSpent: 0,
  });

  const [profileForm, setProfileForm] = useState({
  name: "",
  email: "",
  phone: "",
  address: "",
});

const [preferences, setPreferences] = useState({
  vehicleType: "",
  pickupLocation: "",
  paymentMethod: "",
});

  useEffect(() => {
    loadProfile();
    fetchOrders();
  }, []);

//   const loadProfile = () => {
//     const user = JSON.parse(localStorage.getItem("user"));

//     if (user) {
//       setProfile({
//         name: user.name,
//         email: user.email,
//       });
//     }
//   };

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

    setStats({
      totalRentals: data.bookings.length,

      activeRentals: data.bookings.filter(
        (b) => b.status === "confirmed"
      ).length,

      completedRentals: data.bookings.filter(
        (b) => b.status === "completed"
      ).length,

      totalSpent: data.bookings.reduce(
        (sum, b) => sum + (b.totalPrice || 0),
        0
      ),
    });

  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};
    const loadProfile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {

    setProfile(user);

    setProfileForm({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      address: user.address || "",
    });

  }
};

    const saveProfile = async () => {
  try {

    const token = localStorage.getItem("token");

    const response = await fetch(
      "https://gcarrental-backend.onrender.com/api/v1/users/profile",
      {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify(profileForm),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify(data)
    );

    alert("Profile Updated");

  } catch (err) {
    console.log(err);
  }
};

    const savePreferences = () => {

  localStorage.setItem(
    "preferences",
    JSON.stringify(preferences)
  );

  alert("Preferences Saved");

}; 
  const viewReceipt = (order) => {
    
    if (
      order.status === "cancelled" 
      // order.paymentStatus !== "paid"
    ) {
      alert("Receipt is not available for this booking.");
      return;
    }

  navigate("/receipt", {
    state: {
      receipt: {
        bookingId: order._id,
        transactionId: order.transactionId || "N/A",
        vehicle: order.vehicle?.name,
        pricingType: order.pricingType,
        duration: order.durationHours,
        amount: order.totalPrice,
        paymentMethod: order.paymentMethod,
      },
    },
  });
}; 
  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  navigate("/");

  window.location.reload();
};

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero */}

      <div className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-6">

          {/* <h1 className="text-5xl font-bold">
            My Account
          </h1>

          <p className="text-gray-300 mt-3 text-lg">
            Manage your rentals, profile and account preferences.
          </p> */}

        </div>
      </div>

      {/* Main */}

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid lg:grid-cols-4 gap-8">

          {/* Sidebar */}

          <div className="bg-white rounded-2xl shadow-lg p-6 h-fit">

            <div className="flex flex-col items-center">

              <FaUserCircle
                size={90}
                className="text-gray-500"
              />

              <h2 className="font-bold text-2xl mt-4">
                {profile.name}
              </h2>

              <p className="text-gray-500">
                {profile.email}
              </p>

            </div>

            <div className="mt-10 space-y-3">

              <button
                onClick={() => setPage("history")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  page === "history"
                    ? "bg-black text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                <FaHistory />
                Rental History
              </button>

              <button
                onClick={() => setPage("profile")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  page === "profile"
                    ? "bg-black text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                <FaUserEdit />
                Profile
              </button>

              <button
                onClick={() => setPage("preferences")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  page === "preferences"
                    ? "bg-black text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                <FaCog />
                Preferences
              </button>

              <button
               onClick={() => setShowLogoutModal(true)}
               className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition"><FaSignOutAlt />
                 Logout
              </button>

            </div>

          </div>

          {/* Right Section */}

          <div className="lg:col-span-3">

            {/* Dashboard Cards */}

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

              <div className="bg-white rounded-2xl shadow-lg p-6">

                <div className="flex justify-between">

                  <div>

                    <p className="text-gray-500">
                      Total Rentals
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                      {stats.totalRentals}
                    </h2>

                  </div>

                  <FaCar
                    size={34}
                    className="text-blue-600"
                  />

                </div>

              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">

                <div className="flex justify-between">

                  <div>

                    <p className="text-gray-500">
                      Active Rentals
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                      {stats.activeRentals}
                    </h2>

                  </div>

                  <FaCar
                    size={34}
                    className="text-green-600"
                  />

                </div>

              </div>

              {/* <div className="bg-white rounded-2xl shadow-lg p-6">

                <div className="flex justify-between">

                  <div>

                    <p className="text-gray-500">
                      Completed
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                      {stats.completedRentals}
                    </h2>

                  </div>

                  <FaCheckCircle
                    size={34}
                    className="text-purple-600"
                  />

                </div>

              </div> */}

              <div className="bg-white rounded-2xl shadow-lg p-6">

                <div className="flex justify-between">

                  <div>

                    <p className="text-gray-500">
                      Total Spent
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                      ${stats.totalSpent.toFixed(2)}
                    </h2>

                  </div>

                  <FaMoneyBillWave
                    size={34}
                    className="text-yellow-500"
                  />

                </div>

              </div>

            </div>

            {/* Dynamic Section */}

            <div className="bg-white rounded-2xl shadow-lg p-8">

                {page === "history" && (
  <>

    <div className="flex justify-between items-center mb-8">

      <div>

        <h2 className="text-3xl font-bold">
          Rental History
        </h2>

        <p className="text-gray-500 mt-1">
          View all your previous and active bookings.
        </p>

      </div>

    </div>

    {loading ? (

      <div className="text-center py-20 text-2xl">
        Loading...
      </div>

    ) : orders.length === 0 ? (

      <div className="text-center py-16">

        <img
          src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
          alt=""
          className="w-32 mx-auto mb-6"
        />

        <h3 className="text-2xl font-bold">
          No Rentals Yet
        </h3>

        <p className="text-gray-500 mt-3">
          Book your first luxury car and it will appear here.
        </p>

      </div>

    ) : (

      <div className="space-y-8">

        {orders.map((order) => (

          <div
            key={order._id}
            className="border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition"
          >

            <div className="grid lg:grid-cols-3">

              {/* Image */}

              <div>

                <img
                  src={order.vehicle?.image}
                  alt={order.vehicle?.name}
                  className="w-full h-72 object-cover"
                />

              </div>

              {/* Details */}

              <div className="lg:col-span-2 p-8">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-3xl font-bold">

                      {order.vehicle?.name}

                    </h2>

                    <p className="text-gray-500 mt-2">

                      Booking ID:
                      {" "}
                      {order._id.slice(-8)}

                    </p>

                  </div>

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


                </div>

                <div className="grid md:grid-cols-2 gap-8 mt-8">

                  <div className="space-y-3">

                    <p>

                      <strong>Pickup</strong>

                    </p>

                    <p>{order.pickupAddress}</p>

                    <p>

                      {new Date(
                        order.pickupDate
                      ).toLocaleDateString()}

                    </p>

                  </div>

                  <div className="space-y-3">

                    <p>

                      <strong>Drop</strong>

                    </p>

                    <p>{order.dropAddress}</p>

                    <p>

                      {new Date(
                        order.dropDate
                      ).toLocaleDateString()}

                    </p>

                  </div>

                </div>

                <div className="grid md:grid-cols-4 gap-6 mt-10">

                  <div>

                    <p className="text-gray-500">

                      Duration

                    </p>

                    <h3 className="font-bold text-xl">

                      {order.durationHours} hrs

                    </h3>

                  </div>

                  <div>

                    <p className="text-gray-500">

                      Rental Type

                    </p>

                    <h3 className="font-bold text-xl">

                      {order.pricingType}

                    </h3>

                  </div>

                  <div>

                    <p className="text-gray-500">

                      Payment

                    </p>

                    <h3 className="font-bold text-xl">

                      {order.paymentMethod}

                    </h3>

                  </div>

                  <div>

                    <p className="text-gray-500">

                      Total

                    </p>

                    <h3 className="font-bold text-2xl">

                      ${order.totalPrice}

                    </h3>

                  </div>

                </div>

                <div className="mt-8 flex gap-4">

                  <button disabled={order.status === "cancelled"} onClick={()=> viewReceipt(order)}
                    className={`px-4 py-2 rounded-lg transition ${
                      order.status === "cancelled"
                      ? "bg-gray-400 cursor-not-allowed text-white" : "bg-teal-500 hover:bg-teal-600 text-white"
                    }`}
                  >
                    {order.status === "cancelled" ? "Receipt Unavailable" : "View Receipt"}
                  </button>

                  {order.status === "pending" && (

                    <button
                      className="bg-red-500 text-white px-6 py-3 rounded-lg"
                    >
                      Cancel Booking
                    </button>

                  )}

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    )}

  </>
)}

            {page === "profile" && (

<div>

<h2 className="text-3xl font-bold mb-8">
My Profile
</h2>

<div className="flex justify-center mb-8">

<div className="w-28 h-28 rounded-full bg-gray-300 flex items-center justify-center text-5xl">

<FaUserCircle />

</div>

</div>

<div className="grid md:grid-cols-2 gap-6">

<div>

<label className="font-semibold">
Full Name
</label>

<input
className="w-full border rounded-lg p-3 mt-2"
value={profileForm.name}
onChange={(e)=>
setProfileForm({
...profileForm,
name:e.target.value
})
}
/>

</div>

<div>

<label className="font-semibold">
Email
</label>

<input
className="w-full border rounded-lg p-3 mt-2"
value={profileForm.email}
onChange={(e)=>
setProfileForm({
...profileForm,
email:e.target.value
})
}
/>

</div>

<div>

<label className="font-semibold">
Phone
</label>

<input
className="w-full border rounded-lg p-3 mt-2"
value={profileForm.phone}
onChange={(e)=>
setProfileForm({
...profileForm,
phone:e.target.value
})
}
/>

</div>

<div>

<label className="font-semibold">
Address
</label>

<input
className="w-full border rounded-lg p-3 mt-2"
value={profileForm.address}
onChange={(e)=>
setProfileForm({
...profileForm,
address:e.target.value
})
}
/>

</div>

</div>

<button
onClick={saveProfile}
className="mt-8 bg-black text-white px-8 py-3 rounded-lg"
>

Save Changes

</button>

</div>

)}

            {page === "preferences" && (

<div>

<h2 className="text-3xl font-bold mb-8">
Preferences
</h2>

<div className="grid md:grid-cols-2 gap-6">

<div>

<label className="font-semibold">
Preferred Vehicle
</label>

<select
className="w-full border rounded-lg p-3 mt-2"
value={preferences.vehicleType}
onChange={(e)=>
setPreferences({
...preferences,
vehicleType:e.target.value
})
}
>

<option value="">
Select
</option>

<option>
SUV
</option>

<option>
Sedan
</option>

<option>
Luxury
</option>

{/* <option>
Sports
</option> */}

</select>

</div>

<div>

<label className="font-semibold">
Preferred Pickup
</label>

<input
className="w-full border rounded-lg p-3 mt-2"
value={preferences.pickupLocation}
onChange={(e)=>
setPreferences({
...preferences,
pickupLocation:e.target.value
})
}
/>

</div>

<div>

<label className="font-semibold">
Payment Method
</label>

<select
className="w-full border rounded-lg p-3 mt-2"
value={preferences.paymentMethod}
onChange={(e)=>
setPreferences({
...preferences,
paymentMethod:e.target.value
})
}
>

<option>
Cash
</option>

<option>
Razorpay
</option>

</select>

</div>

</div>

<button
onClick={savePreferences}
className="mt-8 bg-black text-white px-8 py-3 rounded-lg"
>

Save Preferences

</button>

</div>

)}

            </div>

          </div>

        </div>

      </div>
      <AnimatePresence>
  {showLogoutModal && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <motion.div
        initial={{
          scale: 0.7,
          opacity: 0,
          y: 50,
        }}
        animate={{
          scale: 1,
          opacity: 1,
          y: 0,
        }}
        exit={{
          scale: 0.7,
          opacity: 0,
          y: 50,
        }}
        transition={{
          type: "spring",
          stiffness: 180,
          damping: 15,
        }}
        className="bg-white rounded-3xl shadow-2xl w-[90%] max-w-md overflow-hidden"
      >
        {/* Header */}

        <div className="bg-black text-white py-8 flex flex-col items-center">

          <motion.div
            animate={{
              rotate: [0, -10, 10, -10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="text-6xl"
          >
            🚗
          </motion.div>

          <h2 className="text-3xl font-bold mt-4">
            Logout?
          </h2>

        </div>

        {/* Body */}

        <div className="p-8 text-center">

          <p className="text-gray-600 text-lg leading-8">
            Are you sure you want to logout from your account?
          </p>

          <p className="text-gray-400 mt-2">
            You'll need to login again to access your bookings.
          </p>

          <div className="flex gap-4 mt-10">

            <button
              onClick={() => setShowLogoutModal(false)}
              className="flex-1 border border-gray-300 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Stay Logged In
            </button>

            <button
              onClick={handleLogout}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Logout
            </button>

          </div>

        </div>

      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

    </div>
  );
};

export default MyAccount;