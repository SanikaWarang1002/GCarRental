import { useParams, useNavigate } from "react-router-dom";
import { brands } from "../Global/data/brands";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaYoutube, FaPinterest, FaInstagram } from "react-icons/fa";

const BrandDetails = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCarClick = (slug) => {

    setLoading(true);

    setTimeout(() => {
      navigate(`/car/${slug}`);
    }, 1800);
  };

  // Find brand
  const brand = brands.find(
    (b) => b.name.toLowerCase().replace(/\s+/g, "-") === name
  );
  

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  useEffect(() =>{
    const fetchVehicles = async () => {
      try{
        const res = await fetch("https://gcarrental-backend.onrender.com/api/v1/vehicles")

        const data = await res.json();

        if(data.success) {
          setVehicles(data.vehicles);
        }
      }catch(error){
        console.log(error);
      }
    };
    fetchVehicles();
  },[]);

  /* LOADING SCREEN */
if (loading) {
  return (
    <div className="fixed inset-0 bg-black z-[9999] overflow-hidden flex items-center justify-center">

      {/* ROAD */}
      <div className="absolute bottom-28 w-full border-t-4 border-dashed border-white/20"></div>

      {/* SUPERCAR */}
      <motion.div
        initial={{
          x: "-120vw",
        }}
        animate={{
          x: "120vw",
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 text-[310px] z-20"
      >
        🏎️
      </motion.div>

      {/* LOADING TEXT */}
      <div className="flex gap-2 text-white text-5xl font-bold tracking-[10px]">

        {"LOADING".split("").map((letter, index) => (
          <motion.span
            key={index}
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: [0, 1, 0.3, 1],
              y: [30, 0],
            }}
            transition={{
              delay: index * 0.15,
              duration: 0.8,
              repeat: Infinity,
              repeatDelay: 0.5,
            }}
            className="drop-shadow-[0_0_15px_white]"
          >
            {letter}
          </motion.span>
        ))}

      </div>

      {/* SPEED GLOW */}
      <motion.div
        animate={{
          opacity: [0.2, 0.8, 0.2],
          scale: [1, 1.4, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 w-[500px] h-[120px] bg-red-500/20 blur-3xl rounded-full"
      />

    </div>
  );
}

  if (!brand) {
    return (
      <div className="text-center py-20 text-3xl font-bold">
        Brand Not Found
      </div>
    );
  }
  // Filter cars by brand
  const filteredCars = vehicles.filter(
    (car) => car.brand?.toLowerCase().trim() === brand.name.toLowerCase().trim()
  );

  return (
    
    <div className="bg-white">

      {/* HERO SECTION */}
      <div
        className="relative h-[70vh] bg-cover bg-center items-start"
        style={{
          backgroundImage: `url(${brand.image})`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 hero-frame"></div>

        {/* Content */}
        <div className="relative h-full flex items-end px-10 md:px-20 pb-16 text-white">
          <div>
            <h1 className="title-highlight spacing-text text-4xl md:text-5xl font-bold text-white mb-4 uppercase tracking-[4px] relative inline-block" >
              {brand.name}
            </h1>

            <p className="text-lg text-gray-200 max-w-2xl">
              {brand.description}
            </p>
          </div>
        </div>
      </div>

      {/* MAIN SECTION */}
      <div className="max-w-7xl mx-auto px-4 py-16">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT SIDE */}
          <div className="lg:col-span-2">

            <div className="space-y-10">

              {filteredCars.map((car) => (
                <div key={car._id} onClick={() => handleCarClick(car.slug)} className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition duration-300 cursor-pointer">

               {filteredCars.length === 0 && (
                  <div className="text-center py-20">
                    <h2 className="text-3xl font-bold mb-3">
                      No Cars Available
                    </h2>

                    <p className="text-gray-500">
                      Vehicles for this brand will appear here once added by admin.
                    </p>
                  </div>
                )}   

  {/* IMAGE TOP */}
  <div className="overflow-hidden">
    <img
      src={car.image}
      alt={car.name}
      className="w-full h-[450px] object-cover hover:scale-105 transition duration-500"
    />
  </div>

  {/* DETAILS BELOW */}
  <div className="p-8">

    {/* TOP SECTION */}
    <div className="flex flex-col md:flex-row justify-between gap-6">

      {/* LEFT */}
      <div>

        <h2 className="text-4xl font-bold mb-4">
          {car.name}
        </h2>

        {/* Reviews */}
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

      </div>

      {/* PRICE */}
      <div className="text-left md:text-right">

        <div className="flex md:justify-end items-start">

          <span className="text-2xl mr-1 mt-1">$</span>

          <h2 className="text-4xl font-bold leading-none">
            {car.price}
          </h2>

        </div>

        <p className="text-gray-500 mt-3 text-lg">
          Per Day
        </p>

      </div>

    </div>

    {/* DIVIDER */}
    <div className="border-b border-gray-200 my-4"></div>

    {/* SPECS */}
    <div className="flex flex-wrap gap-10 mb-8 text-gray-700">

      <div className="flex items-center gap-3">
        <span className="text-md">👤</span>
        <p className="text-md">
          {car.passengers} Passengers
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-md">💼</span>
        <p className="text-md">
          {car.luggage} Luggage
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-md">⚙️</span>
        <p className="text-md">
          {car.transmission}
        </p>
      </div>

      {/* <div className="flex items-center gap-3">
        <span className="text-2xl">🚗</span>
        <p className="text-lg">
          {car.doors} Doors
        </p>
      </div> */}

    </div>

    {/* FEATURES */}
    <div className="grid grid-cols-2 w-fit gap-y-3 gap-x-8 text-gray-700 mt-6">

      {(Array.isArray(car.features) ? car.features : car.features?.split(","))?.map((feature, i) => (
        <div
          key={i}
          className="flex items-center gap-3"
        >
          <span className="text-green-600 text-xl">
            ✓
          </span>

          <span>{feature.trim()}</span>
        </div>
      ))}

    </div>

  </div>
</div>
              ))}

            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-5 lg:sticky lg:top-5 self-start">

            {/* INFO BOX */}
            <div className="border border-gray-200 rounded-lg p-3">

              <h2 className="text-2xl font-bold mb-2">
                For More Informations
              </h2>

              <div className="border-b border-gray-200 mb-6"></div>

              <div className="space-y-2 text-gray-600 text-sm">

                <p className="flex items-center gap-3">
                  📞 1-567-124-44227
                </p>

                <p className="flex items-center gap-3">
                  ⏰ Mon - Sat 8.00 - 18.00
                </p>

              </div>
            </div>

            {/* RENTAL TIPS */}
            <div className="border border-gray-200 rounded-lg p-5">

              <h2 className="text-2xl font-bold mb-5">
                Rental Tips
              </h2>

              <div className="border-b border-gray-200 mb-5"></div>

              <div className="space-y-8">

                <div className="flex gap-4 items-center">
                  <img
                    src="https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/traffic-car-vehicle-black-150x150.jpg"
                    alt=""
                    className="w-20 h-20 rounded-full object-cover"
                  />

                  <div>
                    <h3 className="font-bold text-xl leading-7">
                      America Car Rental Offers Lowest Car Rental Rates
                    </h3>

                    <p className="text-gray-500 mt-2">
                      January 5, 2017
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <img
                    src="https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/pexels-photo-245374-150x150.jpeg"
                    alt=""
                    className="w-20 h-20 rounded-full object-cover"
                  />

                  <div>
                    <h3 className="font-bold text-xl leading-7">
                      How to Enjoy Sightseeing Los Angeles With Car Rentals
                    </h3>

                    <p className="text-gray-500 mt-2">
                      January 4, 2017
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <img
                    src="https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/road-people-street-smartphone-150x150.jpg"
                    alt=""
                    className="w-20 h-20 rounded-full object-cover"
                  />

                  <div>
                    <h3 className="font-bold text-xl leading-7">
                      Ride Across the Blue Ridge Parkway
                    </h3>

                    <p className="text-gray-500 mt-2">
                      January 3, 2017
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* SOCIAL */}
            <div className="border border-gray-200 rounded-lg p-5">

              <h2 className="text-2xl font-bold mb-3">
                Connect with Us
              </h2>

              <div className="border-b border-gray-200 mb-5"></div>

              <div className="flex gap-9 text-xl">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white cursor-pointer">
              <FaFacebookF />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-400 text-white cursor-pointer">
              <FaTwitter />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-600 text-white cursor-pointer">
              <FaYoutube />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-500 text-white cursor-pointer">
              <FaPinterest />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-500 text-white cursor-pointer">
              <FaInstagram />
            </div>

          </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandDetails;