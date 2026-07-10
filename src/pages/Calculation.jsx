import React, { useState } from "react";
import GoalSavings from "../components/GoalSavings";
import FixedSavings from "../components/FixedSavings";
import LoanCalculator from "../components/LoanCalculator";
import ResultCard from "../components/ResultCard";

function Calculation() {
  const [activeTab, setActiveTab] = useState("goal");
  const [result, setResult] = useState(null);

  const changeTab = (tab) => {
    setActiveTab(tab);
    setResult(null);
  };

  return (
    <div className="w-full bg-white py-12 px-4">

      {/* Tabs */}
      <div className="w-full flex justify-center mb-10">
        <div className="relative w-full max-w-5xl bg-gray-200 rounded-full p-1">

          {/* Slider */}
          <div
            className={`absolute top-1 bottom-1 w-[calc(33.333%-4px)] bg-white rounded-full shadow-md transition-all duration-300 ${
              activeTab === "goal"
                ? "left-1"
                : activeTab === "fixed"
                ? "left-[33.33%]"
                : "left-[66.66%]"
            }`}
          />

          {/* Buttons */}
          <div className="relative grid grid-cols-3">

            <button
              onClick={() => changeTab("goal")}
              className={`z-10 py-3 text-[11px] sm:text-sm md:text-base font-semibold transition-colors ${
                activeTab === "goal"
                  ? "text-black"
                  : "text-gray-600 hover:text-blue-700"
              }`}
            >
              Goal Savings
            </button>

            <button
              onClick={() => changeTab("fixed")}
              className={`z-10 py-3 text-[11px] sm:text-sm md:text-base font-semibold transition-colors ${
                activeTab === "fixed"
                  ? "text-black"
                  : "text-gray-600 hover:text-blue-700"
              }`}
            >
              Fixed Savings
            </button>

            <button
              onClick={() => changeTab("loan")}
              className={`z-10 py-3 text-[11px] sm:text-sm md:text-base font-semibold transition-colors ${
                activeTab === "loan"
                  ? "text-black"
                  : "text-gray-600 hover:text-blue-700"
              }`}
            >
              Loan Calculator
            </button>

          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Left Card */}
        <div className="w-full">
          {activeTab === "goal" && (
            <GoalSavings setResult={setResult} />
          )}

          {activeTab === "fixed" && (
            <FixedSavings setResult={setResult} />
          )}

          {activeTab === "loan" && (
            <LoanCalculator setResult={setResult} />
          )}
        </div>

        {/* Right Card */}
        <div className="w-full">
          <ResultCard
            activeTab={activeTab}
            result={result}
          />
        </div>

      </div>
    </div>
  );
}

export default Calculation;