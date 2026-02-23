import React from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="flex flex-col">
            <span className="text-2xl tracking-widest text-[#b48b5a] font-serif">
              THE
            </span>
            <span className="text-[20px] text-gray-500 uppercase">
              Luxury Hotel
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm tracking-widest uppercase text-gray-800">
            <NavItem label="Home" to="/" />
            <NavItem label="About" to="/about" />
            <NavItem label="Rooms & Suites" to="/roomsuite" />
            <NavItem label="News" to="/news" />
            <NavItem label="Contact" to="/contact" />
          </nav>

          {/* Cart */}
          <div className="flex items-center">
            <ShoppingCartIcon className="w-6 h-6 text-gray-800 cursor-pointer hover:text-[#b48b5a] transition" />
          </div>

        </div>
      </div>
    </header>
  );
};

const NavItem = ({ label, to, dropdown }) => (
  <div className="relative cursor-pointer group">
    <NavLink
      to={to}
      end={to === "/"}   // important for Home route
      className={({ isActive }) =>
        `flex items-center gap-1 transition text-[19px] ${
          isActive
            ? "text-[#b48b5a]"   // active color
            : "text-gray-800 hover:text-[#b48b5a]"
        }`
      }
    >
      {label}
      {dropdown && <IoMdArrowDropdown />}
    </NavLink>
  </div>
);

export default Header;