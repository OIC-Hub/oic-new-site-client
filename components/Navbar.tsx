"use client";
import Logo from "@/public/logo/logo.png";
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white text-[#231a81] bg-opacity-90 shadow-md z-50">
      <div className="container mx-auto px-5 py-4 flex justify-between items-center">
        <div className="flex flex-row ">
          <Image src={Logo} alt="OIC Logo" className="w-10 h-10" />
        </div>
        <ul className="hidden md:flex gap-8 text-white font-medium">
          {["Home", "About", "Courses", "Projects", "Contact"].map((item) => (
            <li key={item} className="hover:text-orange-700 transition-all">
              <a href={`#${item.toLowerCase()}`} className="text-[#231a81]">
                {item}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#get-started"
          className="hidden md:block px-5 py-2 bg-orange-500 hover:bg-white hover:text-orange-700 text-white rounded-lg transition-all"
        >
          Get Started
        </a>
      </div>

      {/* Always visible menu on small screens */}
      <div className="block md:hidden bg-white bg-opacity-90 shadow-lg">
        <ul className="grid grid-cols-3 gap-4 py-6 px-4 text-center text-orange-700 text-lg">
          {["Home", "About", "Courses"].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="hover:text-orange-500">
                {item}
              </a>
            </li>
          ))}
          {["Projects", "Contact", "Blog"].map((item) => (
            <li key={item} className="">
              <a href={`#${item.toLowerCase()}`} className="hover:text-orange-500">
                {item}
              </a>
            </li>
          ))}
          <a
            href="#get-started"
            className="col-span-3 px-5 py-2 bg-orange-700 hover:bg-orange-500 text-white rounded-lg mx-auto w-40 transition-all"
          >
            Get Started
          </a>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
