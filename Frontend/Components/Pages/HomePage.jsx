import { useState } from "react";
import { FaCar, FaSmile, FaHeart } from "react-icons/fa";
import { brands } from "../Global/data/brands"
import { carTypes } from "../Global/data/carTypes";
import { useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import { articles } from "../Global/data/articles";
import { motion } from "framer-motion";



const features = [
  {
    icon: <FaCar size={40} />,
    title: "Variety of Car Brands",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor."
  },
  {
    icon: <FaSmile size={40} />,
    title: "Best Rate Guarantee",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor."
  },
  {
    icon: <FaHeart size={40} />,
    title: "Awesome Customer Support",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor."
  }
];


const HomePage = () => {

  const navigate = useNavigate();

  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedSort, setSelectedSort] = useState("");

  const sortOptions = [
  "Price Low to High",
  "Price High to Low",
  "Sort by Model",
  "Sort by Popularity",
  "Sort by Review Score"
];
  
  // SEARCH FUNCTION
const handleSearch = () => {
  navigate("/cars", {
    state: {
      brand: selectedBrand,
      type: selectedType,
      sort: selectedSort,
    },
  });
};

  return (
    <>
    {/* First section */}
    <div className="relative min-h-screen w-full">
    {/* <div className="energy"></div> */}
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scan"
        style={{
          backgroundImage:
            "url('https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/IMG_3496bfree.jpg')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10">
        {/* <Navbar /> */}

        {/* Center Content */}
        <div className="flex flex-col items-center justify-center h-screen text-center px-4">

          <h1 className="text-white text-5xl md:text-6xl font-bold mb-4">
            Find Best Car & Limousine
          </h1>

          <p className="text-gray-200 mb-8">
            From as low as $10 per day with limited time offer discounts
          </p>

          {/* Search Bar */}
          <div className=" p-3 flex flex-col md:flex-row gap-4 w-full max-w-5xl ">

            <select 
            value={selectedBrand} 
            onChange={(e) => setSelectedBrand(e.target.value)} 
            className="p-3 bg-white rounded-md border outline-none w-full">
              <option value="">Any Brand</option>

              {brands.map((brand, index) =>(
                <option key={index} value={brand.name}>
                  {brand.name}
                </option>
              ))}
            </select>

            <select 
            value={selectedType} 
            onChange={(e) => setSelectedType(e.target.value)} 
            className="p-3 bg-white rounded-md border outline-none w-full">
              <option value="">Any Type</option>

              {carTypes.map((type, index) => (
                <option key={index} value={type.name}>
                  {type.name}
                </option>
              ))}
            </select>

            <select 
            value={selectedSort} 
            onChange={(e)=> setSelectedSort(e.target.value)}
            className="p-3 bg-white rounded-md border outline-none w-full">
              <option value="">Sort By</option>

              {sortOptions.map((option, index) =>(
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>

            <button 
            type="button" 
            onClick={handleSearch} 
            className="bg-teal-500 text-white px-8 py-3 rounded-md w-full md:w-auto hover:bg-teal-600 transition">
              Search
            </button>

          </div>
        </div>
      </div>
    </div>

    {/* Cars section */}
    <div className="bg-gray-100 py-16 px-6 md:px-10">
      <div className="max-w-6xl mx-auto px-4">

      {/* Heading */}
      <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 60 }} whileInView={{opacity:1, y:0}} transition={{duration:0.8}} viewport={{once: true}}>
        <h2 className="text-4xl font-bold">
          First Class Car Rental & Limousine Services
        </h2>
        <p className="text-gray-500 mt-2">
          We offer professional car rental & limousine services in our range of high-end vehicles
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm-grid-cols-2 md:grid-cols-3 gap-5">

        {brands.map((brand, index) => (
          <motion.div
            key={index}
            initial={{opacity:0, y:80}}
            whileInView={{opacity:1, y:0}}
            whileHover={{y: -12, scale:1.04}}
            transition={{duration:0.6, delay: index * 0.15,}}
            viewport={{once: false, amount: 0.2}}
            onClick={() => navigate(`/brand/${brand.name.toLowerCase().replace(/\s+/g, "-")}`)}
            className="relative w-90 group rounded-lg overflow-hidden shadow-md cursor-pointer"
          >
            {/* Image */}
            <img
              src={brand.image}
              alt={brand.name}
              className="w-90 h-60 md:h-80 object-cover transform group-hover:scale-110 transition duration-500"
            />

            <div className="continuous-shine"></div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition duration-300" />

            {/* Text */}
            <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold">
              {brand.name}
            </h3>
          </motion.div>
        ))}

      </div>
      </div>
    </div>

    {/* Find car by type */}
    <div className="bg-gray-100 py-16 px-6 md:px-10">

      <div className="max-w-6xl mx-auto px-4 md:px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Find Car by Type
          </h2>
          <p className="text-gray-500 mt-2">
            We offer professional car rental & limousine services in our range of high-end vehicles
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {carTypes.map((type, index) => (
            <motion.div
              key={index}
              initial={{opacity:0, y:80}}
              whileInView={{opacity:1, y:0}}
              whileHover={{y: -12, scale:1.04}}
              transition={{duration:0.6, delay: index * 0.15,}}
              viewport={{once: false, amount: 0.2}}
              onClick={() => navigate(`/type/${type.name.toLowerCase().replace(/\s+/g, "-")}`)}
              className="relative group rounded-lg overflow-hidden shadow-md cursor-pointer"
            >
              {/* Image */}
              <img
                src={type.image}
                alt={type.name}
                className="w-90 h-60 md:h-80 object-cover transition duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition" />

              {/* Text */}
              <h3 className="absolute bottom-5 left-5 text-white text-2xl font-bold">
                {type.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </div>

    {/* Video section */}
    <div className="relative w-full h-screen overflow-hidden">

      {/* YouTube Background */}
      <iframe
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        src="https://www.youtube.com/embed/k2dqhxW0SEU?autoplay=1&mute=1&controls=0&loop=1&playlist=k2dqhxW0SEU&modestbranding=1&showinfo=0"
        title="Background Video"
        allow="autoplay"
      ></iframe>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-[1250px] md:h-full text-center px-4">
        
        <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">
          Our Fleet, Your Fleet
        </h2>

        <p className="text-gray-300 max-w-2xl mb-6">
          We know the difference is in the details and that’s why our car rental services stand out.
        </p>

        <h3 className="text-white text-xl md:text-2xl mb-6">
          Call Now (54)-344-4533-4
        </h3>

        <button className="bg-teal-500 px-3 md:px-6 py-3 rounded-md text-white hover:bg-teal-600 transition">
          Request a Quote
        </button>
      </div>
    </div>

    {/* Why choose us Blue section */}
    <div className="bg-[#5856d6] py-15 text-white">

      <div className="max-w-7xl mx-auto px-4 md:px-5">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Why Choose Us</h2>
          <p className="text-gray-200 mt-2">
            Explore our first class limousine & car rental services
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

          {features.map((item, index) => (
            <div key={index} className="flex flex-col items-center">

              {/* Icon */}
              <div className="mb-6 text-white opacity-90">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-200 max-w-xs">
                {item.desc}
              </p>

            </div>
          ))}

        </div>
      </div>
    </div>

    {/* Article and Tips card */}
    <div className="bg-gray-100 py-20">

      <div className="max-w-7xl  mx-auto px-4 md:px-8">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Articles & Tips</h2>
          <p className="text-gray-500 mt-2">
            Explore some of the best tips from around the world
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {articles.map((item, index) => (
            <Link
            key={index}
            to={item.path}>
            <div
              className="bg-white rounded-sm overflow-hidden shadow-sm 
              flex flex-col h-[500px]
              transform transition duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-60 object-cover"
              />

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs uppercase font-bold tracking-wider mb-5">
                  {item.date}
                </p>

                <h3 className="text-2xl font-bold mb-5">
                  {item.title}
                </h3>

                <p className="text-black-300 text-sm mb-5">
                  {item.desc}
                </p>

                <span className="mt-auto text-gray-400 text-sm flex items-center gap-1 hover:text-black transition">
                  Read More → 
                </span>
              </div>
            </div>
            </Link>
          ))}

        </div>
      </div>
    </div>
    </>
  );
};

export default HomePage;