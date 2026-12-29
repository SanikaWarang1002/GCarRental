import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronDown, FaArrowRight } from "react-icons/fa";
import AddressAutocomplete from "./AddressAutocomplete";


const Booking = () => {
  const navigate = useNavigate();

  const { id } = useParams();
  const [vehicles, setVehicles] = useState([]);
  const [openFAQ, setOpenFAQ] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);

  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",

    vehicle: "",
 
    pickupAddress: "",
    pickupDate: "",
    pickupTime: "",

    dropAddress: "",
    dropDate: "",
    dropTime: "",

    days: 1,

    bookingType: "request",
  });

  const [loading, setLoading] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Booking Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Login Protection
    if (!token) {
      alert("Please login first");

      navigate("/login");

      return;
    }

    try {
      setLoading(true);

      const bookingData = {
        ...formData,

        vehicle: formData.vehicle || id,
      };

      const res = await axios.post(
        "https://gcarrental-backend.onrender.com/api/v1/bookings/create",
        bookingData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Booking Created Successfully");

      console.log(res.data);

      navigate("/");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Booking Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  fetchVehicles();
}, []);

const fetchVehicles = async () => {
  try {
    const res = await axios.get(
      "https://gcarrental-backend.onrender.com/api/v1/vehicles"
    );

    setVehicles(res.data.vehicles);
  } catch (error) {
    console.log(error);
  }
};

const faqs = [
  {
    question: "Can I rent a vehicle for one month or longer?",
    answer:
      "Yes. We offer weekly, monthly and custom long-term rental plans tailored to your travel requirements.",
  },
  {
    question: "How long does booking approval take?",
    answer:
      "Most booking requests are reviewed within 24 hours. Our team will contact you once your request has been processed.",
  },
  {
    question: "Can I modify my booking after submitting the request?",
    answer:
      "Absolutely. Before your booking is confirmed, you can contact our support team to update your rental dates, locations or vehicle preference.",
  },
  {
    question: "Do long-term rentals receive discounts?",
    answer:
      "Yes. The longer your rental duration, the better the pricing. We also provide corporate and seasonal offers.",
  },
  {
    question: "Are all vehicles insured?",
    answer:
      "Yes. Every vehicle in our fleet is fully insured and undergoes routine maintenance and safety inspections.",
  },
];

const carImages = [
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200",
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200",
  "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200",
];

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentImage((prev) => (prev + 1) % carImages.length);
  }, 4000);

  return () => clearInterval(interval);
}, []);

  return (
  <div className="bg-gray-100">

    {/* HERO SECTION */}

    <section
      className="relative h-[75vh] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=2000&auto=format&fit=crop')",
      }}
    >
      <div className="absolute inset-0 bg-black/75"></div>

      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">

        <div>

          {/* <p className="uppercase tracking-[8px] text-teal-400 mb-6">
            Luxury Car Rental
          </p> */}

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Long-Term Rental
            <br />
            Request
          </h1>

          <p className="mt-8 max-w-3xl mx-auto text-lg text-gray-300 leading-8">

            Planning a vacation, business trip, wedding,
            or need a luxury vehicle for an extended period?

            Submit your rental request and our specialists
            will prepare a personalized offer with the
            best pricing and vehicle options.

          </p>

          <a
            href="#booking-form"
            className="inline-block mt-10 bg-teal-500 hover:bg-teal-600 text-white px-10 py-4 rounded-full font-semibold transition"
          >
            Request Your Rental
          </a>

        </div>

      </div>
    </section>

    {/* INTRO SECTION */}

    <section className="max-w-7xl mx-auto px-6 py-20 overflow-hidden">

  <div className="grid lg:grid-cols-2 gap-12 items-center">

    {/* LEFT CONTENT */}
    <motion.div
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-teal-500 font-semibold uppercase tracking-widest"
      >
        Premium Booking Service
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-5xl font-bold mt-4 leading-tight"
      >
        Looking for a Car
        <br />
        Beyond Standard Rentals?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-gray-600 leading-8"
      >
        Our long-term rental service is designed for customers
        who require premium vehicles for multiple days,
        weeks or even months.

        Whether it's a corporate requirement,
        destination wedding, family vacation,
        VIP travel or a special event,
        we'll tailor the perfect rental package.
      </motion.p>

      {/* STATS */}
      <div className="mt-10 grid grid-cols-2 gap-5">

        {[
          { title: "Flexible", subtitle: "Rental Plans" },
          { title: "24/7", subtitle: "Customer Support" },
          { title: "100%", subtitle: "Sanitized Fleet" },
          { title: "Best", subtitle: "Long-Term Pricing" },
        ].map((item, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.2,
              duration: 0.5,
            }}
            whileHover={{
              y: -12,
              scale: 1.05,
              rotate: -1,
            }}
            className="bg-white shadow-xl rounded-2xl p-6 cursor-pointer border border-transparent hover:border-teal-500 transition"
          >

            <h3 className="text-3xl font-bold text-teal-500">
              {item.title}
            </h3>

            <p className="mt-2 text-gray-600">
              {item.subtitle}
            </p>

          </motion.div>

        ))}

      </div>

    </motion.div>

    {/* RIGHT IMAGE */}
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      animate={{
        y: [0, -12, 0],
      }}
      style={{
        animationDuration: "5s",
      }}
    >

      <motion.img
        src={carImages[currentImage]}
        alt="Luxury Car"
        className="w-full rounded-3xl h-[400px] shadow-2xl transition-all duration-1000"
        whileHover={{
          scale: 1.05,
          rotate: 1,
        }}
        transition={{
          duration: 0.4,
        }}
        effect="coverflow"
        centeredSlides={true}
        slidesPerView={1.3}
      />


    </motion.div>

  </div>

</section>

    {/* BOOKING FORM */}

    <section
      id="booking-form"
      className="max-w-7xl mx-auto px-6 pb-24"
    >

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

        <div className="bg-black text-white p-10">

          <h2 className="text-4xl font-bold">
            Request Your Rental
          </h2>

          <p className="text-gray-300 mt-3">

            Complete the form below and our team
            will review your request and contact you shortly.

          </p>

        </div>

        <div className="p-10">

          <form
            onSubmit={handleSubmit}
            className="grid lg:grid-cols-2 gap-8"
          >

            {/* Personal Details section starts here */}

            {/* PERSONAL INFORMATION */}

<div className="lg:col-span-2">
  <h3 className="text-2xl font-bold mb-6 border-b pb-3">
    👤 Personal Information
  </h3>
</div>

{/* Full Name */}

<div>
  <label className="block font-semibold mb-2">
    Full Name
  </label>

  <input
    type="text"
    name="fullName"
    placeholder="John Smith"
    value={formData.fullName}
    onChange={handleChange}
    required
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  />
</div>

{/* Email */}

<div>
  <label className="block font-semibold mb-2">
    Email Address
  </label>

  <input
    type="email"
    name="email"
    placeholder="john@email.com"
    value={formData.email}
    onChange={handleChange}
    required
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  />
</div>

{/* Phone */}

<div>
  <label className="block font-semibold mb-2">
    Phone Number
  </label>

  <input
    type="text"
    name="phone"
    placeholder="+91 XXXXX XXXXX"
    value={formData.phone}
    onChange={handleChange}
    required
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  />
</div>

{/* Vehicle */}

<div>
  <label className="block font-semibold mb-2">
    Select Vehicle
  </label>

  <select
    name="vehicle"
    value={formData.vehicle}
    onChange={handleChange}
    required
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  >
    <option value="">
      Choose a vehicle
    </option>

    {vehicles.map((car) => (
      <option
        key={car._id}
        value={car._id}
      >
        Model: {car.name} • Brand: {car.brand} • ${car.price}/day
      </option>
    ))}
  </select>
</div>

{/* Rental Days */}

<div>
  <label className="block font-semibold mb-2">
    Rental Days
  </label>

  <input
    type="number"
    name="days"
    min="1"
    value={formData.days}
    onChange={handleChange}
    required
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  />
</div>

{/* RENTAL DETAILS */}

<div className="lg:col-span-2 mt-6">
  <h3 className="text-2xl font-bold mb-6 border-b pb-3">
    📍 Rental Details
  </h3>
</div>

{/* Pickup Address */}

<div>
  <label className="block font-semibold mb-2">
    Pickup Address
  </label>

  <AddressAutocomplete
    value={formData.pickupAddress}
    placeholder="Pickup Location"
    onSelect={(address)=> setFormData({
      ...formData, pickupAddress: address})}
    // required
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  />
</div>


{/* Drop Address */}

<div>
  <label className="block font-semibold mb-2">
    Drop Address
  </label>

  <AddressAutocomplete
    placeholder="Drop Location"
    value={formData.dropAddress}
    onSelect={(address)=> setFormData({
      ...formData, dropAddress: address,
    })}
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  />
</div>

{/* Pickup Date */}

<div>
  <label className="block font-semibold mb-2">
    Pickup Date
  </label>

  <input
    type="date"
    name="pickupDate"
    value={formData.pickupDate}
    onChange={handleChange}
    required
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  />
</div>

{/* Pickup Time */}

<div>
  <label className="block font-semibold mb-2">
    Pickup Time
  </label>

  <input
    type="time"
    name="pickupTime"
    value={formData.pickupTime}
    onChange={handleChange}
    required
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  />
</div>

{/* Return Date */}

<div>
  <label className="block font-semibold mb-2">
    Return Date
  </label>

  <input
    type="date"
    name="dropDate"
    value={formData.dropDate}
    onChange={handleChange}
    required
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  />
</div>

{/* Return Time */}

<div>
  <label className="block font-semibold mb-2">
    Return Time
  </label>

  <input
    type="time"
    name="dropTime"
    value={formData.dropTime}
    onChange={handleChange}
    required
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  />
</div>

{/* BOOKING TYPE */}

<div className="lg:col-span-2 mt-6">
  <h3 className="text-2xl font-bold mb-6 border-b pb-3">
    🚗 Booking Preference
  </h3>
</div>

<div className="lg:col-span-2">
  <select
    name="bookingType"
    value={formData.bookingType}
    onChange={handleChange}
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
  >
    <option value="request">
      Request Booking (Recommended for Long-Term Rentals)
    </option>

    <option value="instant">
      Instant Booking
    </option>
  </select>
</div>

{/* Information Card */}

<div className="lg:col-span-2 bg-teal-50 border border-teal-200 rounded-2xl p-8 mt-4">
  <h3 className="text-2xl font-bold mb-4 text-teal-700">
    Why choose a Long-Term Rental?
  </h3>

  <ul className="space-y-3 text-gray-700">
    <li>✔ Exclusive discounts for extended rentals.</li>
    <li>✔ Flexible pickup and return scheduling.</li>
    <li>✔ Luxury, SUV and Sports car options.</li>
    <li>✔ Dedicated support throughout your rental.</li>
    <li>✔ Personalized pricing for corporate and event bookings.</li>
  </ul>
</div>

{/* Submit Button */}

<div className="lg:col-span-2 mt-6">
  <button
    type="submit"
    disabled={loading}
    className="w-full bg-black hover:bg-teal-600 transition duration-300 text-white py-5 rounded-2xl text-xl font-semibold"
  >
    {loading
      ? "Submitting Request..."
      : "Request Long-Term Rental"}
  </button>
</div>

</form>

</div>

</div>

</section>

{/* HOW IT WORKS */}

<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <motion.div className="text-center mb-14"
    initial={{ opacity: 0, y: -50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false }}
    transition={{ duration: 0.8 }}>

      <p className="uppercase tracking-[6px] text-teal-500 font-semibold">
        Simple Process
      </p>

      <h2 className="text-5xl font-bold mt-4">
        How It Works
      </h2>

      <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
        Renting a luxury vehicle for an extended period is quick and hassle-free.
        Follow these simple steps to begin your journey.
      </p>

    </motion.div>

    <div className="flex flex-col lg:flex-row items-stretch justify-center gap-6">

      <motion.div className="bg-gray-50 rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition"
      initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }}  viewport={{ once: false }} transition={{duration:0.6, delay:0.2}} whileHover={{y: -12, scale:1.05,}}>

        <div className="w-14 h-14 mx-auto rounded-full bg-teal-500 text-white flex items-center justify-center text-2xl font-bold">
          1
        </div>

        <h3 className="text-2xl font-semibold mt-6">
          Submit Request
        </h3>

        <p className="text-gray-600 mt-4">
          Fill out the booking request with your preferred vehicle,
          rental duration and travel details.
        </p>

      </motion.div>
      <FaArrowRight className="hidden lg:block text-4xl text-teal-500" />

      <motion.div className="bg-gray-50 rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition"
      initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }}  viewport={{ once: false }} transition={{duration:0.6, delay:0.2}} whileHover={{y: -12, scale:1.05,}}>

        <div className="w-16 h-16 mx-auto rounded-full bg-teal-500 text-white flex items-center justify-center text-2xl font-bold">
          2
        </div>

        <h3 className="text-2xl font-semibold mt-6">
          Review
        </h3>

        <p className="text-gray-600 mt-4">
          Our team reviews your request and checks
          vehicle availability.
        </p>

      </motion.div>

      <FaArrowRight className="hidden lg:block text-4xl text-teal-500" />

      <motion.div className="bg-gray-50 rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition"
      initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }}  viewport={{ once: false }} transition={{duration:0.6, delay:0.2}} whileHover={{y: -12, scale:1.05,}}>

        <div className="w-15 h-15 mx-auto rounded-full bg-teal-500 text-white flex items-center justify-center text-2xl font-bold">
          3
        </div>

        <h3 className="text-2xl font-semibold mt-6">
          Confirmation
        </h3>

        <p className="text-gray-600 mt-4">
          Receive your personalized quotation
          and booking confirmation.
        </p>

      </motion.div>

      <FaArrowRight className="hidden lg:block text-4xl text-teal-500" />

      <motion.div className="bg-gray-50 rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition"
      initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }}  viewport={{ once: false }} transition={{duration:0.6, delay:0.2}} whileHover={{y: -12, scale:1.05,}}>

        <div className="w-16 h-16 mx-auto rounded-full bg-teal-500 text-white flex items-center justify-center text-2xl font-bold">
          4
        </div>

        <h3 className="text-2xl font-semibold mt-6">
          Drive Away
        </h3>

        <p className="text-gray-600 mt-4">
          Collect your luxury vehicle and enjoy
          your premium driving experience.
        </p>

      </motion.div>

    </div>

  </div>
</section>

{/* RENTAL POLICIES */}

<section className="py-20 bg-gray-100">

  <div className="max-w-6xl mx-auto px-6">

    <div className="text-center mb-14">

      <p className="uppercase tracking-[6px] text-teal-500 font-semibold">
        Rental Information
      </p>

      <h2 className="text-5xl font-bold mt-4">
        Rental Policies
      </h2>

    </div>

    <div className="grid md:grid-cols-2 gap-8">

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <ul className="space-y-5 text-lg text-gray-700">

          <li>✔ Minimum rental period: <strong>3 Days</strong></li>

          <li>✔ Driver must possess a valid driving license.</li>

          <li>✔ Government-issued ID verification is required.</li>

          <li>✔ Security deposit may apply depending on the vehicle.</li>

        </ul>

      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <ul className="space-y-5 text-lg text-gray-700">

          <li>✔ Fuel policy varies according to the rental package.</li>

          <li>✔ Late returns may incur additional charges.</li>

          <li>✔ Additional drivers can be added upon request.</li>

          <li>✔ Corporate rental plans receive special pricing.</li>

        </ul>

      </div>

    </div>

  </div>

</section>

{/* FAQ */}

<section className="py-24 bg-white">

  <div className="max-w-5xl mx-auto px-6">

    <div className="text-center mb-16">

      <p className="uppercase tracking-[6px] text-teal-500 font-semibold">
        Frequently Asked Questions
      </p>

      <h2 className="text-5xl font-bold mt-4">
        Everything You Need to Know
      </h2>

      <p className="text-gray-600 mt-6">
        Find answers to the most common questions about
        our premium long-term rental service.
      </p>

    </div>

    <div className="space-y-5">

      {faqs.map((faq, index) => (

        <motion.div
          key={index}
          layout
          className="bg-gray-50 rounded-2xl shadow-lg overflow-hidden"
        >

          <button
            onClick={() =>
              setOpenFAQ(openFAQ === index ? null : index)
            }
            className="w-full flex justify-between items-center p-7 text-left"
          >

            <h3 className="text-xl font-semibold">

              {faq.question}

            </h3>

            <motion.div
              animate={{
                rotate: openFAQ === index ? 180 : 0,
              }}
              transition={{
                duration: 0.3,
              }}
            >

              <FaChevronDown
                className="text-teal-500"
                size={20}
              />

            </motion.div>

          </button>

          <AnimatePresence>

            {openFAQ === index && (

              <motion.div
                initial={{
                  opacity: 0,
                  height: 0,
                }}
                animate={{
                  opacity: 1,
                  height: "auto",
                }}
                exit={{
                  opacity: 0,
                  height: 0,
                }}
                transition={{
                  duration: 0.35,
                }}
                className="overflow-hidden"
              >

                <div className="px-7 pb-7 text-gray-600 leading-8">

                  {faq.answer}

                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </motion.div>

      ))}

    </div>

  </div>

</section>

</div>

)};

export default Booking;