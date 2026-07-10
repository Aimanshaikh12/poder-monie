import React from "react";
import footer from "../assets/footer.png"
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowRight,
  FaArrowDown
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { useLocation } from "react-router-dom";


const Footer = () => {
  const location = useLocation();

  let heading = "Ready to Start Your Wealth Journey?";
  let description =
    "Join over 50,000 Nigerians who are already building wealth with PoderMonie. Download the app today and get started in minutes.";

  if (location.pathname === "/about") {
    heading = "Join Our Mission";
    description =
      "Help us transform the future of financial services by making wealth-building accessible to everyone.";
  }

  if (location.pathname === "/products") {
    heading = "Join Our Mission";
    description =
      "Help us transform the future of financial services by making wealth-building accessible to everyone.";
  }

  if (location.pathname === "/blog") {
    heading = "Stay Updated with Financial Tips";
    description =
      "Subscribe to our newsletter and receive weekly insights, investment tips, and market updates directly in your inbox.";
  }

  if (location.pathname === "/contact") {
    heading = "Need Immediate Assistance?";
    description =
      "Our customer support team is standing by to help you with any questions or issues you might have.";
  }

  return (
  <footer className="relative w-full overflow-hidden rounded-t-[30px] text-white">
  {/* Background Image */}
  <img
    src={footer}
    alt=""
    className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
  />

  {/* CTA Section */}
  <div className="text-center py-12 md:py-16 px-4 sm:px-6">
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-4">
      {heading}
    </h2>

    <p className="text-sm sm:text-base text-gray-200 max-w-3xl mx-auto mb-8">
      {description}
    </p>

    <div className="flex flex-col sm:flex-row justify-center gap-4">
      <button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-full flex items-center justify-center gap-2">
        Download for iOS
        <FaArrowDown />
      </button>

      <button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-full flex items-center justify-center gap-2">
        Download for Android
        <FaArrowDown />
      </button>
    </div>
  </div>

  {/* Footer Content */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10">

    {/* Brand */}
    <div className="lg:pr-8">
      <h3 className="text-3xl sm:text-4xl font-bold mb-4">
        PoderMonie
      </h3>

      <p className="text-gray-300 text-sm leading-7 mb-6">
        Dedicated to providing trusted healthcare solutions, guiding patients with reliable medical information, and supporting healthier communities every day.
      </p>

      <div className="flex gap-5 text-lg justify-start">
        <FaFacebookF className="cursor-pointer hover:text-blue-400" />
        <FaTwitter className="cursor-pointer hover:text-blue-400" />
        <FaInstagram className="cursor-pointer hover:text-blue-400" />
        <FaLinkedinIn className="cursor-pointer hover:text-blue-400" />
      </div>
    </div>

    {/* Quick Links */}
    <div>
      <h4 className="font-semibold text-lg mb-5">
        Quick Links
      </h4>

      <ul className="space-y-3 text-gray-300">
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/products">Products</NavLink></li>
        <li><NavLink to="/calculator">Calculators</NavLink></li>
        <li><NavLink to="/blog">Blog</NavLink></li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h4 className="font-semibold text-lg mb-5">
        Contact Us
      </h4>

      <div className="space-y-4 text-gray-300 text-sm">
        <p className="flex items-center gap-3">
          <FaEnvelope />
          hello@podermonie.com
        </p>

        <p className="flex items-center gap-3">
          <FaPhoneAlt />
          +234 901 234 5678
        </p>

        <p className="flex items-center gap-3">
          <FaMapMarkerAlt />
          Lagos, Nigeria
        </p>
      </div>
    </div>

    {/* Subscribe */}
    <div>
      <h4 className="font-semibold text-lg uppercase mb-5">
        Subscribe Us!
      </h4>

      <input
        type="email"
        placeholder="Enter your email Address"
        className="w-full bg-transparent border border-orange-400 rounded-full px-5 py-3 text-sm outline-none placeholder:text-gray-300"
      />

      <button className="mt-4 w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-full flex items-center justify-center gap-2">
        Subscribe Now
        <FaArrowRight />
      </button>
    </div>

  </div>

  {/* Bottom Bar */}
  <div className="border-t border-white/10 px-4 sm:px-6 py-5">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-5">

      <p className="text-xs sm:text-sm text-gray-400 text-center lg:text-left">
        We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <button className="bg-white text-blue-500 px-5 py-2 rounded-xl text-sm flex items-center justify-center gap-2">
          Learn More
          <FaArrowRight size={12} />
        </button>

        <button className="bg-blue-500 px-8 py-2 rounded-xl text-sm">
          Accept
        </button>
      </div>

    </div>
  </div>
</footer>
  );
};

export default Footer;