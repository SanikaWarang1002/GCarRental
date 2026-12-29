import { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaYoutube, FaPinterest, FaInstagram, } from "react-icons/fa";
import { carTypes } from "../Global/data/carTypes";

const CarList = () => {
  const navigate = useNavigate();

  const location = useLocation();

  const filters = location.state || {};

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedBrand, setSelectedBrand] = useState(filters.brand || "");
  const [selectedType, setSelectedType] = useState(filters.type || "");
  const [sortOption, setSortOption] = useState(filters.sort || "");
  const [filteredCars, setFilteredCars] = useState([]);
  const [searchBrand, setSearchBrand] = useState("");

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 6;

  const handleCarClick = (slug) => {
    setLoading(true);

    setTimeout(() => {
      navigate(`/car/${slug}`);
    }, 1800);
  };

  useEffect(() => {
    if(location.state){
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
  }, [location.state]);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await fetch("https://gcarrental-backend.onrender.com/api/v1/vehicles");

        const data = await res.json();

        if (data.success) {
          // RANDOMIZE CARS
          const shuffledCars = [...data.vehicles].sort(
            () => Math.random() - 0.5
          );

          setVehicles(shuffledCars);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchVehicles();
  }, []);

  // PAGINATION LOGIC
  const filteredVehicles = vehicles.filter((car) => {

  const matchesBrand = selectedBrand
    ? car.brand?.toLowerCase() ===
      selectedBrand.toLowerCase()
    : true;

  let matchesType = true;

if (selectedType) {

  const selectedTypeData = carTypes.find(
    (type) =>
      type.name.toLowerCase() ===
      selectedType.toLowerCase()
  );

  matchesType = selectedTypeData
    ? selectedTypeData.cars.some((carName)=> car.name?.toLowerCase().includes(carName.toLowerCase())) : true;
}

  return matchesBrand && matchesType;
});

const totalPages = Math.ceil(
  filteredVehicles.length / carsPerPage
);

  const currentCars = useMemo(() => {

  let updatedCars = [...vehicles];

  // FILTER BRAND
  if (selectedBrand) {
    updatedCars = updatedCars.filter(
      (car) =>
        car.brand?.toLowerCase() ===
        selectedBrand.toLowerCase()
    );
  }

  
  // FILTER TYPE
if (selectedType) {

  const selectedTypeData = carTypes.find(
    (type) =>
      type.name.toLowerCase() ===
      selectedType.toLowerCase()
  );

  if (selectedTypeData) {

    updatedCars = updatedCars.filter((car) =>
      selectedTypeData.cars.some((carName) => car.name ?.toLowerCase().includes(carName.toLowerCase()))
    );
  }
}
  // SORTING
  if (sortOption === "lowToHigh") {
    updatedCars.sort((a, b) => a.price - b.price);
  }

  if (sortOption === "highToLow") {
    updatedCars.sort((a, b) => b.price - a.price);
  }

  if (sortOption === "model") {
    updatedCars.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sortOption === "popularity") {
    updatedCars.sort(
      (a, b) => (b.bookings || 0) - (a.bookings || 0)
    );
  }

  if (sortOption === "review") {
    updatedCars.sort(
      (a, b) => (b.rating || 0) - (a.rating || 0)
    );
  }

  // PAGINATION
  const startIndex = (currentPage - 1) * carsPerPage;
  const endIndex = startIndex + carsPerPage;

  return updatedCars.slice(startIndex, endIndex);

}, [
  vehicles,
  currentPage,
  selectedBrand,
  selectedType,
  sortOption,
]);

  const handleSearch = () => {
  setCurrentPage(1);

  window.scrollTo({
    top: 500,
    behavior: "smooth",
  });
};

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

  return (
    <div className="bg-white">
      {/* HERO */}
      <div
        className="relative h-[70vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/50 hero-frame"></div>

        <div className="relative h-full flex items-end px-10 md:px-20 pb-16 text-white">
          <div>
            <h1 className="title-highlight spacing-text text-4xl md:text-5xl font-bold uppercase tracking-[4px] mb-4">
              Luxury Fleet
            </h1>

            <p className="text-lg text-gray-200 max-w-2xl">
              Explore our premium luxury vehicles crafted for comfort,
              performance, and unforgettable driving experiences.
            </p>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* FILTER SECTION */}
<div className=" py-14 px-4">
  <div className="max-w-7xl mx-auto bg-white border border-gray-200 rounded-md p-6">
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

      {/* CATEGORY */}
      <select
        value={selectedBrand}
        onChange={(e) => setSelectedBrand(e.target.value)}
        className="h-[60px] border border-gray-300 rounded-md px-5 text-lg outline-none text-gray-700"
      >
        <option value="">Category</option>

        {[...new Set(vehicles.map((car) => car.brand))].map((brand, index) => (
          <option key={index} value={brand}>
            {brand}
          </option>
        ))}
      </select>

      {/* TYPE */}
      <select
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
        className="h-[60px] border border-gray-300 rounded-md px-5 text-lg outline-none text-gray-700"
      >
        <option value="">Others</option>

        <option value="Coupe">Coupe</option>
        <option value="Sedan">Sedan</option>
        <option value="SUV">SUV</option>
      </select>

      {/* SORT */}
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="h-[60px] border border-gray-300 rounded-md px-5 text-lg outline-none text-gray-700"
      >
        <option value="">Sort By</option>

        <option value="lowToHigh">
          Price Low to High
        </option>

        <option value="highToLow">
          Price High to Low
        </option>

        <option value="model">
          Sort by Model
        </option>

        <option value="popularity">
          Sort by Popularity
        </option>

        <option value="rating">
          Sort by Rating Score
        </option>
      </select>

      {/* SEARCH BUTTON */}
      <button
        onClick={() => setSearchBrand(selectedBrand)}
        className="h-[60px] bg-[#16d1c1] hover:bg-[#11b8aa] text-white text-xl font-semibold rounded-md transition duration-300"
      >
        Search
      </button>

    </div>
  </div>
</div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT */}
          <div className="lg:col-span-2">
            <div className="space-y-10">
              {currentCars.map((car) => (
                <div
                  key={car._id}
                  onClick={() => handleCarClick(car.slug)}
                  className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition duration-300 cursor-pointer"
                >
                  {/* IMAGE */}
                  <div className="overflow-hidden">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-[450px] object-cover hover:scale-105 transition duration-500"
                    />
                  </div>

                  {/* DETAILS */}
                  <div className="p-8">
                    {/* TOP */}
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      {/* LEFT */}
                      <div>
                        <h2 className="text-4xl font-bold mb-4">
                          {car.name}
                        </h2>

                        <div className="flex items-center gap-3">
                          <div className="text-indigo-500 text-2xl">
                            {"★".repeat(Math.floor(car.rating || 5))}
                            {"☆".repeat(
                              5 - Math.floor(car.rating || 5)
                            )}
                          </div>

                          <span className="text-gray-500">
                            {car.reviews || 120} reviews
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
                    </div>

                    {/* FEATURES */}
                    <div className="grid grid-cols-2 w-fit gap-y-3 gap-x-8 text-gray-700 mt-6">
                      {(Array.isArray(car.features)
                        ? car.features
                        : car.features?.split(","))?.map((feature, i) => (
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

              {/* NO CARS */}
              {currentCars.length === 0 && (
                <div className="text-center py-20">
                  <h2 className="text-3xl font-bold mb-3">
                    No Cars Available
                  </h2>

                  <p className="text-gray-500">
                    Vehicles will appear here once added by admin.
                  </p>
                </div>
              )}

              {/* PAGINATION */}
              <div className="flex justify-center items-center gap-4 pt-6">
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentPage(index + 1);

                      window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                      });
                    }}
                    className={`w-12 h-12 rounded-full font-bold transition duration-300 ${
                      currentPage === index + 1
                        ? "bg-black text-white"
                        : "bg-gray-100 hover:bg-black hover:text-white"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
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

export default CarList;