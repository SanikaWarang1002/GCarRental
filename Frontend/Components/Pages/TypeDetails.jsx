import { useParams, useNavigate } from "react-router-dom";
import { carTypes } from "../Global/data/carTypes";
import { cars } from "../Global/data/cars";
import { FaFacebookF, FaTwitter, FaYoutube, FaPinterest, FaInstagram } from "react-icons/fa";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TypeDetails = () => {

  const { type } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  

  // Find selected type
  const selectedType = carTypes.find(
    (item) => item.name.toLowerCase().replace(/\s+/g, "-") === type
  );

  if (!selectedType) {
    return <div>Type not found</div>;
  }

  // Filter cars belonging to this type
  const filteredCars = cars.filter((car) =>
    selectedType.cars.includes(car.name)
  );

  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, []);

  return (
    <div>

      {/* HERO SECTION */}
      <div
        className="relative h-[70vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${selectedType.image})`
        }}
      >
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 h-full flex items-end px-10 md:px-20 pb-16 text-white">

          <h1 className="title-highlight spacing-text text-4xl md:text-5xl font-bold text-white mb-4 uppercase tracking-[4px] relative inline-block">
            {selectedType.name}
          </h1>

          {/* <p className="text-lg max-w-2xl">
            This is description of car type. You can set it from car type admin page.
          </p> */}

        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-10">

          {filteredCars.map((car) => (

            <div
              key={car.id}
              onClick={() => navigate(`/car/${car.slug}`)}
              className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition duration-300 cursor-pointer"
            >

              {/* IMAGE */}
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-[450px] object-cover"
              />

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
                        {"★".repeat(Math.floor(car.rating))}
                        {"☆".repeat(5 - Math.floor(car.rating))}
                      </div>

                      <span className="text-gray-500">
                        {car.reviews} reviews
                      </span>

                    </div>

                  </div>

                  {/* PRICE */}
                  <div className="text-left md:text-right">

                    <div className="flex items-start md:justify-end">

                      <span className="text-2xl mt-1 mr-1">$</span>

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
                    👤 {car.passengers} Passengers
                  </div>

                  <div className="flex items-center gap-3">
                    💼 {car.luggage} Luggage
                  </div>

                  <div className="flex items-center gap-3">
                    ⚙️ {car.transmission}
                  </div>

                </div>

                {/* FEATURES */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">

                  {car.features.map((feature, i) => (

                    <p
                      key={i}
                      className="flex items-center gap-2 text-lg text-gray-800"
                    >
                      <span className="text-green-600 font-bold text-xl">
                        ✓
                      </span>

                      {feature}

                    </p>

                  ))}

                </div>

              </div>
            </div>

          ))}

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
  );
};

export default TypeDetails;