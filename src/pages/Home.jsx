import React from "react";
import hero from "../assets/hero.png";
import gradient from "../assets/gradient.png";
import heroImg from "../assets/heroImg.png";
import { 
  FaArrowDown, 
  FaArrowRight, 
  FaStar, 
  FaArrowUp, 
  FaDollarSign, 
  FaCoins, 
  FaCheckCircle 
} from "react-icons/fa";
import DownloadModel from "../components/DownloadModel";
import { useState } from "react";

const Home = () => {
    const [openModel, setOpenModel] = useState(false);
  const cardStyle = {
    backgroundImage: `url(${gradient})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  return (
    <>
      {/* Hero Section */}
      <div
        className="w-full mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 bg-cover bg-center min-h-screen px-6 py-16"
        style={{
          backgroundImage: `url(${hero})`,
        }}
      >
        <div className="flex flex-col gap-6 max-w-2xl">
          <span className="bg-blue-700 text-white text-base font-medium px-4 py-1 rounded-full w-fit">
            Now Available Mobile First Investment Platform
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Grow Your <span className="text-blue-600">Money</span> with Confidence
          </h1>
          <p className="text-gray-600 text-base">
            Discover fixed-income investments, build goal-based savings, and access instant cash-backed loans. All in one secure, mobile-first platform designed for modern Nigerians.
          </p>
          <div className="flex flex-wrap gap-4 mt-2">
                        <button
             onClick={() => setOpenModel(true)}
             className="bg-blue-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-blue-700 transition"
           >
             <FaArrowDown />
             Download App
           </button>

            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-xl flex items-center gap-2 bg-white hover:bg-gray-50 transition">
              Learn More <FaArrowRight />
            </button>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <div className="flex text-orange-400 text-base">
              <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
            </div>
            <span className="text-gray-600 text-sm">
              4.8/5 from 10,000+ users
            </span>
          </div>
        </div>
        <div className="flex justify-center w-full lg:w-auto">
          <img 
            src={heroImg} 
            alt="PoderMonie Platform View" 
            className="w-full max-w-lg h-auto object-cover rounded-2xl " 
          />
        </div>
      </div>

      {/* Metrics Section */}
      <div className="w-full bg-[#264DAF] text-white grid grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center px-6 py-10">
        <div className="flex flex-col items-center text-center">
          <h2 className="font-bold text-3xl sm:text-4xl">₦5B+</h2>
          <p className="text-base mt-1 text-blue-100">Assets Under Management</p>
        </div>

        <div className="flex flex-col items-center text-center">
          <h2 className="font-bold text-3xl sm:text-4xl">50,000+</h2>
          <p className="text-base mt-1 text-blue-100">Active Users</p>
        </div>

        <div className="flex flex-col items-center text-center">
          <h2 className="font-bold text-3xl sm:text-4xl">15%</h2>
          <p className="text-base mt-1 text-blue-100">Average Annual Returns</p>
        </div>

        <div className="flex flex-col items-center text-center">
          <h2 className="font-bold text-3xl sm:text-4xl">99.9%</h2>
          <p className="text-base mt-1 text-blue-100">Platform Uptime</p>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20 px-6 sm:px-8">
        <div className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-bold text-black">
            Everything You Need to Grow Your Wealth
          </h2>
          <p className="text-gray-500 mt-4 text-base max-w-2xl mx-auto">
            Our comprehensive platform offers three powerful ways to make your money work harder for you.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div
            style={cardStyle}
            className="text-white p-8 rounded-2xl shadow-xl min-h-96 flex flex-col"
          >
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
              <FaArrowUp className="text-2xl" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">
              Fixed-Income Investments
            </h3>
            <p className="text-base text-blue-100 leading-relaxed mb-6">
              Invest in Treasury Bills, Bonds, and Commercial Papers with competitive returns and low risk.
            </p>
            <ul className="space-y-4 mt-auto">
              <li className="flex items-center gap-3"><FaCheckCircle /> 12-18% annual returns</li>
              <li className="flex items-center gap-3"><FaCheckCircle /> Government-backed security</li>
              <li className="flex items-center gap-3"><FaCheckCircle /> Flexible maturity periods</li>
            </ul>
          </div>

          {/* Card 2 */}
          <div
            style={cardStyle}
            className="text-white p-8 rounded-2xl shadow-xl min-h-96 flex flex-col"
          >
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
              <FaDollarSign className="text-2xl" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">
              Goal-Based Savings
            </h3>
            <p className="text-base text-blue-100 leading-relaxed mb-6">
              Set and achieve your financial goals with automated savings plans and interest rewards.
            </p>
            <ul className="space-y-4 mt-auto">
              <li className="flex items-center gap-3"><FaCheckCircle /> Automated contributions</li>
              <li className="flex items-center gap-3"><FaCheckCircle /> Interest on savings</li>
              <li className="flex items-center gap-3"><FaCheckCircle /> Goal tracking dashboard</li>
            </ul>
          </div>

          {/* Card 3 */}
          <div
            style={cardStyle}
            className="text-white p-8 rounded-2xl shadow-xl min-h-96 flex flex-col"
          >
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
              <FaCoins className="text-2xl" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">
              Cash-Backed Loans
            </h3>
            <p className="text-base text-blue-100 leading-relaxed mb-6">
              Access instant loans using your savings and investments as collateral with competitive rates.
            </p>
            <ul className="space-y-4 mt-auto">
              <li className="flex items-center gap-3"><FaCheckCircle /> Instant approval</li>
              <li className="flex items-center gap-3"><FaCheckCircle /> Low interest rates</li>
              <li className="flex items-center gap-3"><FaCheckCircle /> No credit checks required</li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 sm:px-8 bg-[#F9FAFB]">
        <div className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-bold text-black">
            Getting Started is Simple
          </h2>
          <p className="text-[#464444] mt-4 text-base max-w-2xl mx-auto">
            Join thousands of satisfied users who are growing their wealth with PoderMonie
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center gap-3 max-w-sm mx-auto">
            <div className="bg-[#264DAF] w-16 h-16 rounded-full flex items-center justify-center shadow-md">
              <h1 className="text-2xl text-white font-bold">1</h1>
            </div>
            <h3 className="text-xl text-black font-semibold mt-2">Create Your Account</h3>
            <p className="text-[#464444] text-base leading-relaxed">
              Sign up with your BVN and NIN for quick KYC verification. Get approved in minutes, not days.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center gap-3 max-w-sm mx-auto">
            <div className="bg-[#264DAF] w-16 h-16 rounded-full flex items-center justify-center shadow-md">
              <h1 className="text-2xl text-white font-bold">2</h1>
            </div>
            <h3 className="text-xl text-black font-semibold mt-2">Fund Your Wallet</h3>
            <p className="text-[#464444] text-base leading-relaxed">
              Link your preferred bank account or debit card safely to initiate quick and seamless transfers.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center gap-3 max-w-sm mx-auto">
            <div className="bg-[#264DAF] w-16 h-16 rounded-full flex items-center justify-center shadow-md">
              <h1 className="text-2xl text-white font-bold">3</h1>
            </div>
            <h3 className="text-xl text-black font-semibold mt-2">Start Earning</h3>
            <p className="text-[#464444] text-base leading-relaxed">
              Pick from fixed investments or high-yielding target savings plans and watch your daily wealth grow.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 sm:px-8">
        <div className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-bold text-black">What Our Users Say</h2>
          <p className="text-[#464444] mt-4 text-base max-w-2xl mx-auto">
            Join thousands of satisfied users who are growing their wealth with PoderMonie
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {/* Review 1 */}
          <div className="flex flex-col justify-between gap-4 p-6 w-full max-w-xs border border-gray-300 rounded-xl shadow-md bg-white">
            <div className="flex text-amber-500 gap-1">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <div>
              <p className="text-[#464444] text-base italic leading-relaxed">
                "PoderMonie helped me grow my savings by 15%. The goal-based savings feature is amazing!"
              </p>
              <p className="text-black text-base font-medium mt-4">Micheal Wilson</p>
              <p className="text-gray-500 font-light text-sm mt-0.5">Small Business Owner</p>
            </div>
          </div>

          {/* Review 2 */}
          <div className="flex flex-col justify-between gap-4 p-6 w-full max-w-xs border border-gray-300 rounded-xl shadow-md bg-white">
            <div className="flex text-amber-500 gap-1">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <div>
              <p className="text-[#464444] text-base italic leading-relaxed">
                "I love how easy it is to invest in T-Bills through the app. Much better than traditional banks."
              </p>
              <p className="text-black text-base font-medium mt-4">Ngozi Okafor</p>
              <p className="text-gray-500 font-light text-sm mt-0.5">Software Engineer</p>
            </div>
          </div>

          {/* Review 3 */}
          <div className="flex flex-col justify-between gap-4 p-6 w-full max-w-xs border border-gray-300 rounded-xl shadow-md bg-white">
            <div className="flex text-amber-500 gap-1">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <div>
              <p className="text-[#464444] text-base italic leading-relaxed">
                "The cash-backed loans feature saved my business during a cash flow crunch. Highly recommended!"
              </p>
              <p className="text-black text-base font-medium mt-4">Tunde Adeyemi</p>
              <p className="text-gray-500 font-light text-sm mt-0.5">Entrepreneur</p>
            </div>
          </div>
        </div>
      </section>
       <DownloadModel
        isOpen={openModel}
        onClose={() => setOpenModel(false)}
      />
    </>
  );
};

export default Home;