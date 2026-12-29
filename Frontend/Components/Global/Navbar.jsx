import { FaFacebookF, FaTwitter, FaYoutube, FaPinterest, FaInstagram, FaTimes,} from "react-icons/fa";
import { FiPhone, FiClock, FiMapPin,} from "react-icons/fi";
import { motion } from "framer-motion";
import { FaCarSide } from "react-icons/fa";
import { NavLink, useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { HiOutlineMenu } from "react-icons/hi";


const Navbar = () => {

  const navLinks = [
    "Home",
    "Cars",
    "Booking",
    "About",
    "Contact",
  ];

const location = useLocation();
const isHome = location.pathname === "/";

const [showPages, setShowPages] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  )

  useEffect(() => {
  setUser(JSON.parse(localStorage.getItem("user")));
}, [location.pathname]);

  return (
    <>
    <div className="w-full fixed top-0 left-0 z-50"> 
      {/* TOP BAR - DESKTOP ONLY */} 
      <div className="hidden lg:flex bg-black text-white text-sm justify-between items-center px-10 xl:px-40 py-2"> 
        <div className="flex gap-8 xl:gap-20 items-center"> 
          <div className="flex items-center gap-2"> 
            <FiMapPin className="text-teal-400" /> <span>184 Main Street East 8007</span> 
          </div>
          <div className="flex items-center gap-2"> 
            <FiPhone className="text-teal-400" /> <span>1.800.456.6743</span> 
          </div> 
          <div className="flex items-center gap-2"> 
            <FiClock className="text-teal-400" /> <span>Mon-Fri 09.00 - 17.00</span> 
          </div> 
          </div> 
          <div className="flex gap-5"> 
            <FaFacebookF className="cursor-pointer hover:text-teal-400" /> 
            <FaTwitter className="cursor-pointer hover:text-teal-400" /> 
            <FaYoutube className="cursor-pointer hover:text-teal-400" /> 
            <FaPinterest className="cursor-pointer hover:text-teal-400" /> 
            <FaInstagram className="cursor-pointer hover:text-teal-400" /> 
          </div>
      </div>
    {/* MAIN NAVBAR */}
<div
  className={`flex justify-between items-center px-5 md:px-10 xl:px-40 py-4 shadow-md transition-all duration-300 relative ${
    isHome
      ? "bg-gradient-to-b bg-black/50 to-black/20 text-white"
      : "bg-black/50 text-white"
  }`}
>

  {/* MOVING CAR INTRO */}
  <motion.div
    initial={{
      x: -250,
      opacity: 1,
    }}
    animate={{
      x: "140vw",
      opacity: 1,
    }}
    transition={{
      duration: 7,
      ease: [0.25, 1, 0.5, 1],
    }}
    className="absolute left-0 top-1/2 -translate-y-1/2 text-4xl z-50 pointer-events-none"
  >

    <div className="relative">

      {/* HEADLIGHT */}
      <div className="absolute right-[-50px] top-3 w-28 h-5 bg-gradient-to-r from-teal-400/40 to-transparent blur-xl" />

      {/* CAR */}
      <FaCarSide className="text-white" />

      {/* SMOKE */}
      <motion.div
        animate={{
          opacity: [0.5, 0],
          scale: [1, 2],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.8,
        }}
        className="absolute -left-3 top-4 w-3 h-3 bg-white/40 rounded-full blur-md"
      />

    </div>
  </motion.div>

  {/* MOVING ROAD */}
  <div className="absolute bottom-0 left-0 w-full h-[24px] overflow-hidden">

    <div className="absolute bottom-0 left-0 w-[200%] h-[2px] border-t-2 border-dashed border-white/40" />
    <motion.div
      animate={{
        x: ["0%", "50%"],
      }}
      transition={{
        repeat: Infinity,
        duration: 2,
        ease: "linear",
      }}
      className="absolute bottom-0 left-0 w-[200%] h-[2px] border-t-2 border-dashed border-white/40"
    />

     <motion.div
    initial={{x: "-10vw",}}
    animate={{x: "110vw",}}
    transition={{
      repeat: Infinity,
      duration: 8,
      ease: "linear",
    }}
    className="absolute bottom-[2px] text-[20px]"
  >
    <FaCarSide className="text-red-500 drop-shadow-[0_0_6px_red]" />
  </motion.div>

   <motion.div 
    initial={{x: "-40vw",}}
    animate={{x: "110vw",}}
    transition={{
      repeat: Infinity,
      duration: 11,
      ease: "linear",
      delay: 1,
    }}
    className="absolute bottom-[2px] text-[20px]"
  >
    <FaCarSide className="text-blue-400  drop-shadow-[0_0_6px_cyan]" />
  </motion.div>

   <motion.div
    initial={{x: "-70vw",}}
    animate={{x: "110vw",}}
    transition={{
      repeat: Infinity,
      duration: 13,
      ease: "linear",
      delay: 3,
    }}
    className="absolute bottom-[2px] text-[20px]"
  >
    <FaCarSide className="text-teal-400 drop-shadow-[0_0_6px_teal]" />
  </motion.div>

  <motion.div
    initial={{x: "-90vw",}}
    animate={{x: "110vw",}}
    transition={{
      repeat: Infinity,
      duration: 15,
      ease: "linear",
      delay: 3,
    }}
    className="absolute bottom-[2px] text-[20px]"
  >
    <FaCarSide className="text-yellow-400 drop-shadow-[0_0_6px_yellow]" />
  </motion.div>


  </div>

  {/* LOGO */}
  <motion.img
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      delay: 1.2,
      duration: 0.6,
    }}
    src="https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/themes/grandcarrental/images/logo@2x_white.png"
    className="h-6 md:h-7 relative z-10"
    alt="logo"
  />

  {/* DESKTOP MENU */}
  <ul className="hidden lg:flex gap-8 xl:gap-12 font-medium relative z-10">

    {[
      { name: "Home", to: "/" },
      { name: "Cars", to: "/cars" },
      { name: "Booking", to: "/booking" },
    ].map((item, index) => (
      <motion.li
        key={index}
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.5 + index * 0.15,
          duration: 0.5,
        }}
        whileHover={{
          y: -2,
        }}
        className="relative group"
      >

        <NavLink
          to={item.to}
          className="hover:text-teal-400 transition"
        >
          {item.name}
        </NavLink>

        {/* UNDERLINE */}
        <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-teal-400 transition-all duration-500 group-hover:w-full"></span>

      </motion.li>
    ))}

    {/* PAGES DROPDOWN */}
    <motion.li
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 1.9,
        duration: 0.5,
      }}
      className="relative group hover:text-teal-400 transition cursor-pointer"
      onClick={()=> setShowPages(!showPages)}
    >

      Pages

      <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-teal-400 transition-all duration-500 group-hover:w-full"></span>

      {showPages && (
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.3,
          }}
          className="absolute left-0 top-10 bg-white text-black rounded-lg shadow-2xl w-30 py-3 z-50"
        >

          <NavLink
            to="/about"
            className="block px-4 py-2 hover:bg-gray-100"
          >
            About Us
          </NavLink>

          <NavLink
            to="/contact"
            className="block px-4 py-2 hover:bg-gray-100"
          >
            Contact Us
          </NavLink>

        </motion.div>
      )}
    </motion.li>

    {/* LOGIN */}
    {!user && (
    <motion.li
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 2.1,
        duration: 0.5,
      }}
      whileHover={{
        y: -2,
      }}
      className="relative group"
    >

      <NavLink to="/login">
        Login
      </NavLink>

      <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-teal-400 transition-all duration-500 group-hover:w-full"></span>

    </motion.li>)}

    {/* MyAccount */}
    {user && (
    <motion.li
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 2.1,
        duration: 0.5,
      }}
      whileHover={{
        y: -2,
      }}
      className="relative group"
    >

      <NavLink to="/my-account">
        Profile
      </NavLink>

      <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-teal-400 transition-all duration-500 group-hover:w-full"></span>

    </motion.li>)}

    {/* ADMIN */}
    {user?.role === "admin" && (
      <motion.li
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 2.3,
          duration: 0.5,
        }}
        whileHover={{
          y: -2,
        }}
        className="relative group"
      >

        <NavLink to="/dashboard">
          Dashboard
        </NavLink>

        <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-teal-400 transition-all duration-500 group-hover:w-full"></span>

      </motion.li>
    )}
  </ul>

  {/* RIGHT SIDE */}
  <motion.div
    initial={{
      opacity: 0,
      x: 30,
    }}
    animate={{
      opacity: 1,
      x: 0,
    }}
    transition={{
      delay: 2.2,
      duration: 0.5,
    }}
    className="flex gap-4 items-center relative z-10"
  >

    {/* CART */}
    <Link to="/cart">
      <motion.button
        whileHover={{
          scale: 1.08,
          boxShadow: "0px 0px 20px rgba(45,212,191,0.6)",
        }}
        whileTap={{
          scale: 0.95,
        }}
        className="bg-teal-400 text-black px-4 py-2 rounded-full hover:bg-teal-500 transition"
      >
        🛒
      </motion.button>
    </Link>

    {/* MOBILE MENU BUTTON */}
    <motion.button
      whileTap={{
        scale: 0.9,
      }}
      onClick={() => setMobileMenu(!mobileMenu)}
      className="text-2xl text-white"
    >
      {mobileMenu ? (
        <FaTimes />
      ) : (
        <HiOutlineMenu />
      )}
    </motion.button>

  </motion.div>
</div>
</div>

{/* Mobile and tablet */}

{mobileMenu && ( 
  <div className="lg:hidden bg-black text-white px-6 py-20 space-y-5 shadow-xl">
     <NavLink to="/" className="block hover:text-teal-400" 
     onClick={() => setMobileMenu(false)} > Home </NavLink> 
     <NavLink to="/cars" className="block hover:text-teal-400" 
     onClick={() => setMobileMenu(false)} > Cars </NavLink> 
     <NavLink to="/booking" className="block hover:text-teal-400" 
     onClick={() => setMobileMenu(false)} > Booking </NavLink> 
     <NavLink to="/about" className="block hover:text-teal-400" 
     onClick={() => setMobileMenu(false)} > About Us </NavLink> 
     <NavLink to="/contact" className="block hover:text-teal-400" 
     onClick={() => setMobileMenu(false)} > Contact Us </NavLink> 
     {!user && (<NavLink to="/login" className="block hover:text-teal-400" 
     onClick={() => setMobileMenu(false)} > Login </NavLink>)} 
     {user && (<NavLink to="/my-account" className="block hover:text-teal-400" 
     onClick={() => setMobileMenu(false)} > Profile </NavLink>)} 
     
     {user?.role === "admin" && ( 
      <NavLink to="/dashboard" className="block hover:text-teal-400" 
      onClick={() => setMobileMenu(false)} > Dashboard </NavLink> )} 
      
      {/* MOBILE SOCIALS */} 
      <div className="flex gap-5 pt-4 text-lg border-t border-gray-700"> 
        <FaFacebookF className="hover:text-teal-400 cursor-pointer" /> 
        <FaTwitter className="hover:text-teal-400 cursor-pointer" /> 
        <FaYoutube className="hover:text-teal-400 cursor-pointer" /> 
        <FaPinterest className="hover:text-teal-400 cursor-pointer" /> 
        <FaInstagram className="hover:text-teal-400 cursor-pointer" /> 
        </div> 
      </div> )}
    
    </>
  );
};

export default Navbar;