import React, { useState } from "react";
import { FaPiggyBank } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const FixedSavings = ({ setResult }) => {
  const [depositAmount, setDepositAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [frequency, setFrequency] = useState("Monthly");

  const calculateFixedSavings = () => {
    if (
      !depositAmount ||
      !duration ||
      !interestRate
    ) {
      alert("Please fill all fields");
      return;
    }

    const deposit = Number(depositAmount);
    const months = Number(duration);
    const annualRate = Number(interestRate);

    let deposits = months;

    if (frequency === "Quarterly") {
      deposits = Math.floor(months / 3);
    } else if (frequency === "Yearly") {
      deposits = Math.floor(months / 12);
    }

    const totalContribution = deposit * deposits;

    const interest =
      totalContribution *
      (annualRate / 100) *
      (months / 12);

    const maturityValue =
      totalContribution + interest;

    setResult({
      type: "fixed",
      monthlySaving: maturityValue,
      finalAmount: maturityValue,
      totalContributed: totalContribution,
      interestEarned: interest,
    });
  };

  return (
   <div className="w-full bg-white border border-blue-500 rounded-2xl p-5 sm:p-6 md:p-8">

  {/* Heading */}
  <div className="flex items-center gap-3 mb-3">
    <FiArrowUpRight className="text-blue-700 text-xl sm:text-2xl " />

    <h2 className="text-lg sm:text-xl font-semibold">
      Fixed Savings Calculator
    </h2>
  </div>

  <p className="text-gray-500 text-sm sm:text-base mb-6 leading-relaxed">
    Calculate returns on your fixed-term savings deposit.
  </p>

  {/* Deposit Amount */}
  <div className="mb-5">
    <label className="block mb-2 text-sm font-medium">
      Deposit Amount (₦)
    </label>

    <input
      type="number"
      value={depositAmount}
      onChange={(e) => setDepositAmount(e.target.value)}
      placeholder="Enter Deposit Amount"
      className="w-full bg-gray-100 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Duration */}
  <div className="mb-5">
    <label className="block mb-2 text-sm font-medium">
      Duration (Months)
    </label>

    <input
      type="number"
      value={duration}
      onChange={(e) => setDuration(e.target.value)}
      placeholder="Enter Duration in Months"
      className="w-full bg-gray-100 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Interest Rate */}
  <div className="mb-8">
    <label className="block mb-2 text-sm font-medium">
      Interest Rate (%) Per Annum
    </label>

    <input
      type="number"
      value={interestRate}
      onChange={(e) => setInterestRate(e.target.value)}
      placeholder="Enter Interest Rate"
      className="w-full bg-gray-100 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Button */}
  <button
    onClick={calculateFixedSavings}
    className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg text-sm sm:text-base font-semibold transition duration-300"
  >
    Calculate Fixed Savings
  </button>

</div>
  );
};

export default FixedSavings;