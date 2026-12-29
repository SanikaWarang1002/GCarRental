import React, { useState } from "react";
import { FaFacebookF, FaTwitter, FaYoutube, FaPinterest, FaInstagram } from "react-icons/fa";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
    <div>

      {/* HERO SECTION */}
      <motion.section
        className="h-[90vh] bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/driver-2.jpg')",
        }}
        initial={{ backgroundSize: "100%" }}
        animate={{ backgroundSize: ["100%", "110%", "100%"] }}
        transition={{
    duration: 20,
    repeat: Infinity,
    ease: "easeInOut",
  }}
      >
        <motion.div  animate={{ opacity: [0.65, 0.9, 0.65] }}
    transition={{
      duration: 7,
      repeat: Infinity,
      ease: "easeInOut",
    }}  className="absolute inset-0 bg-black/45"></motion.div>

        <div className="relative z-10 text-center text-white px-6 mt-28">
          {/* <h1 className="text-5xl font-black mb-5">
            Contact Us
          </h1> */}

          {/* <p className="text-xl font-medium">
            This is sample of page tagline and you can set it up using page option
          </p> */}
        </div>
      </motion.section>

      {/* <p className="flex justify-center mt-10">Just over a month into my trip and I wonder how I’ve changed, if at all. Certainly the experiences I’ve had and things I’ve seen have shaped me in someway.</p> */}

      {/* CONTACT FORM */}
      <section>
        <p className="text-center max-w-7xl mx-auto leading-tight mt-10 font-bold text-2xl ">Just over a month into my trip and I wonder how I’ve changed, if at all. Certainly the experiences I’ve had and things I’ve seen have shaped me in someway.</p>

        <div className="flex justify-center gap-4 text-xl mt-5">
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

        <div className="max-w-7xl mx-auto px-6 flex justify-center">

            <motion.form
              onSubmit={handleSubmit}
              className="mt-10 space-y-7 w-full max-w-2xl mx-auto"

              initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.1 }}
  variants={{
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  }}
            >

              <div>
                <label className="text-black text-md font-semibold block mb-3">
                  Your Name*
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full h-12 rounded-md px-6 text-lg border border-gray-400 outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="text-black text-md font-semibold block mb-3">
                  Your Email*
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full h-12 rounded-md px-6 text-lg border border-gray-400 outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="text-black text-md font-semibold block mb-3">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full h-12 rounded-md px-5 text-lg border border-gray-400 outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="text-black text-md font-semibold block mb-3">
                  Your Message
                </label>

                <textarea
                  rows="8"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-md p-5 text-lg border border-gray-400 outline-none focus:border-teal-400"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-teal-400 text-white font-semibold px-8 py-2 rounded-md text-lg transition mb-20"
              >
                Send
              </button>

            </motion.form>
          </div>
      </section>

      <motion.section className="grid grid-cols-1 md:grid-cols-2"  initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.25}}}}>
  
  {/* Left Image */}
  <div className="relative h-[500px] overflow-hidden" variants={{ hidden: {opacity: 0, y: 50}, visible: {opacity:1, y:0},}} transition={{ duration:0.9, ease: "easeOut"}}>
    <img
      src="https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/pexels-photo-165888.jpeg"
      alt="car"
      className="w-full h-full object-cover"
    />

    <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white px-10 text-center">
      <h2 className="text-4xl font-bold mb-4">California</h2>

      <p className="text-lg leading-8 max-w-md">
       78 Collective Street
      </p>
      <p className="text-lg leading-8 max-w-md">
       Manhattan
      </p>
      <p className="text-lg leading-8 max-w-md">
       Kignston
      </p>
      <p className="text-lg leading-8 max-w-md">
       United State
      </p>
    </div>
  </div>

  {/* Right Image */}
  <div className="relative h-[500px]">
    <img
      src="https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/cfi7_hcxecu-anthony-delanoix.jpg"
      alt="car"
      className="w-full h-full object-cover"
    />

    <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white px-10 text-center">
      <h2 className="text-4xl font-bold mb-4">
        London
      </h2>

      <p className="text-lg leading-8 max-w-md">
        732/21 Second Street
      </p>
      <p className="text-lg leading-8 max-w-md">
       King Street
      </p>
      <p className="text-lg leading-8 max-w-md">
       Kignston
      </p>
      <p className="text-lg leading-8 max-w-md">
       United State
      </p>
      
    </div>
  </div>

      </motion.section>

    </div>
  );
};

export default ContactUs;