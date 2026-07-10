import React, { useState } from "react";
import logo from "/src/assets/logo.png";
import hero from "../assets/hero.png";
import {
  FaEye,
  FaEyeSlash,
  FaApple,
  FaFacebookF,
  FaArrowLeft
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";


import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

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

  <div className="w-full max-w-md bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 shadow-sm">
    {/* Logo */}
    <div className="flex flex-col items-center text-center">
      <img
        src={logo}
        alt="logo"
        className="w-10 h-10 sm:w-12 sm:h-12"
      />

      <h1 className="mt-2 text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#295CBF]">
        PoderMonie
      </h1>

      <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-semibold text-gray-800">
        Sign In
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Join our platform and start your journey
      </p>
    </div>

    {/* Form */}
    <form className="mt-8 space-y-5">

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Email Address
        </label>

        <input
          type="email"
          placeholder="Enter your Email"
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

      {/* Sign In */}
      <button
        type="submit"
        className="w-full rounded-md bg-[#264DAF] py-3 text-white font-medium hover:bg-blue-700 transition"
      >
        Sign In
      </button>
    </form>

    {/* Divider */}
    <div className="my-6 flex items-center">
      <div className="h-px flex-1 bg-gray-200"></div>

      <span className="px-4 text-xs sm:text-sm text-gray-500 whitespace-nowrap">
        Or sign in with
      </span>

      <div className="h-px flex-1 bg-gray-200"></div>
    </div>

    {/* Social Login */}
    <div className="flex justify-center gap-4 sm:gap-5">
      <button className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gray-200 hover:shadow-md">
        <FaApple className="text-lg sm:text-xl" />
      </button>

      <button className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gray-200 hover:shadow-md">
        <FcGoogle className="text-lg sm:text-xl" />
      </button>

      <button className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gray-200 hover:shadow-md">
        <FaFacebookF className="text-blue-600 text-lg" />
      </button>
    </div>

    {/* Footer */}
    <p className="mt-8 text-center text-sm text-gray-500">
      Don't have an account?{" "}
      <NavLink
        to="/register"
        className="font-medium text-blue-600 hover:underline"
      >
        Sign Up Here
      </NavLink>
    </p>
  </div>
</div>
  );
};

export default Login;