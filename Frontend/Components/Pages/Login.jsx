import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://gcarrental-backend.onrender.com/api/v1/users/login",
        formData
      );

      localStorage.setItem("token", res.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      toast.success("Login Successful");

      if (res.data.user.role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  // return (
  //   <div className="min-h-screen flex justify-center items-center bg-gray-100">
  //     <form
  //       onSubmit={handleSubmit}
  //       className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
  //     >
  //       <h2 className="text-3xl font-bold mb-6 text-center">
  //         Login
  //       </h2>

  //       <input
  //         type="email"
  //         name="email"
  //         placeholder="Email"
  //         value={formData.email}
  //         onChange={handleChange}
  //         className="w-full border p-3 rounded-lg mb-4"
  //       />

  //       <input
  //         type="password"
  //         name="password"
  //         placeholder="Password"
  //         value={formData.password}
  //         onChange={handleChange}
  //         className="w-full border p-3 rounded-lg mb-4"
  //       />

  //       <button
  //         type="submit"
  //         className="w-full bg-black text-white py-3 rounded-lg"
  //       >
  //         Login
  //       </button>

  //       <p className="mt-4 text-center">
  //         Don't have an account?
  //         <Link
  //           to="/register"
  //           className="text-blue-500 ml-2"
  //         >
  //           Register
  //         </Link>
  //       </p>
  //     </form>
  //   </div>
  // );
  return (
  <div className="min-h-screen flex">

    {/* LEFT SIDE */}
    <div
      className="hidden lg:flex lg:w-1/1 relative bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop')",
      }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 flex flex-col justify-center items-center text-white px-12 text-center">
        <h1 className="title-highlight spacing-text text-4xl md:text-5xl font-bold text-white mb-4 tracking-[4px] relative inline-block">
          GCarRental
        </h1>

        <p className="mt-6 text-xl text-gray-200 max-w-lg leading-8 animate-pulse drop-shadow-[0_0_100px_#06b6d4]">
          Experience premium car rentals with luxury,
          comfort and style.
        </p>
      </div>
    </div>

    {/* RIGHT SIDE */}
    <div className="w-full lg:w-1/2 bg-[#111] flex justify-center items-center p-8">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-10 shadow-2xl"
      >

        <h2 className="text-5xl font-bold text-white text-center">
          Welcome Back
        </h2>

        <p className="text-center text-gray-400 mt-3 mb-10">
          Login to continue your journey
        </p>

        {/* Email */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-transparent border border-gray-600 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:border-yellow-500 outline-none"
          />
        </div>

        {/* Password */}
        <div className="mb-8">
          <label className="block text-gray-300 mb-2">
            Password
          </label>

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-transparent border border-gray-600 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:border-yellow-500 outline-none"
          />

          <p className="text-gray-400 mt-5">
        <Link to="/forgot-password" className="ml-2 text-white hover:text-yellow-300 font-semibold">Forgot Password</Link>
        </p>
        </div>
        

        <button
          type="submit"
          className="w-full bg-teal-500 hover:bg-yellow-400 transition-all duration-300 text-black font-bold py-4 rounded-xl text-lg"
        >
          Login
        </button>

        <p className="text-center text-gray-400 mt-8">
          Don't have an account?

          <Link
            to="/register"
            className="ml-2 text-teal-500 hover:text-yellow-300 font-semibold"
          >
            Register
          </Link>
        </p>

        <p className="text-center text-gray-400 mt-5">
          Back to<Link to="/" className="ml-2 text-teal-500 hover:text-yellow-300 font-semibold">Home Page</Link>
        </p>

        {/* <p className="text-center text-gray-400 mt-5">
        <Link to="/forgot-password" className="ml-2 text-teal-500 hover:text-yellow-300 font-semibold">Forgot Password</Link>
        </p> */}

      </form>

    </div>

  </div>
);
};

export default Login;