import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/images/Blue-Modern-Cyber-Security-Logo.png";
import { NavOpenBtn, NavCloseBtn } from "../components/helpers/navToggleBtn";
import { useIsMobile } from "../components/helpers/ScrollToTop";
import { IoMdArrowDropright } from "react-icons/io";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

import InvestmentFraud from "../components/InvestmentFraud";
import Diligence from '../components/Diligence'
import OnlineHarassment from "../components/Website";
import Service from "../components/Service";
import Logo from "../components/Logo";

const Menu = () => {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(!isMobile);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Dropdown state

  const dropdownRef = useRef(null);
  const toggleButtonRef = useRef(null);
  const dropdownMenuRef = useRef(null); // Ref for dropdown menu

  useEffect(() => {
    setIsOpen(!isMobile);
  }, [isMobile]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Toggle dropdown on Services click
  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  useEffect(() => {
    // Close dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (
        dropdownMenuRef.current &&
        !dropdownMenuRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false); // Close dropdown
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Show dropdown on mouse enter
  const handleMouseEnter = () => {
    setIsDropdownOpen(true);
  };

  return (
    <div className="w-full 2xl:container flex justify-center items-center h-24 fixed z-[999999] bg-black">
      <nav
        className="relative w-[90%] lg:w-[86%] 2xl:w-[80%] flex justify-between items-center h-full px-4 lg:px-2"
        ref={toggleButtonRef}
      >
        {/* Logo */}
        <div className="flex items-center w-[220px] h-full">
          <Link to="/">
            <Logo/>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden relative">
          <button
            className="text-primary-200 focus:outline-none"
            onClick={toggleMenu}
          >
            {isOpen ? <NavCloseBtn /> : <NavOpenBtn />}
          </button>
        </div>

        {/* Navigation Links */}
        <div
          ref={dropdownRef}
          className={`${
            isMobile && isOpen
              ? "block absolute bg-primary-200 shadow-lg rounded-xl top-[5.1rem] w-[75%] left-0 py-8 px-8 text-white"
              : "hidden"
          } text-white lg:flex flex-col lg:flex-row justify-between items-center w-full lg:w-[80%]`}
        >
          <ul className="lg:w-[70%] lg:flex lg:justify-center lg:items-center lg:space-x-6 space-y-4 lg:space-y-0">
            {/* Services with Dropdown */}
            <li className="lg:relative" onClick={toggleDropdown}>
              <NavLink
                to="/services"
                className="flex text-white lg:justify-center items-center text-[1rem] hover:text-primary-50 font-grotesk transition ease-out uppercase"
                onMouseEnter={isMobile ? null : handleMouseEnter}
              >
                Services
                <MdOutlineKeyboardArrowDown className="ms-2 text-2xl" />
              </NavLink>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div
                  ref={dropdownMenuRef}
                  className="absolute letf-8 lg:left-0 mt-2 w-48 bg-black rounded-md shadow-lg"
                >
                  <ul className="py-2 text-left text-white shadow-custom">
                    <li>
                      <NavLink
                        to="/blockChain"
                        className="block px-4 py-2 text-sm hover:bg-slate-950 hover:text-primary-50"
                      >
                        BLOCKCHAIN FORENSICS
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/diligence"
                        className="block px-4 py-2 text-sm hover:bg-slate-950 hover:text-primary-50"
                      >
                        DUE DELIGENCE
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="investment"
                        className="block px-4 py-2 text-sm hover:bg-slate-950 hover:text-primary-50"
                      >
                        INVESTMENT FRAUD INVESTIGATION
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/onlineharassment"
                        className="block px-4 py-2 text-sm hover:bg-slate-950 hover:text-primary-50"
                      >
                        ONLINE HARASSMENT & BLACKMAIL
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/website"
                        className="block px-4 py-2 text-sm hover:bg-slate-950 hover:text-primary-50"
                      >
                        WEBSITE FORENSICS
                      </NavLink>
                    </li>
                  </ul>
                </div>
              )}
            </li>

            {/* Other Nav Links */}
            <li>
              <NavLink
                onClick={toggleMenu}
                to="/about"
                className="text-[1rem] hover:text-primary-50 font-grotesk transition ease-out uppercase"
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                onClick={toggleMenu}
                to="/staff-login"
                className="text-[1rem] hover:text-primary-50 font-grotesk transition ease-out uppercase"
              >
                Staff Login
              </NavLink>
            </li>
            <li>
              <NavLink
                onClick={toggleMenu}
                to="/blog"
                className="text-[1rem] hover:text-primary-50 font-grotesk transition ease-out uppercase"
              >
                Blog
              </NavLink>
            </li>
            <li>
              <NavLink
                onClick={toggleMenu}
                to="/contact"
                className="text-[1rem] hover:text-primary-50 font-grotesk transition ease-out uppercase"
              >
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Contact Button */}
          
          {isMobile && isOpen ? (
              <div className="w-full mt-4 flex flex-col">
                <Link
                  to="/contact"
                  className="w-[180px] flex justify-center items-center bg-green-300 text-center font-semibold font-grotesk hover:bg-blue-300 text-primary-400 p-2 lg:p-5 uppercase text-[1rem]"
                >
                  Open Case
                  <IoMdArrowDropright className="ms-3 text-2xl text-primary-400" />
                </Link>
              </div>
            ) : (
              <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4 mt-4 lg:mt-0">
            <Link
              to="/contact"
              className="w-[120px] lg:w-44 p-2 lg:p-3 text-[1rem] flex justify-center items-center bg-green-300 text-center font-semibold font-grotesk hover:bg-blue-300 text-primary-400 uppercase"
            >
              Open Case
              <IoMdArrowDropright className="ms-3 text-2xl text-primary-400" />
            </Link>
          </div>
            )}
        </div>
      </nav>
    </div>
  );
};

export default Menu;
