import React from "react";

const Tabs = ({ activeTab, setActiveTab, setResult }) => {
  const changeTab = (tab) => {
    setActiveTab(tab);
    setResult(null);
  };

  return (
    <div className="w-full flex justify-center mb-8 px-4">
      <div className="relative w-full max-w-5xl bg-gray-200 rounded-full p-1 overflow-hidden">

        {/* Animated Slider (Fixed alignment using translate-x) */}
        <div
          className={`absolute top-1 bottom-1 left-1 w-[calc(100%/3-8px)] bg-white rounded-full shadow-md transition-transform duration-300 ease-out ${
            activeTab === "goal"
              ? "translate-x-0"
              : activeTab === "fixed"
              ? "translate-x-full"
              : "translate-x-[200%]"
          }`}
        />

        {/* Buttons */}
        <div className="relative grid grid-cols-3">
          <button
            onClick={() => changeTab("goal")}
            className={`z-10 py-3 px-2 text-[10px] sm:text-xs md:text-sm lg:text-base font-semibold transition-colors duration-200 ${
              activeTab === "goal"
                ? "text-black"
                : "text-gray-600 hover:text-blue-700"
            }`}
          >
            Goal Savings
          </button>

          <button
            onClick={() => changeTab("fixed")}
            className={`z-10 py-3 px-2 text-[10px] sm:text-xs md:text-sm lg:text-base font-semibold transition-colors duration-200 ${
              activeTab === "fixed"
                ? "text-black"
                : "text-gray-600 hover:text-blue-700"
            }`}
          >
            Fixed Savings
          </button>

          <button
            onClick={() => changeTab("loan")}
            className={`z-10 py-3 px-2 text-[10px] sm:text-xs md:text-sm lg:text-base font-semibold transition-colors duration-200 ${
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
  );
};

export default Tabs;