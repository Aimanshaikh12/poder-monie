import React from "react";
import hero from "../assets/hero.png";
import { FaCalculator } from "react-icons/fa";
import Calculation from "./Calculation";

const Calculators = () => {
  return (
    <>
      {/* Hero Section */}
      <div
        className="w-full flex flex-col items-center justify-center gap-5 bg-cover bg-center  px-5 py-12 text-center"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <FaCalculator className="text-blue-700 text-4xl md:text-5xl" />

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          Financial <span className="text-blue-600">Calculators</span>
        </h1>

        <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-3xl leading-relaxed">
          Plan your financial future with our easy-to-use calculators.
          Calculate savings goals, investment returns, and loan repayments
          to make informed decisions.
        </p>
      </div>

      <Calculation />
    </>
  );
};

export default Calculators;
