import React, { useState } from "react";
import { FaArrowLeft, FaEye, FaEyeSlash } from "react-icons/fa";
import hero from "../assets/hero.png";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import logo from "/src/assets/logo.png";

const Register = () => {
   const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
   <div
  className="min-h-screen flex items-center justify-center relative bg-cover bg-center bg-no-repeat px-4 py-8"
  style={{ backgroundImage: `url(${hero})` }}
>
  {/* Back Button */}
  <button
    onClick={() => navigate("/")}
    className="absolute top-4 left-4 sm:top-6 sm:left-6 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center"
  >
    <FaArrowLeft className="text-gray-600 text-sm" />
  </button>

  {/* Form Card */}
  <div className="w-full max-w-md bg-white rounded-2xl border border-blue-200 shadow-sm p-6 sm:p-8">

    {/* Logo */}
    <div className="flex flex-col items-center text-center">
      <img
        src={logo}
        alt="logo"
        className="w-10 h-10 sm:w-12 sm:h-12"
      />

      <h1 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#264DAF]">
        PoderMonie
      </h1>

      <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-gray-800">
        Create Account
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Join our platform and start your journey
      </p>
    </div>

    {/* Form */}
    <form className="mt-8 space-y-5">

      {/* Full Name */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Full Name
        </label>

        <input
          type="text"
          placeholder="Enter your Full Name"
          className="w-full rounded-md bg-gray-100 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Email Address
        </label>

        <input
          type="email"
          placeholder="Enter Your Email Address"
          className="w-full rounded-md bg-gray-100 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Password
        </label>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your Password"
            className="w-full rounded-md bg-gray-100 px-4 py-3 pr-10 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      {/* Confirm Password */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Confirm Password
        </label>

        <div className="relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Your Password"
            className="w-full rounded-md bg-gray-100 px-4 py-3 pr-10 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full rounded-md bg-[#264DAF] py-3 text-white font-medium hover:bg-blue-700 transition"
      >
        Create Account
      </button>
    </form>

    {/* Footer */}
    <p className="mt-8 text-center text-sm text-gray-500">
      Already have an account?{" "}
      <NavLink
        to="/login"
        className="font-medium text-blue-600 hover:underline"
      >
        Sign In Here
      </NavLink>
    </p>
  </div>
</div>
  );
};

export default Register;