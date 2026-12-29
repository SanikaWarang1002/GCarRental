import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEnvelope } from "react-icons/fa";
import axios from "axios";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const [verified, setVerified] = useState(false);
  const [userId, setUserId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email.");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post(
        "https://gcarrental-backend.onrender.com/api/v1/users/forgot-password",
        { email }
      );
      alert(data.message);

      setVerified(true);
      setUserId(data.userId);
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-5"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=2000&auto=format&fit=crop')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="relative z-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl w-full max-w-md p-10 text-white"
      >
        <h1 className="text-4xl font-bold text-center mb-2">
          Forgot Password
        </h1>

        <p className="text-center text-gray-300 mb-8">
          Enter your email address and we'll send you a password reset link.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-4 text-gray-300" />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/20 outline-none border border-white/20 placeholder-gray-300"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />
          </div>

          <motion.button
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.97,
            }}
            type="submit"
            disabled={loading}
            className="w-full bg-teal-500 hover:bg-teal-600 py-3 rounded-xl font-semibold transition"
          >
            {loading
              ? "Sending..."
              : "Send Reset Link"}
          </motion.button>
        </form>

        {verified && (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="mt-6 text-center"
  >
    <p className="text-green-400 mb-4">
      ✔ Email verified successfully.
    </p>

    <button
      onClick={() =>
        navigate(`/reset-password/${userId}`)
      }
      className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition"
    >
      Reset Password
    </button>
  </motion.div>
)}

        <div className="text-center mt-8">
          <Link
            to="/login"
            className="text-teal-400 hover:underline"
          >
            Back to Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;