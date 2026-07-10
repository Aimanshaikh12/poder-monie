import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import logo from "../assets/logo.png";

const navLinkClass = ({ isActive }) =>
  isActive
    ? "text-blue-600 border-b-2 border-blue-600 pb-1 text-[20px]"
    : "text-gray-600 hover:text-blue-600 text-[20px]";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm relative ">
      <div className="max-w-full mx-auto flex items-center justify-between h-16 px-6">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="logo" className="w-10 h-10" />
          <h1 className="text-[28px] sm:text-[40px] font-semibold text-blue-600">
            PoderMonie
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 font-medium text-[16px]">
          <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
          <li><NavLink to="/about" className={navLinkClass}>About</NavLink></li>
          <li><NavLink to="/products" className={navLinkClass}>Products</NavLink></li>
          <li><NavLink to="/calculator" className={navLinkClass}>Calculator</NavLink></li>
          <li><NavLink to="/blog" className={navLinkClass}>Blog</NavLink></li>
          <li><NavLink to="/contact" className={navLinkClass}>Contact</NavLink></li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <NavLink
            to="/login"
            className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Sign In
          </NavLink>

          <NavLink
            to="/register"
            className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Register
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <div
          className="lg:hidden cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <AiOutlineClose size={28} />
          ) : (
            <AiOutlineMenu size={28} />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
     <div
  className={`lg:hidden absolute left-0 w-full bg-white shadow-md transition-all duration-300 z-50 top-16 ${
    menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
  }`}
>
  <ul className="flex flex-col items-center gap-6 py-6 font-medium">
    <li><NavLink to="/" className={navLinkClass} onClick={() => setMenuOpen(false)}>Home</NavLink></li>
    <li><NavLink to="/about" className={navLinkClass} onClick={() => setMenuOpen(false)}>About</NavLink></li>
    <li><NavLink to="/products" className={navLinkClass} onClick={() => setMenuOpen(false)}>Products</NavLink></li>
    <li><NavLink to="/calculator" className={navLinkClass} onClick={() => setMenuOpen(false)}>Calculator</NavLink></li>
    <li><NavLink to="/blog" className={navLinkClass} onClick={() => setMenuOpen(false)}>Blog</NavLink></li>
    <li><NavLink to="/contact" className={navLinkClass} onClick={() => setMenuOpen(false)}>Contact</NavLink></li>

    {/* Wrapped inside an li tag to keep the HTML valid inside a ul */}
    <li className="flex flex-col gap-3 w-[80%]">
      <NavLink
        to="/login"
        onClick={() => setMenuOpen(false)}
        className="text-center px-5 py-2 rounded-full bg-blue-600 text-white"
      >
        Sign In
      </NavLink>

      <NavLink
        to="/register"
        onClick={() => setMenuOpen(false)}
        className="text-center px-5 py-2 rounded-full bg-blue-600 text-white"
      >
        Register
      </NavLink>
    </li>
  </ul>
</div>
    </nav>
  );
};

export default Navbar;