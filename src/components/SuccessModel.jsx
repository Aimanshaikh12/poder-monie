import React from "react";
import { FaTimes } from "react-icons/fa";
import successImage from "../assets/successImage.png"; // Add your image here

const SuccessModel = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
   <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6">
  <div className="relative w-full max-w-6xl rounded-3xl bg-white p-5 sm:p-8 lg:p-10">

    {/* Close Button */}
    <button
      onClick={onClose}
      className="absolute top-4 right-4 sm:top-6 sm:right-6 text-gray-700 hover:text-red-500 transition"
    >
      <FaTimes size={18} />
    </button>

    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8">

      {/* Left Side */}
      <div className="text-center lg:text-left">

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[58px] font-bold leading-tight text-black">
          Message Sent
          <br />
          <span className="text-[#1456C5]">
            Successfully!
          </span>
        </h1>

        <p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-500">
          We'll get back to you within 24 hours.
        </p>

        <button
          onClick={onClose}
          className="mt-8 sm:mt-10 w-full sm:w-60 h-12 rounded-xl bg-[#0B73F6] text-white hover:bg-blue-700 transition"
        >
          Continue
        </button>

      </div>

      {/* Right Side */}
      <div className="flex justify-center">
        <img
          src={successImage}
          alt="Success"
          className="w-full max-w-55 sm:max-w-75 md:max-w-95 lg:max-w-120"
        />
      </div>

    </div>
  </div>
</div>
  );
};

export default SuccessModel;