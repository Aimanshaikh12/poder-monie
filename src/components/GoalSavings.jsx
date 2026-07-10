import React, { useState } from "react";
import { FaBullseye } from "react-icons/fa";

const GoalSavings = ({ setResult }) => {
  const [targetAmount, setTargetAmount] = useState("");
  const [months, setMonths] = useState("");
  const [interestRate, setInterestRate] = useState("");

  const calculateSavings = () => {
    if (!targetAmount || !months || !interestRate) {
      alert("Please fill all fields");
      return;
    }

    const P = Number(targetAmount);
    const n = Number(months);
    const annualRate = Number(interestRate);

    if (P <= 0 || n <= 0) {
      alert("Please enter valid values");
      return;
    }

    // Monthly Interest Rate
    const r = annualRate / 100 / 12;

    let monthlySaving;

    if (r === 0) {
      monthlySaving = P / n;
    } else {
      monthlySaving =
        (P * r) / (Math.pow(1 + r, n) - 1);
    }

    const totalContributed = monthlySaving * n;
    const interestEarned = totalContributed - P;

    setResult({
      type: "goal",
      monthlySaving,
      totalContributed,
      interestEarned,
      finalAmount: P,
    });
  };

  return (
    <div className="w-full bg-white border border-blue-500 rounded-2xl p-5 sm:p-6 md:p-8">

  {/* Heading */}
  <div className="flex items-center gap-3 mb-3">
    <FaBullseye className="text-blue-700 text-xl sm:text-2xl flex-shrink-0" />

    <h2 className="text-lg sm:text-xl font-semibold">
      Goal Savings Calculator
    </h2>
  </div>

  <p className="text-gray-500 text-sm sm:text-base mb-6 leading-relaxed">
    Calculate how much you need to save monthly to reach your financial goal.
  </p>

  {/* Target Amount */}
  <div className="mb-5">
    <label className="block text-sm font-medium mb-2">
      Target Amount (₦)
    </label>

    <input
      type="number"
      placeholder="12222222"
      value={targetAmount}
      onChange={(e) => setTargetAmount(e.target.value)}
      className="w-full bg-gray-100 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Time Period */}
  <div className="mb-5">
    <label className="block text-sm font-medium mb-2">
      Time Period (Months)
    </label>

    <input
      type="number"
      placeholder="12"
      value={months}
      onChange={(e) => setMonths(e.target.value)}
      className="w-full bg-gray-100 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Interest Rate */}
  <div className="mb-8">
    <label className="block text-sm font-medium mb-2">
      Expected Interest Rate (%)
    </label>

    <input
      type="number"
      placeholder="10"
      value={interestRate}
      onChange={(e) => setInterestRate(e.target.value)}
      className="w-full bg-gray-100 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Button */}
  <button
    onClick={calculateSavings}
    className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg text-sm sm:text-base font-semibold transition duration-300"
  >
    Calculate Monthly Savings
  </button>

</div>
  );
};

export default GoalSavings;