import { act, useEffect, useState } from "react";
import axios from "axios";
import { data } from "react-router-dom";
import { RiLogoutBoxRLine } from "react-icons/ri";
import { FaCar, FaUsers, FaMoneyBillWave, FaCalendarCheck, FaPlusCircle, FaClipboardList, FaCreditCard, } from "react-icons/fa";

import { motion } from "framer-motion";

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);

  const [editingVehicle, setEditingVehicle] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    type: "",
    image: "",
    price: "",
    passengers: "",
    luggage: "",
    transmission: "Auto",
    location: "",
    rating: "",
    reviews: "",
    features: "",
    status: "available"
  });

  const token = localStorage.getItem("token");

  const fetchVehicles = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "https://gcarrental-backend.onrender.com/api/v1/vehicles"
      );

      setVehicles(res.data.vehicles || res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if(!token){
      window.location.href = "/login";
      return;
    }

    if(user?.role !== "admin"){
      alert("Access Denied");
      window.location.href = "/";
      return;
    }
    fetchVehicles();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAddVehicle = async (e) => {
    e.preventDefault();

    try {
      const vehicleData = {
        ...formData,

        features: formData.features
          .split(",")
          .map((item) => item.trim()),
      };
      await axios.post(
        "https://gcarrental-backend.onrender.com/api/v1/vehicles",
        vehicleData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Vehicle Added Successfully");

      setFormData({
        name: "",
        brand: "",
        image: "",
        price: "",
        passengers: "",
        luggage: "",
        transmission: "Auto",
        location: "",
        rating: "",
        reviews: "",
        features: "",
        status: "available"
      });

      fetchVehicles();
    } catch (error) {
      console.log(error);
      alert("Failed To Add Vehicle");
    }
  };

  const handleEditVehicle = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const response = await axios.put(
      `https://gcarrental-backend.onrender.com/api/v1/vehicles/${editingVehicle._id}`,
      editingVehicle,
      {
        headers:{
          Authorization: `Bearer ${token}`
        }
      }
    );

    setVehicles((prev) =>
      prev.map((vehicle) =>
        vehicle._id === editingVehicle._id
          ? response.data
          : vehicle
      )
    );

    setEditingVehicle(null);

  } catch (error) {
    console.log(error);
  }
};

  const handleDeleteVehicle = async (id) => {
    try {
      await axios.delete(
        `https://gcarrental-backend.onrender.com/api/v1/vehicles/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Vehicle Deleted Successfully");

      fetchVehicles();
    } catch (error) {
      console.log(error);
      alert("Delete Failed");
    }
  };

  // location management
  const [locations, setLocations] = useState([]);

  const [locationData, setLocationData] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  })


  const handleLocationChange = (e) => {
    setLocationData({
      ...locationData,
      [e.target.name]: e.target.value,
    });
  };

  const addLocation = async () =>{
    try{
      const token = localStorage.getItem("token");

      const response = await fetch("https://gcarrental-backend.onrender.com/api/v1/locations/create",
        {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(locationData),
      })

    const data = await response.json();

    if(!response.ok){
      alert(data.message);
      return;
    }

    alert("Location added successfully");

    setLocationData({
      name: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });

    fetchLocations();

  } catch (error){
    console.log(error);
  }
};
  
  const fetchLocations = async()=>{
    try{
      const response = await fetch(
        "https://gcarrental-backend.onrender.com/api/v1/locations"
      );

      const data = await response.json();

      setLocations(data.locations);
    } catch (error){
      console.log(error);
    }
  };

  useEffect(()=>{
    fetchLocations();
  }, []);


  const [payments, setPayments] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);


  const stats = [
    {
      title: "Total Vehicles",
      value: vehicles.length,
    },
    // {
    //   title: "Available Vehicles",
    //   value: vehicles.filter((v) => v.status === "available").length,
    // },
    {
      title: "Total Bookings",
      value: bookings.length,
    },
    {
      title: "Customers",
      value: users.filter((user) => user.role === "user").length,
    },
    {
      title: "Revenue",
      value: `$${payments
      .reduce((total, payment) => total + payment.amount, 0)
      .toFixed(2)}`,
    },
    // {
    //   title: "Booked Vehicles",
    //   value: vehicles.filter((v) => v.status !== "available").length,
    // },
    // {
    //   title: "Locations",
    //   value: new Set(vehicles.map((v) => v.location)).size,
    // },
  ];

  const [pricingRules, setPricingRules] = useState([]);

  const [pricingForm, setPricingForm] = useState({
    vehicle: "",
    pricePerHour: "",
    pricePerDay: "",
    pricePerWeek: "",
    pricePerMonth: "",
    surgeMultiplier: "",
    seasonalDiscount: "",
  });

  const [editingId, setEditingId] = useState(null);

  const fetchPricingRules = async () => {
    try {
      const res = await axios.get(
        "https://gcarrental-backend.onrender.com/api/v1/pricing"
      );

      setPricingRules(res.data);
    
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPricingRules();
    fetchVehicles();
  }, []);

  const handlePricingChange = (e) => {
    setPricingForm({

      ...pricingForm,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    // UPDATE
    if (editingId) {

      await axios.put(
        `https://gcarrental-backend.onrender.com/api/v1/pricing/${editingId}`,
        pricingForm,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

    }

    // CREATE
    else {

      await axios.post(
        "https://gcarrental-backend.onrender.com/api/v1/pricing",
        pricingForm,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
    }

    // Refresh table
    fetchPricingRules();

    // Reset form
    setPricingForm({
      vehicle: "",
      pricePerHour: "",
      pricePerDay: "",
      pricePerWeek: "",
      pricePerMonth: "",
      surgeMultiplier: "",
      seasonalDiscount: "",
    });

    setEditingId(null);

  } catch (error) {

    console.log(error);

    alert(
      error.response?.data?.message ||
      "Pricing operation failed"
    );
  }
};
  const handleDelete = async (id) => {

  try {

    await axios.delete(
      `https://gcarrental-backend.onrender.com/api/v1/pricing/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchPricingRules();

  } catch (error) {

    console.log(error);
  }
};

const handleEdit = (rule) => {

  setEditingId(rule._id);

  setPricingForm({

    vehicle: rule.vehicle?._id || rule.vehicle,
    pricePerHour: rule.pricePerHour,
    pricePerDay: rule.pricePerDay,
    pricePerWeek: rule.pricePerWeek,
    pricePerMonth: rule.pricePerMonth,
    surgeMultiplier: rule.surgeMultiplier,
    seasonalDiscount: rule.seasonalDiscount,
  });
};



const fetchBookings = async () => {

  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "https://gcarrental-backend.onrender.com/api/v1/bookings/admin",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("ADMIN BOOKINGS:", data);

    setBookings(res.data.bookings || []);

  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {

  fetchBookings();

}, []);
 
const handleBookingStatus = async (bookingId, status) => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `https://gcarrental-backend.onrender.com/api/v1/bookings/status/${bookingId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    alert(data.message);

    // Update UI instantly
    setBookings((prevBookings) =>
      prevBookings.map((booking) =>
        booking._id === bookingId
          ? { ...booking, status }
          : booking
      )
    );

  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
};

// Fetch Payments
  const fetchPayments = async () => {
  try {
    const token = localStorage.getItem("token");

    console.log("TOKEN:", token);

    const res = await axios.get(
      "https://gcarrental-backend.onrender.com/api/v1/payments/admin",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log("Payments:", res.data);

    setPayments(res.data.payments);
  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchPayments();
}, []);

// users


const fetchUsers = async () => {
  try {
    const { data } = await axios.get(
      "https://gcarrental-backend.onrender.com/api/v1/users",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setUsers(data.users);
  } catch (error) {
    console.log(error);
    alert("Failed to load users");
  }
};

useEffect(() => {
  fetchUsers();
}, []);

const handleUserBlock = async (id) => {
  try {
    await axios.put(
      `https://gcarrental-backend.onrender.com/api/v1/users/block/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchUsers();
  } catch (error) {
    console.log(error);
    alert("Unable to update user status");
  }
};

const handleUserDelete = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmDelete) return;

  try {
    await axios.delete(
      `https://gcarrental-backend.onrender.com/api/v1/users/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchUsers();

  } catch (error) {
    console.log(error);
    alert("Unable to delete user");
  }
};



  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white p-5 fixed left-0 top-0 h-screen overflow-y-auto">
        <h1 className="text-2xl font-bold mb-8">Car Rental Admin</h1>

        <nav className="space-y-4 flex flex-col">
          <button
          onClick={()=> setActiveSection("dashboard")}
          className= {`text-left p-3 rounded-lg transition ${
        activeSection === "dashboard"
          ? "bg-teal-500 text-white"
          : "hover:bg-gray-800"
      }`}>
         📊 Dashboard
          </button>

  <button
    onClick={() => setActiveSection("fleet")}
    className= {`text-left p-3 rounded-lg transition ${
        activeSection === "fleet"
          ? "bg-teal-500 text-white"
          : "hover:bg-gray-800"
      }`}
  >
   🚗 Fleet Management
  </button>

  <button
    onClick={() => setActiveSection("locations")}
    className= {`text-left p-3 rounded-lg transition ${
        activeSection === "locations"
          ? "bg-teal-500 text-white"
          : "hover:bg-gray-800"
      }`}
  >
   📍 Locations
  </button>

  <button
    onClick={() => setActiveSection("pricing")
    }
    className= {`text-left p-3 rounded-lg transition ${
        activeSection === "pricing"
          ? "bg-teal-500 text-white"
          : "hover:bg-gray-800"
      }`}
  >
   💰 Pricing
  </button>

  <button
    onClick={() => setActiveSection("bookings")
    }
    className= {`text-left p-3 rounded-lg transition ${
        activeSection === "bookings"
          ? "bg-teal-500 text-white"
          : "hover:bg-gray-800"
      }`}
  >
   📅 Bookings
  </button>

  <button
    onClick={() => setActiveSection("payments")
    }
    className= {`text-left p-3 rounded-lg transition ${
        activeSection === "payments"
          ? "bg-teal-500 text-white"
          : "hover:bg-gray-800"
      }`}
  >
    💳 Payments
  </button>

  <button
    onClick={() => setActiveSection("users")
    }
    className={`text-left p-3 rounded-lg transition ${
        activeSection === "users"
          ? "bg-teal-500 text-white"
          : "hover:bg-gray-800"
      }`}
  >
   👥 Users
  </button>

  {/* <button
    className="text-left hover:text-yellow-400 cursor-pointer"
  >
    Reports
  </button> */}

  <button
    onClick={() => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }}
    className="flex items-center gap-3 w-full text-left px-3 py-3 mt-1 rounded-xl text-red-400 hover:text-red-600  hover:text-white  transition-all duration-300 hover:shadow-lg hover:scale-105"
  >
   <RiLogoutBoxRLine size={20} /> <span className="font-medium">Logout</span>
  </button>

        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-6 overflow-y-auto h-screen">
        {/* Dashboard Stats */}
        {/* {activeSection === "dashboard" && (
        <section id="dashboard">
          <h2 className="text-3xl font-bold mb-6">Dashboard Overview</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                <h3 className="text-gray-500 text-sm">{item.title}</h3>
                <p className="text-3xl font-bold mt-2">{item.value}</p>
              </div>
            ))}
          </div>
        </section>)} */}
        {activeSection === "dashboard" && (

<section className="relative overflow-hidden">

{/* Background Blur */}
<div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-teal-400 rounded-full blur-[170px] opacity-20"></div>

<div className="absolute bottom-0 -left-20 w-[350px] h-[350px] bg-blue-500 rounded-full blur-[150px] opacity-10"></div>

{/* HERO */}
<motion.div
initial={{opacity:0,y:-40}}
animate={{opacity:1,y:0}}
transition={{duration:0.7}}

className="bg-gradient-to-r from-black via-gray-900 to-teal-600 rounded-3xl p-10 mb-10 text-white flex justify-between items-center overflow-hidden">

<div>

<h1 className="text-5xl font-bold mb-4">
Welcome Back, Admin 👋
</h1>

<p className="text-gray-300 text-lg mb-8 max-w-xl">
Monitor bookings, manage luxury vehicles, track payments,
and provide an exceptional rental experience.
</p>

<button
onClick={() => setActiveSection("fleet")}
className="bg-white text-black px-8 py-3 rounded-xl font-semibold hover:scale-105 transition">

Manage Fleet →

</button>

</div>

<motion.img
animate={{
y:[0,-10,0]
}}
transition={{
repeat:Infinity,
duration:3
}}
src="https://images.unsplash.com/photo-1553440569-bcc63803a83f?w=900"
className="hidden lg:block w-[430px] rounded-2xl shadow-2xl"
/>

</motion.div>

{/* STAT CARDS */}

<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

{[
{
title:"Total Vehicles",
value:stats[0]?.value,
icon:<FaCar size={28}/>
},
{
title:"Bookings",
value:stats[1]?.value,
icon:<FaCalendarCheck size={28}/>
},
{
title:"Customers",
value:stats[2]?.value,
icon:<FaUsers size={28}/>
},
{
title:"Revenue",
value:stats[3]?.value,
icon:<FaMoneyBillWave size={28}/>
}

].map((item,index)=>(

<motion.div

key={index}

initial={{
opacity:0,
y:40
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:index*0.15
}}

whileHover={{
scale:1.05
}}

className="bg-white rounded-2xl shadow-xl p-7">

<div className="flex justify-between items-center">

<div>

<p className="text-gray-500">
{item.title}
</p>

<h2 className="text-4xl font-bold mt-3">
{item.value}
</h2>

</div>

<div className="bg-teal-100 text-teal-600 p-4 rounded-full">
{item.icon}
</div>

</div>

</motion.div>

))}

</div>

{/* QUICK ACTIONS */}

<h2 className="text-3xl font-bold mt-14 mb-6">
Quick Actions
</h2>

<div className="grid md:grid-cols-3 gap-6">

<motion.div
whileHover={{scale:1.05}}

onClick={()=>setActiveSection("fleet")}

className="bg-white shadow-lg rounded-2xl p-8 cursor-pointer">

<FaPlusCircle
size={40}
className="text-teal-500"
/>

<h3 className="text-2xl font-bold mt-5">
Add Vehicle
</h3>

<p className="text-gray-500 mt-3">
Add a new luxury vehicle to your fleet.
</p>

</motion.div>

<motion.div
whileHover={{scale:1.05}}

onClick={()=>setActiveSection("bookings")}

className="bg-white shadow-lg rounded-2xl p-8 cursor-pointer">

<FaClipboardList
size={40}
className="text-yellow-500"
/>

<h3 className="text-2xl font-bold mt-5">
Manage Bookings
</h3>

<p className="text-gray-500 mt-3">
Approve, cancel or complete bookings.
</p>

</motion.div>

<motion.div
whileHover={{scale:1.05}}

onClick={()=>setActiveSection("payments")}

className="bg-white shadow-lg rounded-2xl p-8 cursor-pointer">

<FaCreditCard
size={40}
className="text-green-500"
/>

<h3 className="text-2xl font-bold mt-5">
Payment History
</h3>

<p className="text-gray-500 mt-3">
View all successful online payments.
</p>

</motion.div>

</div>

{/* FLOATING CAR */}

<motion.div

animate={{
x:[-60,60,-60]
}}

transition={{
repeat:Infinity,
duration:7
}}

className="fixed bottom-8 right-10 text-[100px] opacity-10 pointer-events-none">

🏎️

</motion.div>

</section>

)}

        {/* Fleet Management */}
        {activeSection ===  "fleet" && (
        <section id="fleet" className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Fleet Management</h2>
            {/* <button className="bg-black text-white px-4 py-2 rounded-lg">
              Add Vehicle
            </button> */}
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
            <form
  onSubmit={handleAddVehicle}
  className="bg-white p-6 rounded-2xl shadow-md mb-6 grid grid-cols-2 gap-4"
>
  <input
    type="text"
    name="name"
    placeholder="Vehicle Name"
    value={formData.name}
    onChange={handleChange}
    className="border p-3 rounded-lg"
  />

  <input
    type="text"
    name="brand"
    placeholder="Brand"
    value={formData.brand}
    onChange={handleChange}
    className="border p-3 rounded-lg"
  />

  <input
  type="text"
  name="type"
  placeholder="Vehicle Type"
  value={formData.type}
  onChange={handleChange}
  className="border p-3 rounded-lg"
/>

  <input
    type="text"
    name="image"
    placeholder="Image URL"
    value={formData.image}
    onChange={handleChange}
    className="border p-3 rounded-lg"
  />

  <input
    type="number"
    name="price"
    placeholder="Price"
    value={formData.price}
    onChange={handleChange}
    className="border p-3 rounded-lg"
  />

  <input
  type="number"
  name="passengers"
  placeholder="Passengers"
  value={formData.passengers}
  onChange={handleChange}
  className="border p-3 rounded-lg"
/>

<input
  type="number"
  name="luggage"
  placeholder="Luggage"
  value={formData.luggage}
  onChange={handleChange}
  className="border p-3 rounded-lg"
/>

<select
  name="transmission"
  value={formData.transmission}
  onChange={handleChange}
  className="border p-3 rounded-lg"
>
  <option value="Auto">Auto</option>
  <option value="Manual">Manual</option>

  </select>

  <input
    type="text"
    name="location"
    placeholder="Location"
    value={formData.location}
    onChange={handleChange}
    className="border p-3 rounded-lg"
  />

  <input
    type="number"
    name="rating"
    step="0.1"
    placeholder="Enter rating"
    value={formData.rating}
    onChange={handleChange}
    className="w-full border p-3 rounded-lg"
  />

  <input
    type="number"
    name="reviews"
    placeholder="Enter total reviews"
    value={formData.reviews}
    onChange={handleChange}
    className="w-full border p-3 rounded-lg"
  />

  <textarea
    name="features"
    placeholder="Enter features separated by commas"
    value={formData.features}
    onChange={handleChange}
    className="w-full border p-3 rounded-lg h-32"
  />

  <select
  name="status"
  value={formData.status}
  onChange={handleChange}
  className="border p-3 rounded-lg"
>
  <option value="available">Available</option>
  <option value="rented">Rented</option>
  <option value="maintenance">Maintenance</option>
</select>

  <button
    type="submit"
    className="bg-black text-white rounded-lg px-4 py-3"
  >
    Add Vehicle
  </button>
</form>
          </div>

          <div className="bg-white rounded-2xl shadow-md overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-300">
                <tr>
                  <th className="p-4 py-3">Car Image</th>
                  <th className="p-4">Vehicle Name</th>
                  <th className="p-4">Brand</th>
                  <th className="p-4">Passenger</th>
                  <th className="p-4">Luggage</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Rating</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((vehicle, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-4"><img 
                    src={vehicle.image} 
                    alt={vehicle.name} 
                    className="h-16 w-24 object-cover rounded-lg"/>
                    </td>
                    <td className="p-4">{vehicle.name}</td>
                    <td className="p-4">{vehicle.brand}</td>
                    <td className="p-4">{vehicle.passengers}</td>
                    <td className="p-4">{vehicle.luggage}</td>
                    <td className="p-4">{vehicle.transmission}</td>
                    <td className="p-4">{vehicle.location}</td>
                    <td className="p-4">${vehicle.price}</td>
                    <td className="p-4">{vehicle.rating}</td>
                    {/* <td className="p-4">{vehicle.reviews}</td>
                    <td className="p-4">{vehicle.features?.join(", ")}</td> */}
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-lg text-white text-sm ${
                      vehicle.status === "available"
                        ? "bg-green-500"
                        : vehicle.status === "rented"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                        }`}
                        >{vehicle.status}
                      </span>
                    </td>
                    <td className="p-4 space-x-2">
                      <button onClick={() => setEditingVehicle(vehicle)} className="bg-blue-500 text-white px-3 py-1 rounded">
                        ✏️
                      </button>
                      <button onClick={()=> handleDeleteVehicle(vehicle._id)} className="bg-red-500 text-white px-3 py-1 rounded">
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {editingVehicle && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    
    <div className="bg-white w-[90%] max-w-3xl rounded-2xl p-6 overflow-y-auto max-h-[90vh]">
      
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Edit Vehicle</h2>

        <button
          onClick={() => setEditingVehicle(null)}
          className="text-2xl"
        >
          ✖
        </button>
      </div>

      <form
        onSubmit={handleEditVehicle}
        className="grid grid-cols-2 gap-4"
      >
        <input
          type="text"
          placeholder="Vehicle Name"
          value={editingVehicle.name}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              name: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Brand"
          value={editingVehicle.brand}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              brand: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Vehicle Type"
          value={editingVehicle.type}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              type: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Image URL"
          value={editingVehicle.image}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              image: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Price"
          value={editingVehicle.price}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              price: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Passengers"
          value={editingVehicle.passengers}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              passengers: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Luggage"
          value={editingVehicle.luggage}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              luggage: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        />

        <select
          value={editingVehicle.transmission}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              transmission: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        >
          <option value="Auto">Auto</option>
          <option value="Manual">Manual</option>
        </select>

        <input
          type="text"
          placeholder="Location"
          value={editingVehicle.location}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              location: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          step="0.1"
          placeholder="Rating"
          value={editingVehicle.rating}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              rating: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Reviews"
          value={editingVehicle.reviews}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              reviews: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        />

        <textarea
          placeholder="Features separated by commas"
          value={editingVehicle.features}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              features: e.target.value,
            })
          }
          className="border p-3 rounded-lg col-span-2 h-28"
        />

        <select
          value={editingVehicle.status}
          onChange={(e) =>
            setEditingVehicle({
              ...editingVehicle,
              status: e.target.value,
            })
          }
          className="border p-3 rounded-lg"
        >
          <option value="available">Available</option>
          <option value="rented">Rented</option>
          <option value="maintenance">Maintenance</option>
        </select>

        <button
          type="submit"
          className="bg-black text-white py-3 rounded-lg col-span-2"
        >
          Save Changes
        </button>
      </form>
    </div>
  </div>
)}
          </div>
        </section>)}

        {/* Location Management */}
        {activeSection === "locations" && (
        <section id="locations" className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Location Management</h2>
            {/* <button className="bg-black text-white px-4 py-2 rounded-lg">
              Add Location
            </button> */}
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
            <h3 className="text-xl font-bold mb-4">
              Add New Location
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <input
              type="text"
              name="name"
              placeholder="Location Name"
              value={locationData.name}
              onChange={handleLocationChange}
              className="border p-3 rounded-lg"
              />

              <input
              type="text"
              name="city"
              placeholder="City"
              value={locationData.city}
              onChange={handleLocationChange}
              className="border p-3 rounded-lg"
              />

              <input
              type="text"
              name="state"
              placeholder="State"
              value={locationData.state}
              onChange={handleLocationChange}
              className="border p-3 rounded-lg"
              />

              <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={locationData.pincode}
              onChange={handleLocationChange}
              className="border p-2 rounded-lg"
              />

              <input
              type="text"
              name="address"
              placeholder="Address"
              value={locationData.address}
              onChange={handleLocationChange}
              className="border p-3 rounded-lg md:col-span-2"
              />
            </div>

            <button onClick={addLocation} 
            className="mt-4 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800">
              Add Location
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {locations.map((location) => (
              <div key={location._id} 
              className="bg-white rounded-2xl p-5 shadow-md"
              >
                <h3 className="text-xl font-bold">
                  {location.name}
                </h3>

                <p className="text-gray-600">
                  {location.address}
                </p>

                <p className="mt-2">
                  {location.city}, {location.state}
                </p>

                <p className="text-gray-500">
                  PIN: {location.pincode}
                </p>
              </div>
            ))}
          </div>
        </section>)}

        {/* Pricing Management */}
        {activeSection === "pricing" && (
        <section id="pricing" className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Pricing Management</h2>
            <button className="bg-black text-white px-4 py-2 rounded-lg">
              Add Pricing Rule
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
            <form
  onSubmit={handleSubmit}
  className="grid grid-cols-2 gap-4 mb-8 bg-white p-6 rounded-2xl shadow-md"
>

  <select
    name="vehicle"
    value={pricingForm.vehicle}
    onChange={handlePricingChange}
    className="border p-3 rounded-lg"
  >
    <option value="">
      Select Vehicle
    </option>

    {vehicles.map((vehicle) =>(
      <option key={vehicle._id} value={vehicle._id}>
        {vehicle.name}
      </option>
    ))}
  </select>

  <input
    type="number"
    name="pricePerHour"
    placeholder="Price Per Hour"
    value={pricingForm.pricePerHour}
    onChange={handlePricingChange}
    className="border p-3 rounded-lg"
  />

  <input
    type="number"
    name="pricePerDay"
    placeholder="Price Per Day"
    value={pricingForm.pricePerDay}
    onChange={handlePricingChange}
    className="border p-3 rounded-lg"
  />

  <input
    type="number"
    name="pricePerWeek"
    placeholder="Price Per Week"
    value={pricingForm.pricePerWeek}
    onChange={handlePricingChange}
    className="border p-3 rounded-lg"
  />

  <input
    type="number"
    name="pricePerMonth"
    placeholder="Price Per Month"
    value={pricingForm.pricePerMonth}
    onChange={handlePricingChange}
    className="border p-3 rounded-lg"
  />

  <input
    type="number"
    step="0.1"
    name="surgeMultiplier"
    placeholder="Surge Multiplier"
    value={pricingForm.surgeMultiplier}
    onChange={handlePricingChange}
    className="border p-3 rounded-lg"
  />

  <input
    type="number"
    name="seasonalDiscount"
    placeholder="Seasonal Discount %"
    value={pricingForm.seasonalDiscount}
    onChange={handlePricingChange}
    className="border p-3 rounded-lg"
  />

  <button
    type="submit"
    className="bg-black text-white rounded-lg py-3"
  >
    {editingId ? "Update Pricing" : "Add Pricing"}
  </button>

</form>
          </div>

          <div className="bg-white rounded-2xl shadow-md overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-4">Vehicle</th>
                  <th className="p-4">Per Hour</th>
                  <th className="p-4">Per Day</th>
                  <th className="p-4">Per Week</th>
                  <th className="p-4">Per Month</th>
                  <th className="p-4">Surge</th>
                  <th className="p-4">Discount</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pricingRules.map((rule) => (
                  <tr key={rule._id} className="border-b hover:bg-gray-50 transition">
                    <td className="p-4  font-semibold">{rule.vehicle?.name}</td>
                    <td className="p-4">${rule.pricePerHour}</td>
                    <td className="p-4">${rule.pricePerDay}</td>
                    <td className="p-4">${rule.pricePerWeek}</td>
                    <td className="p-4">${rule.pricePerMonth}</td>
                    <td className="p-4">x{rule.surgeMultiplier}</td>
                    <td className="p-4 text-green-600 font-medium">{rule.seasonalDiscount}%</td>
                    {/* <td className="p-4">{rule.extraKm}</td> */}

                    <td className="p-4 flex gap-3">
                      
                      <button
                      onClick={() => handleEdit(rule)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg">
                        ✏️
                      </button>

                      <button
                        onClick={() => handleDelete(rule._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg">
                          🗑️
                      </button>

                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            
          </div>
        </section>)}

        {/* Booking Management */}
        {activeSection === "bookings" && (
        <section id="bookings" className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Booking Management</h2>
          </div>

          <div className="bg-white rounded-2xl shadow-md overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-4">Booking ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Vehicle</th>
                  <th className="p-4">Pickup</th>
                  <th className="p-4">Drop</th>
                  <th className="p-4">Dates</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings?.map((booking) => (
                  <tr key={booking._id} className="border-b">
                    <td className="p-4">{booking._id.slice(0,8)}</td>
                    <td className="p-4">{booking.fullName}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={booking.vehicle?.image} alt={booking.vehicle?.name} className="w-16 h-12 rounded object-cover" ></img>
                      </div>
                    </td>
                    <td className="p-4">{booking.pickupAddress}</td>
                    <td className="p-4">{booking.dropAddress}</td>
                    <td className="p-4">
                      {new Date(booking.pickupDate)
                      .toLocaleDateString()}
                      {" - "}
                      {new Date(booking.dropDate)
                      .toLocaleDateString()}
                    </td>
                    <td className="p-4">${booking.totalPrice?.toFixed(2)}</td>
                    <td className="p-4">
                      <span className= {`px-3 py-1 rounded-lg text-white text-sm
                      ${
                        booking.status === "confirmed"
                        ? "bg-green-500"

                        : booking.status === "pending"
                        ? "bg-yellow-500"

                        : "bg-red-500"
                        }`}>
                          {booking.status}
                      </span>
                    </td>

                    <td className="p-4 space-x-2">
                      {booking.status === "pending" && (
                        <>
                        <button onClick={() => handleBookingStatus(booking._id, "confirmed")}
                          className="bg-green-500 text-white px-3 py-1 rounded">
                          ✅ Approve
                        </button>

                        <button onClick={()=> handleBookingStatus(booking._id, "cancelled")} 
                          className="bg-red-500 text-white px-3 py-1 rounded">
                          ❌ Reject
                        </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>)}

        {/* Payment Management */}
        {activeSection === "payments" && (
        <section id="payment" className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Payment Management</h2>
          </div>

          <div className="bg-white rounded-2xl shadow-md overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-4">Transaction ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment._id} className="border-b">
                    <td className="p-4">{payment.transactionId}</td>
                    <td className="p-4">{payment.booking?.fullName}</td>
                    <td className="p-4">{payment.amount.toFixed(2)}</td>
                    <td className="p-4"><span className={`px-3 py-1 rounded-lg text-white ${
                      payment.status === "completed" ? "bg-green-500" : payment.status === "pending" ? "bg-yellow-500" : "bg-red-500"
                    }`}>{payment.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>)}

        {/* User Management */}
        {activeSection === "users" && (
        <section id="users" className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">User Management</h2>
          </div>

          <div className="bg-white rounded-2xl shadow-md overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (users.map((user) => (
                  <tr key={user._id} className="border-b">
                    <td className="p-4">{user.name}</td>
                    <td className="p-4">{user.email}</td>
                    <td className="p-4 capitalize">{user.role}</td>
                    <td className="p-4"><span className={`px-3 py-1 rounded-full text-white text-sm ${
                      user.status === "Active" ? "bg-green-500" : "bg-red-500"}`
                    }>{user.status}</span></td>
                    <td className="p-4 space-x-2">
                      <button onClick={() => handleUserBlock(user._id)} className={`px-3 py-1 rounded text-white ${user.status === "Blocked"
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-yellow-500 hover:bg-yellow-600"
                      }`}>
                        {user.status === "Blocked" ? "Unblock" : "Block"}
                      </button>
                      <button onClick={() => handleUserDelete(user._id)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))):(
                  <tr colSpan="5" className="text-center p-6">No users found</tr>
                )}
              </tbody>
            </table>
          </div>
        </section>)}
      </main>
    </div>
  );
}
