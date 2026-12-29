import { useParams } from "react-router-dom";
import {  useEffect,useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AddressAutocomplete from "./AddressAutocomplete";
import axios from "axios";


const CarDetails = () => {

  const [car, setCar] = useState(null); 
  const [cars, setCars] = useState([]);

  const [bookingData, setBookingData] = useState({
  fullName: "", email: "", phone: "", pickupAddress: "", pickupDate: "",pickupTime: "",dropAddress: "",dropDate: "",dropTime: "",});

  const { slug } = useParams();
  
  const [showSharePopup, setShowSharePopup] = useState(false);

//   const carImages= [ 
//   car.image,
//   "https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/nw6xremkxkg-nicolai-berntsen.jpg",
//   "https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/traffic-car-vehicle-black.jpg",
//   "https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/evening.jpg",
//   "https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/IMG_3496bfree.jpg",
//   "https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/road-people-street-smartphone.jpg",
// ]
//   const [selectedImage, setSelectedImage] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })

  const fetchCar = async () => {

    try {

      const response = await fetch(
        `https://gcarrental-backend.onrender.com/api/v1/vehicles/slug/${slug}`
      );

      const data = await response.json();

      setCar(data.vehicle);

      const carsResponse = await fetch(
        "https://gcarrental-backend.onrender.com/api/v1/vehicles"
      );

      const carsData = await carsResponse.json();

      setCars(carsData.vehicles);

    } catch (error) {
      console.log(error);
    }
  };

  fetchCar();

}, [slug]);

  // const car = cars.find((c) => c.slug === slug);

  if (!car) {
  return (
    <div className="text-center py-20 text-3xl font-bold">
      Loading...
    </div>
  );
}

  const handleInstantBooking = async () => {

  const token = localStorage.getItem("token");

  console.log("TOKEN:", token);
  
  if (!token) {
    alert("Please login first");
    navigate("/login");
    return;
  }

  try{
    const response = await fetch(
      "https://gcarrental-backend.onrender.com/api/v1/bookings/create",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          vehicle: car._id,
          ...bookingData,
          bookingType: "instant",
        }),
      }
    );

    const data = await response.json();

//     console.log("FULL RESPONSE:", data);
// console.log("BOOKING:", data.booking);
// console.log("BOOKING ID:", data.booking?._id);

    if(!response.ok){
      alert(data.message);
      return;
    }

//     console.log("Sending to Cart:", {
//   ...bookingData,
//   vehicleId: car._id,
//   name: car.name,
//   image: car.image,
//   totalPrice: data.booking.totalPrice,
//   pricingType: data.booking.pricingType,
//   durationHours: data.booking.durationHours,
//   basePrice: data.booking.basePrice,
// });

  const bookingObj = {
  id: data.booking._id,

  ...bookingData,

  vehicleId: car._id,
  name: car.name,
  image: car.image,
  price: car.price,

  totalPrice: data.booking.totalPrice,
  pricingType: data.booking.pricingType,
  durationHours: data.booking.durationHours,
  basePrice: data.booking.basePrice,
  discount: data.booking.basePrice - data.booking.totalPrice,
};  
    console.log("SENDING TO CART:", bookingObj);

    navigate("/cart", {
      state: {
        booking: bookingObj,
      },
    });
  } catch (error){
    console.log(error);
  }
};

const handleBookingRequest = async () => {

  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first");
    navigate("/login");
    return;
  }

  try {

    const response = await fetch("https://gcarrental-backend.onrender.com/api/v1/bookings/create",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        vehicle:car._id,
        ...bookingData,
      }),
    });

    const data = await response.json();

    alert("Booking request sent successfully. Waiting for admin approval.");

    console.log(data);

  } catch (error) {
    console.log(error);
  }
};

const handleChange = (e) => {

  setBookingData({

    ...bookingData,

    [e.target.name]: e.target.value,
  });
};
const getCurrentLocation = () => {

  navigator.geolocation.getCurrentPosition(async (position) => {

    const { latitude, longitude } = position.coords;

    const res = await axios.get(
      "https://nominatim.openstreetmap.org/reverse",
      {
        params: {
          lat: latitude,
          lon: longitude,
          format: "json",
        },
      }
    );

    setBookingData({
      ...bookingData,
      pickupAddress: res.data.display_name,
    });

  });

};

  return (
    <div>

      {/* Hero Section */}
      <div
        className="relative h-[70vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${car.image})` }}
      >

        <div className="absolute inset-0 bg-black/40" />

        {/* <div className="absolute bottom-10 left-10 text-white">
          <h1 className="text-6xl font-bold">
            {car.name}
          </h1>
        </div> */}

      </div>

      {/* Details */}
      <div className="max-w-7xl mx-auto py-10 px-6">

        <div className="flex flex-col lg:flex-row gap-16 items-start ">

        {/* Left content */}
          <div className="w-full lg:w-[58%]">
            <h2 className="text-5xl font-bold mb-2">
              {car.name}
            </h2>

            <div className="flex items-center gap-3">

          <div className="text-indigo-500 text-2xl">
            {"★".repeat(Math.floor(car.rating))}
            {"☆".repeat(5 - Math.floor(car.rating))}
          </div>

          {/* <span className="font-semibold text-lg">
            {car.rating}
          </span> */}

          <span className="text-gray-500">
            {car.reviews} reviews
          </span>

        </div>

        <div className="border-b border-gray-300 my-8"></div>

            <div className="flex gap-10 mb-5 mt-5 text-md md:text-2xl">
              <span className="gap-2">👤{car.passengers} Passengers</span>
              <span className="gap-2">💼{car.luggage} Luggage</span>
              <span className="gap-2">⚙️{car.transmission}</span>
              <span className="gap-2">🚗{car.doors} Doors</span>
            </div>

            <div className="border-b border-gray-300 my-8"></div>

            <div>
              <h2 className="font-bold text-2xl">Refueling</h2>
              <p className="text-gray-700 mb-10">Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache fanny pack nostrud. Photo booth anim 8-bit hella, PBR 3 wolf moon beard Helvetica. Salvia esse nihil, flexitarian Truffaut synth art party deep v chillwave. Seitan High Life reprehenderit consectetur cupidatat kogi. Et leggings fanny pack, elit bespoke vinyl art party Pitchfork selfies master cleanse.</p>
            </div>

            <div>
              <h2 className="font-bold text-2xl">Car Wash</h2>
              <div className="text-gray-700 mb-10">Craft beer elit seitan exercitation, photo booth et 8-bit kale chips proident chillwave deep v laborum. Aliquip veniam delectus, Marfa eiusmod Pinterest in do umami readymade swag. Selfies iPhone Kickstarter, drinking vinegar jean vinegar stumptown yr pop-up artisan sunt. Craft beer elit seitan exercitation, photo booth</div>
            </div>

            <div>
              <h2 className="font-bold text-2xl">No Smoking</h2>
              <div className="text-gray-700 mb-5">See-through delicate embroidered organza blue lining luxury acetate-mix stretch pleat detailing. Leather detail shoulder contrastic colour contour stunning silhouette working peplum. Statement buttons cover-up tweaks patch pockets perennial lapel collar flap chest pockets topline stitching cropped jacket. Effortless comfortable full leather lining eye-catching unique detail to the toe low ‘cut-away’ sides clean and sleek. Polished finish elegant court shoe work duty stretchy slingback strap mid kitten heel this ladylike design.</div>
            </div>

            <div className="border-b border-gray-300 my-8"></div>

            <div className="flex flex-col md:flex-row gap-10">
              <h2 className="font-bold text-2xl min-w-[150px]">Included</h2>
            <div className="grid grid-cols-2 w-fit gap-5">
              {car.features?.map((feature, i) => (
                <p key={i}>✓ {feature}</p>
              ))}
            </div>
            </div>

            <div className="border-b border-gray-300 my-8"></div>

            <div className="flex flex-col md:flex-row gap-10 mt-5">
              <h2 className="font-bold text-2xl min-w-[150px]">Not Included</h2>
              <div className="text-gray-700 mb-5">✕ GPS Navigation</div>
              <div className="text-gray-700 mb-5">✕ Sunroof</div>
            </div>

            <div className="border-b border-gray-300 my-4"></div>
          </div>

          {/* RIGHT SIDE FORM */}
            <div className="w-full lg:absolute lg:right-40 md:right-10 lg:bottom-[-1110px] lg:max-w-[370px] mx-auto z-30">
              
              {/* Price Box */}
              <div className="bg-black/65 text-white rounded-t-xl p-7">
                <div className="flex items-center gap-2">
                  <span className="text-3xl">$</span>

                  <h2 className="text-5xl font-bold">
                    {car.price}
                  </h2>

                  <span className="text-xl mt-5">
                    Per Day
                  </span>
                </div>
              </div>

              {/* Booking Form */}
              <div className="border border-gray-200 rounded-b-xl p-8 bg-white shadow-lg">
                
                <div className="space-y-6">
                  
                  <div>
                    <label className="block mb-2 font-semibold">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="fullName"
                      value={bookingData.fullName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-semibold">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={bookingData.email}
                      onChange={handleChange}
                      placeholder="sample@yourcompany.com"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-semibold">
                      Phone Number
                    </label>

                    <input
                      type="text"
                      name="phone"
                      value={bookingData.phone}
                      onChange={handleChange} 
                      placeholder="+66-4353434"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-semibold">
                      Pickup Address
                    </label>

                    <AddressAutocomplete
                      placeholder= "Pickup Location"
                      value={bookingData.pickupAddress}
                      onSelect={(address)=> setBookingData({
                        ...bookingData, pickupAddress: address,
                      })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-black"
                    />
                  </div>
                  <button type="button" onClick={getCurrentLocation} className="text-teal-600 mt-2 hover:underline">
                    📍 Use My Current Location
                  </button>

                  <div>
                    <label className="block mb-2 font-semibold">
                      Pickup Date
                    </label>

                    <input
                      type="date"
                      name="pickupDate"
                      value={bookingData.pickupDate}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-semibold">
                      Pickup Time
                    </label>

                    <input type="time"
                      name="pickupTime"
                      value={bookingData.pickupTime}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-semibold">
                      Drop Off Address
                    </label>

                    <AddressAutocomplete
                      placeholder="Drop Off Address"
                      value={bookingData.dropAddress}
                      onSelect={(address)=> setBookingData({
                        ...bookingData, dropAddress: address,
                      })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-semibold">
                      Drop Off Date
                    </label>

                    <input
                      type="date"
                      name="dropDate"
                      value={bookingData.dropDate}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-semibold">
                      Drop Off Time
                    </label>

                    <input
                    type="time"
                    name="dropTime"
                    value={bookingData.dropTime}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-black"
                    />
                  </div>

                  <button onClick={handleBookingRequest} className="w-full bg-gray-300 text-black py-2 rounded-lg text-lg font-semibold hover:bg-blue-300 transition border border-black">
                    Request for Booking
                  </button>

                  <div className="flex items-center my-6">
                    <div className="flex-1 h-px bg-gray-300"></div>
                    
                    <span className="px-4 text-gray-500 font-medium">OR</span>
                    <div className="flex-1 h-px bg-gray-300"></div>

                  </div>

                  <button onClick={handleInstantBooking} className="w-full bg-teal-500 text-white py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition border border-black">
                    Book Instantly
                  </button>
                </div>
              </div>

               {/* SHARE THIS CAR BUTTON */}
              <div className="flex justify-end mb-16">
                
                <button onClick={() => setShowSharePopup(true)} className="border border-gray-300 px-25 py-3 mt-8 rounded-lg flex items-center gap-4 text-lg font-medium hover:bg-black hover:text-white transition">
                <span className="text-2xl">✉</span>Share this car</button>

</div>

{/* POPUP */}
{showSharePopup && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

    <div className="bg-white w-full max-w-md rounded-2xl p-8 relative">

      {/* Close Button */}
      <button
        onClick={() => setShowSharePopup(false)}
        className="absolute top-4 right-4 text-2xl"
      >
        ✕
      </button>

      <h2 className="text-3xl font-bold mb-6">
        Share this car
      </h2>

      <div className="space-y-4">

        <button className="w-full border border-gray-300 py-4 rounded-lg hover:bg-gray-100 transition">
          Copy Link
        </button>

        <button className="w-full border border-gray-300 py-4 rounded-lg hover:bg-gray-100 transition">
          Share on WhatsApp
        </button>

        <button className="w-full border border-gray-300 py-4 rounded-lg hover:bg-gray-100 transition">
          Share on Facebook
        </button>

        <button className="w-full border border-gray-300 py-4 rounded-lg hover:bg-gray-100 transition">
          Share on Twitter
        </button>

      </div>
    </div>
  </div>
)}
          </div>
        </div>

      

        {/* SIMILAR CARS SECTION */}
<div className="md:mt-80">

  {/* Heading */}
  <div className="border-b border-gray-300 pb-4 mb-10">
    <h2 className="text-3xl font-bold">
      Similar cars
    </h2>
  </div>

  {/* Cards */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

    {cars
      .filter((c) => c.slug !== car.slug)
      .slice(0, 3)
      .map((item) => (
        <Link to={`/car/${item.slug}`}>
        <div
          key={item.slug}
          onClick={() => navigate(`/car/${item.slug}`)}
          className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-2xl transition duration-300 bg-white"
        >

          {/* Car Image */}
          <div className="overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-[260px] object-cover hover:scale-105 transition duration-500"
            />
          </div>

          {/* Card Content */}
          <div className="p-6">

            {/* Name + Price */}
            <div className="flex justify-between items-start">

              <div>
                <h3 className="text-2xl font-bold leading-tight">
                  {item.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-3 mt-3">

                  <div className="text-indigo-500 text-lg">
                    {"★".repeat(Math.floor(item.rating))}
                    {"☆".repeat(5 - Math.floor(item.rating))}
                  </div>

                  <span className="text-gray-600">
                    {item.reviews} reviews
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="text-right">
                <div className="flex items-start gap-1">
                  <span className="text-lg mt-1">$</span>

                  <h2 className="text-5xl font-bold">
                    {item.price}
                  </h2>
                </div>

                <p className="text-gray-500">
                  Per Day
                </p>
              </div>
            </div>

            {/* Specs */}
            <div className="flex gap-10 mt-8 text-gray-700">

              <div className="flex flex-col items-center">
                <span className="text-2xl">👤</span>
                <p>{item.passengers}</p>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-2xl">💼</span>
                <p>{item.luggage}</p>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-2xl">⚙️</span>
                <p>{item.transmission}</p>
              </div>

            </div>
          </div>
        </div>
        </Link>
      ))}
  </div>
</div>
      </div>
    </div>
  );
};

export default CarDetails;