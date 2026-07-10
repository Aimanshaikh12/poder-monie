import React, { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const LoanCalculator = ({ setResult }) => {
  const [loanAmount, setLoanAmount] = useState("");
  const [loanTerm, setLoanTerm] = useState("");
  const [interestRate, setInterestRate] = useState("");

  const calculateLoan = () => {
    if (!loanAmount || !loanTerm || !interestRate) {
      alert("Please fill all fields");
      return;
    }

    const P = Number(loanAmount);
    const n = Number(loanTerm);
    const annualRate = Number(interestRate);

    const r = annualRate / 100 / 12;

    let monthlyPayment = 0;

    if (r === 0) {
      monthlyPayment = P / n;
    } else {
      monthlyPayment =
        (P * r * Math.pow(1 + r, n)) /
        (Math.pow(1 + r, n) - 1);
    }

    const totalRepayment = monthlyPayment * n;
    const totalInterest = totalRepayment - P;

    setResult({
      type: "loan",
      monthlySaving: monthlyPayment,
      finalAmount: totalRepayment,
      totalContributed: P,
      interestEarned: totalInterest,
    });
  };

  return (
    <div className="bg-white border border-blue-500 rounded-2xl p-5 sm:p-6 md:p-8 w-full">

  {/* Header */}
  <div className="flex items-center gap-3 mb-3">
    <FiArrowUpRight className="text-xl sm:text-2xl text-blue-700 flex-shrink-0" />

    <h2 className="text-lg sm:text-xl font-semibold">
      Loan Calculator
    </h2>
  </div>

  <p className="text-gray-500 text-sm sm:text-base mb-6 leading-relaxed">
    Calculate your monthly loan repayments and total interest.
  </p>

  {/* Loan Amount */}
  <div className="mb-5">
    <label className="block mb-2 text-sm font-medium">
      Loan Amount (₦)
    </label>

    <input
      type="number"
      value={loanAmount}
      onChange={(e) => setLoanAmount(e.target.value)}
      placeholder="1000000"
      className="w-full bg-gray-100 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Interest Rate */}
  <div className="mb-5">
    <label className="block mb-2 text-sm font-medium">
      Interest Rate (%) per Annum
    </label>

    <input
      type="number"
      value={interestRate}
      onChange={(e) => setInterestRate(e.target.value)}
      placeholder="12"
      className="w-full bg-gray-100 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Loan Tenure */}
  <div className="mb-8">
    <label className="block mb-2 text-sm font-medium">
      Loan Tenure (Months)
    </label>

    <input
      type="number"
      value={loanTerm}
      onChange={(e) => setLoanTerm(e.target.value)}
      placeholder="24"
      className="w-full bg-gray-100 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Button */}
  <button
    onClick={calculateLoan}
    className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg text-sm sm:text-base font-semibold transition duration-300"
  >
    Calculate Loan
  </button>

</div>
  )
};

export default LoanCalculator;