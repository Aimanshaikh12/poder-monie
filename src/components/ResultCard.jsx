import React from "react";
import {
  FaCalculator,
  FaBullseye,
  
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
const ResultCard = ({ activeTab, result }) => {
  const formatNumber = (value) => {
    return Number(value || 0).toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Empty State
  if (!result) {
    let icon = <FaCalculator className="text-[#0F56B3] text-3xl" />;
    let message =
      "Enter your goal details to see the calculation results";

    if (activeTab === "fixed") {
      icon = <FiArrowUpRight className="text-[#0F56B3] text-3xl" />;
      message =
        "Enter your savings details to see the calculation results";
    }

    if (activeTab === "loan") {
      icon = <FiArrowUpRight className="text-[#0F56B3] text-3xl" />;
      message =
        "Enter your loan details to see the calculation results";
    }

    return (
      <div className="border border-blue-500 rounded-xl bg-white p-4 h-full">

        {/* Heading */}

        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-lg font-semibold">Results</h2>
          <FaCalculator className="text-blue-700 text-xl" />
        </div>

      <div className="h-60 flex flex-col justify-center items-center ">
  {icon}

  <p className="text-gray-500 mt-5 text-center max-w-[250px ]">
    {message}
  </p>
</div>

      </div>
    );
  }

  // Labels according to calculator
  let title = "Monthly Savings Required";
  let firstLabel = "Total Contributed";
  let secondLabel = "Interest Earned";
  let lastLabel = "Final Amount";

  if (activeTab === "fixed") {
    title = "Maturity Value";
    firstLabel = "Total Deposited";
    secondLabel = "Interest Earned";
    lastLabel = "Final Balance";
  }

  if (activeTab === "loan") {
    title = "Monthly Payment";
    firstLabel = "Loan Amount";
    secondLabel = "Total Interest";
    lastLabel = "Total Repayment";
  }

  return (
    <div className="border border-blue-500 rounded-xl bg-white p-6 h-110 flex flex-col">

      {/* Heading */}

      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-sm font-semibold">Results</h2>
        <FaCalculator className="text-blue-700 text-[12px]" />
      </div>

      {/* Top Blue Card */}

      <div className="bg-[#0F56B3] rounded-xl p-5 text-white">

        <p className="text-xs font-medium mb-3">
          {title}
        </p>

        <h1 className="text-4xl font-bold">
          ₦{formatNumber(result.monthlySaving)}
        </h1>

      </div>

      {/* Two Cards */}

      <div className="grid grid-cols-2 gap-3 mt-3">

        <div className="bg-[#D8ECFF] rounded-lg p-4">

          <p className="text-xs text-gray-600 mb-2">
            {firstLabel}
          </p>

          <h3 className="text-xl font-semibold text-gray-700 break- words">
            ₦{formatNumber(result.totalContributed)}
          </h3>

        </div>

        <div className="bg-[#DDFBE7] rounded-lg p-4">

          <p className="text-xs text-gray-600 mb-2">
            {secondLabel}
          </p>

          <h3 className="text-xl font-semibold text-[#00A651] break- words ">
            ₦{formatNumber(result.interestEarned)}
          </h3>

        </div>

      </div>

      {/* Divider */}

      <div className="border-t border-gray-300 my-5"></div>

      {/* Bottom */}

      <div>

        <p className="text-sm text-gray-600">
          {lastLabel}
        </p>

        <h2 className="text-3xl font-bold text-[#0F56B3] mt-1">
          ₦{formatNumber(result.finalAmount)}
        </h2>

      </div>

    </div>
  );
};

export default ResultCard;