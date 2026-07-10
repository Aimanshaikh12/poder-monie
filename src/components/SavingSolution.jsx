import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const savingsOptions = [
  {
    title: "Fixed Savings",
    description: "Lock away funds for guaranteed returns",
    duration: "30-365 days",
    returns: "10-15% p.a.",
    features: [
      "Fixed interest rates",
      "Term flexibility",
      "Higher returns",
    ],
  },
  {
    title: "Goal Savings",
    description: "Save towards specific financial objectives",
    duration: "Flexible",
    returns: "8-12% p.a.",
    features: [
      "Custom targets",
      "Auto-funding",
      "Progress tracking",
    ],
  },
  {
    title: "Emergency Fund",
    description: "Build your financial safety net",
    duration: "Ongoing",
    returns: "6-10% p.a.",
    features: [
      "Quick access",
      "Steady growth",
      "Peace of mind",
    ],
  },
];

const SavingsSolutions = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight text-center">
            Savings Solutions
          </h2>
          <p className="mt-3 text-gray-500 ">
            Build your wealth with flexible savings options that earn
            competitive interest
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {savingsOptions.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-blue-500 p-6 bg-white transition-all duration-300 hover:shadow-lg"
            >
              <h3 className="text-2xl font-semibold text-blue-800 mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600 text-16px mb-8">
                {item.description}
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="text-xs text-gray-700 mb-1">Duration</p>
                  <p className="font-semibold text-blue-700 text-sm">
                    {item.duration}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-700 mb-1">Returns</p>
                  <p className="font-semibold text-green-600 text-sm">
                    {item.returns}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-4">
                  Key Features:
                </h4>

                <ul className="space-y-3">
                  {item.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-gray-600 text-sm"
                    >
                      <FaCheckCircle
                        size={18}
                        className="text-green-600 "
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SavingsSolutions;