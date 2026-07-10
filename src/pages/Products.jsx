import React from "react";
import hero from "../assets/hero.png";
import { FaArrowDown, FaArrowRight } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import SavingsSolutions from "../components/SavingSolution";
import LeadershipTeam from "../components/LeadershipTeam";
import DownloadModel from "../components/DownloadModel";
import { useState } from "react";
import { FaBullseye } from "react-icons/fa";
import {
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { CircleDollarSign } from "lucide-react";


const Products = () => {
  const [openModel, setOpenModel] = useState(false);
const cards = [
  {
    title: "Fixed-Income Investments",
    icon: FiArrowUpRight,
    color: "blue",
    description:
      "Secure, government-backed investment opportunities with competitive returns.",
    minAmount: "₦10,000",
    returns: "12-18% p.a.",
    risk: "Low to Medium",
    features: [
      "No credit checks required",
      "No credit checks required",
      "No credit checks required",
      "No credit checks required",
    ],
    benefits: [
      "12-18% annual returns",
      "Government-backed security",
      "Flexible investment amounts",
    ],
  },
  {
    title: "Goal-Based Savings",
    icon:  FaBullseye, 
    color: "green",
    description:
      "Build towards your dreams with automated savings plans and competitive interest.",
    minAmount: "₦1,000",
    returns: "8-12% p.a.",
    risk: "Low",
    features: [
      "Custom savings goals",
      "Automated contributions",
      "Progress tracking",
      "Flexible funding options",
    ],
    benefits: [
      "Interest on all savings",
      "Automated goal tracking",
      "Flexible contribution schedules",
    ],
  },
  {
    title: "Cash-Backed Loans",
    icon: CircleDollarSign,
    color: "blue",
    description:
      "Access instant liquidity using your savings and investments as collateral.",
    minAmount: "₦5,000",
    returns: "12-18% interest",
    risk: "Secured",
    features: [
      "Instant approval process",
      "Competitive interest rates",
      "Flexible repayment terms",
      "No credit checks required",
    ],
    benefits: [
      "Up to 90% of collateral value",
      "Same-day disbursement",
      "Competitive rates from 12%",
    ],
  },
];
const investments = [
  {
    title: "Treasury Bills",
    description:
      "Short-term government securities with guaranteed returns",
    duration: "91-365 days",
    minAmount: "₦10,000",
    expectedReturns: "12-15% p.a.",
    features: ["Zero-Risk", "Backed by FGN", "High Liquidity"],
  },
  {
    title: "Federal Government Bonds",
    description:
      "Long-term government securities for steady income",
    duration: "3-30 years",
    minAmount: "₦50,000",
    expectedReturns: "13-16% p.a.",
    features: ["Tradeable", "Fixed coupon payments", "Tax advantages"],
  },
  {
    title: "Commercial Papers",
    description:
      "Short-term corporate debt instruments",
    duration: "30-270 days",
    minAmount: "₦25,000",
    expectedReturns: "14-18% p.a.",
    features: ["Diversification", "Higher yields", "Corporate backed"],
  },
];


  return (

    <>
  <div
  className="w-full flex flex-col items-center justify-center text-center gap-5 bg-cover bg-center  px-4 sm:px-6 py-12"
  style={{ backgroundImage: `url(${hero})` }}
>
  {/* Heading */}
  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
    Our <span className="text-blue-600">Products</span>
  </h1>

  {/* Description */}
  <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-3xl leading-relaxed">
    Comprehensive financial solutions designed to help you invest, save, and
    access credit with confidence and competitive returns.
  </p>

  {/* Buttons */}
  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4 w-full sm:w-auto">

    <button
      onClick={() => setOpenModel(true)}
      className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition"
    >
      <FaArrowDown />
      Download App
    </button>

    <NavLink
      to="/calculator"
      className="w-full sm:w-auto border border-blue-600 text-blue-600 px-6 py-3 rounded-xl bg-white hover:bg-gray-50 transition flex items-center justify-center"
    >
      Try Calculators
    </NavLink>

  </div>
</div>
<section className="bg-white py-16">
  <div className="max-w-7xl mx-auto px-6">
    {/* Heading */}
    <div className="text-center mb-12">
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
        Three Ways to Grow Your Wealth
      </h2>
      <p className="mt-3 text-gray-500">
        Choose the right financial product for your goals and risk appetite
      </p>
    </div>

    {/* Cards */}
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon;
        // Determine if it is the middle card in a 3-column layout
        const isGreenCard = index === 1; 

        return (
          <div
            key={index}
            className={`rounded-xl border shadow-md hover:shadow-xl transition duration-300 p-6 flex flex-col justify-between ${
              isGreenCard
                ? "border-green-400 bg-green-50" // Center card: Light Green
                : "border-blue-300 bg-blue-50"   // Left/Right cards: Light Blue
            }`}
          >
            <div>
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto ${
                  isGreenCard
                    ? "text-green-600"
                    : "text-blue-600"
}`}
              >
                <Icon className="w-7 h-7" />
              </div>

              {/* Title */}
              <h3
                className={`text-xl font-bold text-center mt-5 ${
                  isGreenCard ? "text-green-800" : "text-blue-800"
                }`}
              >
                {card.title}
              </h3>

              <p className="text-gray-600 text-sm text-center mt-3">
                {card.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 text-center mt-8 text-sm">
                <div>
                  <p className="text-gray-500 font-medium">Min Amount</p>
                 <p className={`font-semibold ${isGreenCard ? "text-green-700" : "text-blue-700"}`}>
                    {card.minAmount}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 font-medium">Returns</p>
                  <p className="font-semibold text-green-700">
                    {card.returns}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 font-medium">Risk</p>
            <p className={`font-semibold ${isGreenCard ? "text-green-700" : "text-blue-700"}`}>{card.risk}</p>
                </div>
              </div>

              {/* Features */}
              <div className="mt-8">
                <h4 className="font-semibold mb-3 text-gray-900">Key Features:</h4>
                <ul className="space-y-2">
                  {card.features.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <CheckCircleIcon className={`w-5 h-5 shrink-0 ${isGreenCard ? "text-green-600" : "text-blue-600"}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="mt-8">
                <h4 className="font-semibold mb-3 text-gray-900">Benefits</h4>
                <ul className="space-y-2">
                  {card.benefits.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <CheckCircleIcon className={`w-5 h-5 shrink-0 ${isGreenCard ? "text-green-600" : "text-blue-600"}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Button */}
            <button 
              className={`w-full mt-8 text-white py-2.5 rounded-md font-medium transition flex items-center justify-center gap-2 bg-blue-700`}
            >
             <span>Learn More</span>
  <FaArrowRight className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  </div>
</section>
<section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto mb-12 ">
     <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight text-center">
          Fixed-Income Investment Options
        </h2>

        <p className=" text-gray-500 mt-3 mb-12 text-center">
          Secure, government and corporate-backed securities for steady returns
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {investments.map((item, index) => (
            <div
              key={item.title}
              className={`rounded-2xl p-6  flex flex-col justify-between h-full border-blue-800 border-2 bg-white`}
            >
              <div>
                {/* Title */}
                <h3
                  className={`text-xl font-semibold mb-3 text-blue-800`}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4">
                  {item.description}
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-5 text-sm mb-6">
                  <div>
                    <p className="text-gray-800">Duration</p>
                    <p className="font-semibold text-blue-800">
                      {item.duration}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-800">Min Amount</p>
                    <p className="font-semibold text-green-600">
                      {item.minAmount}
                    </p>
                  </div>

                  <div className="col-span-2">
                    <p className="text-gray-800">Expected Returns</p>
                    <p
                      className={`font-semibold text-green-600`}
                    >
                      {item.expectedReturns}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <p className="text-gray-800 text-sm mb-2 font-medium">Features</p>
                  <div className="flex flex-wrap gap-2">
                    {item.features.map((feature) => (
                      <span
                        key={feature}
                        className={`border rounded-full px-3 py-1 text-xs text-black `}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            
            </div>
          ))}
        </div>
      </div>
    </section>
    <SavingsSolutions/>
    <LeadershipTeam/>
    <DownloadModel
  isOpen={openModel}
  onClose={() => setOpenModel(false)}
/>
    </>
  );
};
export default Products;