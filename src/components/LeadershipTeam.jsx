import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const leaders = [
  {
    tier: "Bronze Tier",
    tierBg: "bg-orange-100",
    tierText: "text-orange-600",
    title: "Bronze",
    description: "Entry-level loans for small financial needs",
    maxAmount: "₦500,000",
    tenure: "30-90 days",
    interestRate: "12-14% p.a.",
    ltv: "70%",
    features: [
      "Quick approval",
      "Flexible terms",
      "No hidden fees",
    ],
    button: "Apply for Bronze",
  },
  {
    tier: "Silver Tier",
    tierBg: "bg-gray-100",
    tierText: "text-blue-700",
    title: "Silver",
    description: "Mid-tier loans for moderate financial requirements",
    maxAmount: "₦2,000,000",
    tenure: "90-180 days",
    interestRate: "14-16% p.a.",
    ltv: "80%",
    features: [
      "Higher limits",
      "Competitive rates",
      "Extended terms",
    ],
    button: "Apply for Silver",
    featured: true,
  },
  {
    tier: "Gold Tier",
    tierBg: "bg-yellow-100",
    tierText: "text-yellow-700",
    title: "Gold",
    description: "Premium loans for significant financial goals",
    maxAmount: "₦2,000,000",
    tenure: "90-180 days",
    interestRate: "14-16% p.a.",
    ltv: "80%",
    features: [
      "No credit checks required",
      "No credit checks required",
      "No credit checks required",
    ],
    button: "Apply for Gold",
  },
];

export default function LeadershipTeam() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
     <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight text-center">
            Meet Our Leadership Team
          </h2>

          <p className="mt-3 text-gray-700">
            Experienced leaders with deep expertise in fintech, banking,
            and technology
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {leaders.map((item, index) => (
            <div
              key={index}
              className={`rounded-2xl border border-blue-400 bg-white p-6 transition-all duration-300 hover:shadow-xl ${
                item.featured ? "shadow-lg scale-105" : "shadow-sm"
              }`}
            >
              {/* Tier Badge */}
              <div
                className={`w-full rounded-full py-3 text-center font-semibold text-sl ${item.tierBg} ${item.tierText}`}
              >
                {item.tier}
              </div>

              {/* Title */}
              <h3 className="mt-6 text-3xl font-bold text-center text-gray-900">
                {item.title}
              </h3>

              <p className="mt-3 text-center text-gray-800 text-base leading-6">
                {item.description}
              </p>

              {/* Stats */}
              <div className="mt-8 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-700">Max Amount</span>
                  <span className="font-semibold text-blue-700">
                    {item.maxAmount}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-700 ">Tenure</span>
                  <span className="font-semibold text-blue-700 ">
                    {item.tenure}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-700">Interest Rate</span>
                  <span className="font-semibold text-blue-700">
                    {item.interestRate}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-700">LTV Ratio</span>
                  <span className="font-semibold text-blue-700">
                    {item.ltv}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="mt-8">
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
                        className="text-green-500 "
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button */}
              <button className="mt-10 w-full rounded-lg bg-blue-700 py-3 text-white font-medium transition hover:bg-blue-800">
                {item.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}