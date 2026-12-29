import { FaFacebookF, FaTwitter, FaYoutube, FaPinterest, FaInstagram } from "react-icons/fa";
import { FiPhone, FiClock, FiMapPin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-black text-white px-6 sm:px-10 lg:px-40 py-12">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

        {/* About */}
        <div>
          <h2 className="text-xl font-semibold mb-4">About Us</h2>

          <p className="text-gray-400 mb-4 leading-7">
            Getting dressed up and traveling with good friends makes for a shared,
            unforgettable experience.
          </p>

          <h1 className="text-2xl font-bold">GCarRental</h1>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Contact Info</h2>

          <div className="flex items-center gap-3 mb-3 text-gray-300">
            <FiPhone />
            <span>1-567-124-44227</span>
          </div>

          <div className="flex items-start gap-3 mb-3 text-gray-300">
            <FiMapPin className="mt-1" />
            <span>
              184 Main Street East Perl Habour 8007
            </span>
          </div>

          <div className="flex items-start gap-3 mb-4 text-gray-300">
            <FiClock className="mt-1" />
            <span>
              Mon - Sat 8.00 - 18.00 <br />
              Sunday CLOSED
            </span>
          </div>

          <div className="flex flex-wrap gap-4 text-xl">

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white cursor-pointer hover:scale-110 transition">
              <FaFacebookF />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-400 text-white cursor-pointer hover:scale-110 transition">
              <FaTwitter />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-600 text-white cursor-pointer hover:scale-110 transition">
              <FaYoutube />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-500 text-white cursor-pointer hover:scale-110 transition">
              <FaPinterest />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-500 text-white cursor-pointer hover:scale-110 transition">
              <FaInstagram />
            </div>

          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Newsletter</h2>

          <p className="text-gray-400 mb-4 leading-7">
            Don't miss a thing! Sign up to receive daily deals
          </p>

          <input
            type="email"
            placeholder="Your Email Address"
            className="w-full p-3 rounded-md mb-4 bg-white text-black outline-none"
          />

          <button className="w-full bg-teal-400 hover:bg-teal-500 transition py-3 rounded-md font-semibold text-black">
            Subscribe
          </button>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col lg:flex-row justify-between items-center gap-4 text-gray-400 text-sm">

        <p className="text-center lg:text-left">
          © Copyright Grand Car Rental Theme Demo – Theme by ThemeGoods
        </p>

        <div className="flex flex-wrap justify-center gap-6">

          <span className="cursor-pointer hover:text-white transition">
            About Us
          </span>

          <span className="cursor-pointer hover:text-white transition">
            Limousine
          </span>

          <span className="cursor-pointer hover:text-white transition">
            Services
          </span>

          <span className="cursor-pointer hover:text-white transition">
            FAQs
          </span>

          <span className="cursor-pointer hover:text-white transition">
            Contact Us
          </span>

        </div>
      </div>

    </footer>
  );
};

export default Footer;