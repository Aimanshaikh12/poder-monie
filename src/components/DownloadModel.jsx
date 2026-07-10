import React from "react";
import { FaTimes, FaArrowDown } from "react-icons/fa";

const DownloadModel = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center px-4 py-6">

  <div className="relative bg-white rounded-3xl w-full max-w-4xl p-6 sm:p-8 md:p-10">

    {/* Close Button */}
    <button
      onClick={onClose}
      className="absolute top-4 right-4 sm:top-6 sm:right-6 text-xl hover:text-red-500 transition"
    >
      <FaTimes />
    </button>

    <div className="flex flex-col items-center text-center">

      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
        Download Our
        <br />
        <span className="text-blue-700">PoderMonie</span> App
      </h1>

      {/* Sub Heading */}
      <h3 className="text-blue-700 text-lg sm:text-xl md:text-2xl font-medium mt-6">
        Get More Than Just a Glimpse
      </h3>

      {/* Description */}
      <p className="text-gray-500 text-sm sm:text-base mt-4 leading-7 max-w-2xl">
        You've seen a preview—now explore the complete solutions.
      </p>

      <p className="text-blue-700 text-base sm:text-lg md:text-xl font-medium mt-4 max-w-2xl leading-7">
        Download the app now and access every detail, benefit, and feature.
      </p>

      {/* Button */}
      <button
        className="mt-8 w-full sm:w-auto sm:min-w-260px md:min-w-[320px] bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-3 rounded-xl flex items-center justify-center gap-3"
      >
        <FaArrowDown />
        Download App
      </button>

    </div>

  </div>

</div>
  );
};

export default DownloadModel;