import { Users, Car, MapPin, Award} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const teamMembers = [
  {
    name: "Jessica Lee",
    role: "CEO",
    image:
      "https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2014/02/pexels-photo-62365-500x500.jpeg",
  },
  {
    name: "John Bennett",
    role: "Asia Tour Expert",
    image:
      "https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2014/02/pexels-photo-57759-500x500.jpeg",
  },
  {
    name: "Christina Hardy",
    role: "Marketing Manager",
    image:
      "https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2014/02/pexels-photo-176045-500x500.jpeg",
  },
  {
    name: "Oliver Doe",
    role: "Europe Tour Expert",
    image:
      "https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2014/02/pexels-photo-167471-500x500.jpeg",
  },
  {
    name: "Jane Bennett",
    role: "Customer Support",
    image:
      "https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2014/02/pexels-photo-48646-1-500x500.jpeg",
  },
];

const stats = [
  {
    icon: <Car size={34} />,
    number: "500+",
    title: "Premium Cars",
  },
  {
    icon: <Users size={34} />,
    number: "10K+",
    title: "Happy Customers",
  },
  {
    icon: <MapPin size={34} />,
    number: "35+",
    title: "Locations",
  },
  {
    icon: <Award size={34} />,
    number: "15+",
    title: "Years Experience",
  },
];

const floatAnimation = {
  animate: {
    y: [0, -14, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const glowAnimation = {
  animate: {
    scale: [1, 1.15, 1],
    opacity: [0.25, 0.5, 0.25],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const About = () => {

  const [formData, setFormData] = useState({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    const handleChange = (e) =>{
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }

    const handleSubmit = (e) => {
      e.preventDefault();

      alert("Message Sent Successfully");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    };

  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <motion.section variants={glowAnimation} 
        className="relative h-[90vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/evening.jpg')",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity:1 }}
        transition={{ duration:1.1 }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 text-center text-white px-6">
  
          {/* <h1 className="text-5xl font-black mb-5">
            About Us
          </h1> */}
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-2xl md:text-3xl font-bold mb-6">
            We are Grand Car Rental Best Car Rental WordPress Theme
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="max-w-2xl mx-auto text-lg text-gray-200">
            Car rental, limousine, and car hire. All in one service.
          </motion.p>
        </div>
      </motion.section>

      {/* About Content */}
      <motion.section initial={{ opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8 }}  className="bg-[#5B57D9] py-20 px-5 text-white">
        <div className="max-w-5xl mx-auto text-center">
    
    {/* Heading */}
    <h2 className="text-3xl md:text-5xl font-extrabold leading-tight max-w-5xl mx-auto">
      This adventure isn’t about
      change but it seems to be an
      inevitability.
    </h2>

    {/* Description */}
    <p className="mt-14 text-xl leading-10 text-gray-200 max-w-6xl mx-auto">
      Meh synth Schlitz, tempor duis single-origin coffee ea next
      level ethnic fingerstache fanny pack nostrud.Photo booth anim
      8-bit hella, PBR 3 wolf moon beard Helvetica. Salvia esse nihil,
      flexitarian Truffaut synth art party deep v chillwave. Seitan
      High Life reprehenderit consectetur cupidatat kogi. Et leggings
      fanny pack, elit bespoke vinyl art party Pitchfork selfies
      master cleanse.
    </p>

    {/* Stats */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-11 mt-24">
      
      <div>
        <motion.h3  animate={{ opacity: [5, 0.75, 1] }}  transition={{
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="text-5xl font-light">
          1,109
        </motion.h3>

        <p className="mt-4 text-2xl text-gray-200">
          Trips
        </p>
      </div>

      <div>
        <motion.h3 animate={{ opacity: [5, 0.75, 1] }}  transition={{
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  }} className="text-5xl font-light">
          7,010
        </motion.h3>

        <p className="mt-4 text-2xl text-gray-200">
          Happy Customers
        </p>
      </div>

    </div>
  </div>
      </motion.section>

      <section
  className="relative bg-cover bg-center py-20 px-6"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070')",
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/60"></div>

  <div className="relative z-10 max-w-7xl mx-auto">
    
    {/* Contact Card */}
    <motion.div  initial={{ opacity: 0, x: -35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8 }}  className="bg-black/90 max-w-xl p-12 rounded-lg">
      
      <h2 className="text-4xl font-bold text-white leading-tight">
        Get In Touch With Us
      </h2>

      <p className="text-gray-300 mt-3 text-xl">
        This is sample of sub title.
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mt-10 space-y-5">
        
        {/* Name */}
        <div>
          <label className="block text-white text-xl font-semibold mb-3">
            Your Name*
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full h-12 bg-white rounded-md px-5 text-black outline-none"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-white text-xl font-semibold mb-3">
            Your Email*
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full h-12 bg-white rounded-md px-5 text-black outline-none"
          />
        </div>

        {/* Subject */}
        <div>
          <label className="block text-white text-xl font-semibold mb-3">
            Subject
          </label>

          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full h-12 bg-white rounded-md px-5 text-black outline-none"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-white text-xl font-semibold mb-3">
            Your Message
          </label>

          <textarea
            rows="8"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full bg-white rounded-md px-5 py-4 text-black outline-none resize-none"
          ></textarea>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="bg-teal-400 text-black px-8 py-3 text-lg font-semibold rounded-md hover:bg-gray-200 transition"
        >
          Send 
        </button>
      </form>
    </motion.div>
  </div>
</section>

      {/* Team Section */}
      <section className="bg-[#f5f5f5] px-5 py-15">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <p className="uppercase tracking-[4px] text-gray-500 mb-3">
            Our Team
          </p>

          <h2 className="text-4xl font-bold">
            Meet Our Experts
          </h2>

          <p className="text-gray-400 text-md mt-4">Car rental, limousine, and car hire. All in one service.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-10 mt-20">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="flex flex-col items-center"
            >
              <motion.img
                src={member.image}
                alt={member.name}
                animate ={{
                  y: [0, -6, 0],
                }}

                transition={{
                  duration:3 + index*0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2,              
                }}

                whileHover={{ scale: 1.07}}
                className="h-50 w-50 rounded-full object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold">
                  {member.name}
                </h3>

                <p className="text-gray-500 mt-2">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    
    </div>
  );
};

export default About;