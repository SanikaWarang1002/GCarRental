import { Routes, Route, useLocation } from "react-router-dom"
import Navbar from "../Components/Global/Navbar"
import Footer from "../Components/Global/Footer"
import Login from "../Components/Pages/Login"
import Register from "../Components/Pages/Register"
import BrandDetails from "../Components/Pages/BrandDetails"
import HomePage from "../Components/Pages/HomePage"
import CarDetails from "../Components/Pages/CarDetails"
import TypeDetails from "../Components/Pages/TypeDetails"
import AdminDashboard from "../Components/Pages/AdminDashboard"
import About from "../Components/Pages/AboutUs"

import ContactUs from "../Components/Pages/ContactUs"
import ResultsPage from "../Components/Pages/ResultPage"
import Cart from "../Components/Pages/Cart"
import Checkout from "../Components/Pages/Checkout"
import CarList from "../Components/Pages/CarList"
import MyOrders from "../Components/Pages/MyOrders"
import Receipt from "../Components/Pages/Receipt"
import RentalAccident from "../Components/Pages/RentalAccident"
import BestFoods from "../Components/Pages/BestFoods"
import RentalMistake from "../Components/Pages/RentalMistakes"
import MyAccount from "../Components/Pages/MyAccount"
import Booking from "../Components/Pages/Booking"
import ForgotPassword from "../Components/Pages/ForgotPassword"
import ResetPassword from "../Components/Pages/ResetPassword"


function App() {

  const location = useLocation();

  const hideLayoutRoutes = [
  "/login",
  "/register",
  "/forgot-password",
  "/dashboard"
];

  const hideLayout =hideLayoutRoutes.includes(location.pathname);
 

  return (
    <>
    {!hideLayout && <Navbar/>}
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<HomePage/>}/>
      <Route path="/brand/:name" element={<BrandDetails/>}/>
      <Route path="/car/:slug" element={<CarDetails />} />
      <Route path="/type/:type" element={<TypeDetails />} />
      <Route path="/dashboard" element={<AdminDashboard/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<ContactUs/>}/>
      <Route path="/results" element={<ResultsPage/>}/> 
      <Route path="/cart" element={<Cart/>}/>  
      <Route path="/checkout" element={<Checkout/>}/> 
      <Route path="/cars" element={<CarList/>}/>  
      <Route path="/my-orders" element={<MyOrders/>}/>  
      <Route path="/receipt" element={<Receipt/>}/>
      <Route path="/rental-accident" element={<RentalAccident/>}/>
      <Route path="/best-foods" element={<BestFoods/>}/>
      <Route path="/rental-mistake" element={<RentalMistake/>}/>
      <Route path="/my-account" element={<MyAccount/>}/>
      <Route path="/booking" element={<Booking/>}/>
      <Route path="/forgot-password" element={<ForgotPassword/>}/>
      <Route path="/reset-password/:id" element={<ResetPassword/>}/>
    </Routes>
    {!hideLayout && <Footer/>}
      
    </>
  )
}

export default App
