import React from "react";
import hero from "../assets/hero.png";
import image from "../assets/image.png";
import gradient from "../assets/gradient.png";
import { FaShieldAlt } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { FaBullseye } from "react-icons/fa";
import { FaUserFriends } from "react-icons/fa";

const About = () => {
  const cardStyle = {
    backgroundImage: `url(${gradient})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  const timeline = [
    {
      title: "Company Founded",
      desc: "PoderMonie was established with a vision to democratize investment access in Nigeria.",
      side: "left",
    },
    {
      title: "CBN License Obtained",
      desc: "Received approval from Central Bank of Nigeria to operate as a financial technology company.",
      side: "right",
    },
    {
      title: "Platform Launch",
      desc: "Successfully launched our mobile-first investment platform with fixed-income products.",
      side: "left",
    },
    {
      title: "10,000 Users",
      desc: "Reached our first major milestone of 10,000 active users and ₦1B in assets under management.",
      side: "right",
    },
    {
      title: "Series A Funding",
      desc: "Reached our first major milestone of 10,000 active users and ₦1B in assets under management.",
      side: "left",
    },
  ];

  const teamMembers = [
    {
      name: "Adebayo Ogundimu",
      role: "Chief Executive Officer",
      experience: "15+ years in Fintech",
      description: "Former VP at Paystack, passionate about financial inclusion in Africa.",
    },
    {
      name: "Ngozi Amaechi",
      role: "Chief Technology Officer",
      experience: "12+ years in Software Engineering",
      description: "Ex-Google engineer, expert in building scalable financial platforms.",
    },
    {
      name: "Tunde Bakare",
      role: "Chief Financial Officer",
      experience: "18+ years in Investment Banking",
      description: "Former MD at ARM Investment, specialist in fixed-income securities.",
    },
    {
      name: "Kemi Adeleke",
      role: "Chief Compliance Officer",
      experience: "10+ years in Regulatory Affairs",
      description: "Former CBN examiner, ensures full regulatory compliance.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <div
        className="w-full mx-auto flex-col flex items-center justify-center gap-6 bg-cover bg-center h-56 px-6 py-16"
        style={{ backgroundImage: `url(${hero})` }}
      >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight text-center">
          About <span className="text-blue-600">PoderMonie</span>
        </h2>
        <p className="text-gray-600 text-base text-center">
          We're on a mission to democratize financial services in Nigeria by providing secure, <br /> accessible, and profitable investment opportunities for everyone.
        </p>
      </div>

      {/* Mission & Vision Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-10">
              Our Mission & Vision
            </h2>

            <div className="mb-10">
              <h3 className="text-[#264DAF] text-2xl font-semibold mb-4">
                Mission
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                To empower Nigerians and institutional investors to manage
                their money with confidence by providing secure, accessible,
                and profitable fixed-income investments, savings solutions,
                and cash-backed loans through our innovative mobile-first
                platform.
              </p>
            </div>

            <div>
              <h3 className="text-[#264DAF] text-2xl font-semibold mb-4">
                Vision
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                To become the leading financial technology platform in Africa,
                democratizing access to investment opportunities and building
                a financially inclusive ecosystem where everyone can achieve
                their wealth-building goals.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div>
            <img
              src={image}
              alt="Investments"
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 px-6 bg-[#F9FAFB]">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-black">Our Core Values</h2>
          <p className="text-[#464444] mt-4 text-base max-w-2xl mx-auto">
            These principles guide everything we do and shape our company culture
          </p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1 */}
          <div
            style={cardStyle}
            className="text-white p-8 rounded-2xl shadow-xl h-full flex flex-col items-center"
          >
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
              <FaShieldAlt className="text-2xl" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Security First</h3>
            <p className="text-sm text-blue-100 leading-7 mb-6 text-center">
              We prioritize the security of your funds and data with bank-grade encryption and compliance with CBN regulations.
            </p>
          </div>

          {/* Card 2 */}
          <div
            style={cardStyle}
            className="text-white p-8 rounded-2xl shadow-xl h-full flex flex-col items-center"
          >
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
              <FaBullseye className="text-2xl" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Customer-Centric</h3>
            <p className="text-sm text-blue-100 leading-7 mb-6 text-center">
              Every feature we build is designed with our users in mind, making financial growth accessible to everyone.
            </p>
          </div>

          {/* Card 3 */}
          <div
            style={cardStyle}
            className="text-white p-8 rounded-2xl shadow-xl h-full flex flex-col items-center"
          >
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
              <FiArrowUpRight className="text-2xl" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Innovation</h3>
            <p className="text-sm text-blue-100 leading-7 mb-6 text-center">
              We leverage cutting-edge technology to provide seamless and efficient financial services.
            </p>
          </div>

          {/* Card 4 */}
          <div
            style={cardStyle}
            className="text-white p-8 rounded-2xl shadow-xl h-full flex flex-col items-center"
          >
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
              <FaHeart className="text-2xl" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Transparency</h3>
            <p className="text-sm text-blue-100 leading-7 mb-6 text-center">
              We believe in clear communication, fair pricing, and honest business practices.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-black">Our Journey So Far</h2>
          <p className="text-[#464444] mt-4 text-base max-w-2xl mx-auto">
            From idea to reality - here's how we're building the future of financial services in Nigeria
          </p>
        </div>
        <div className="relative w-full max-w-4xl mx-auto">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 h-full w-0.5 bg-[#264DAF] -translate-x-1/2"></div>

          {timeline.map((item, index) => (
            <div
              key={index}
              className={`relative flex mb-16 w-1/2 ${
                item.side === "left"
                  ? "left-0 justify-end pr-8 text-right"
                  : "left-1/2 justify-start pl-8 text-left"
              }`}
            >
              {/* Dot */}
              <div
                className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-4 border-[#264DAF] z-10 ${
                  item.side === "left" ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"
                }`}
              ></div>

              {/* Card */}
              <div className="w-full max-w-md border border-blue-200 rounded-lg bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-[#264DAF] mb-2 text-2xl">
                  {item.title}
                </h3>
                <p className="text-sm text-[#464444] leading-6">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-20 px-6 bg-[#F9FAFB] mb-12">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-black">Meet Our Leadership Team</h2>
          <p className="text-[#464444] mt-4 text-base max-w-2xl mx-auto">
            Experienced leaders with deep expertise in fintech, banking, and technology
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center max-w-6xl mx-auto px-4">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center flex flex-col justify-between w-full max-w-xs mx-auto"
            >
              <div>
                {/* Icon */}
                <div className="w-12 h-12 mx-auto rounded-full shadow flex items-center justify-center mb-4 bg-blue-50">
                  <FaUserFriends className="text-blue-600 text-xl" />
                </div>

                <h3 className="font-semibold text-2xl text-[#264DAF]">
                  {member.name}
                </h3>

                <p className="text-xs mt-1 font-medium text-[#264DAF]">
                  {member.role}
                </p>

                <p className="text-gray-500 text-xs mt-3">
                  {member.experience}
                </p>

                <p className="text-gray-600 text-sm leading-6 mt-4">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default About;