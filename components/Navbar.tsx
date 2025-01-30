"use client";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { motion } from "framer-motion";
import Logo from "@/public/logo/logo.png";
import Image from "next/image";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white text-[#4b1150] bg-opacity-90 shadow-md z-50">
      <div className="container mx-auto px-5 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex flex-row">
          <span className="text-xl font-bold text-[#4b1150] tracking-wide">
            OIC HUB
          </span>
          <Image src={Logo} alt="OIC Logo" className="w-10 h-10" />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          {["Home", "About", "Courses", "Projects", "Contact"].map((item) => (
            <li key={item} className="hover:text-orange-700 transition-all">
              <a href={`#${item.toLowerCase()}`} className="text-[#4b1150]">{item}</a>
            </li>
          ))}
        </ul>

        {/* CTA Button (Desktop) */}
        <a
          href="#get-started"
          className="hidden md:block px-5 py-2 bg-orange-500 hover:bg-white hover:text-orange-700 text-white rounded-lg transition-all"
        >
          Get Started
        </a>
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-16 left-0 w-full bg-black bg-opacity-90 shadow-lg"
        >
          <ul className="flex flex-col gap-6 py-6 text-center text-white text-lg">
            {["Home", "About", "Courses", "Projects", "Contact"].map((item) => (
              <li key={item} onClick={() => setMenuOpen(false)}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-red-500"
                >
                  {item}
                </a>
              </li>
            ))}
            <a
              href="#get-started"
              className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg mx-auto w-40 transition-all"
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </a>
          </ul>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
