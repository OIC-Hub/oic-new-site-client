"use client";
import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import Image from "next/image";
import Logo from '@/public/logo/logo.png'

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [dropdown, setDropdown] = useState<string | null>(null);

  const toggleDropdown = (menu: string) => {
    setDropdown(dropdown === menu ? null : menu);
  };

  return (
    <nav className="bg-white shadow-md w-full fixed top-0 left-0 z-50">
      <div className="container mx-auto px-5 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          <Image src={Logo} alt="OIC HUB" className="w-10 h-10" />
        </Link>

        <ul className="hidden md:flex gap-6 text-[#3527b1] font-medium items-center">
          <li className="hover:text-orange-500">
            <Link href="/">Home</Link>
          </li>
          <li className="hover:text-orange-500">
            <Link href="/about">About</Link>
          </li>

          <li className="relative group">
            <button className="hover:text-orange-500">Courses</button>
            <ul className="absolute hidden group-hover:block bg-white shadow-lg w-64 mt-2 rounded-lg">
              {[
                "Frontend Development",
                "Backend Development",
                "Fullstack Web Development",
                "Data Science",
                "AI/ML",
                "Data Analysis",
                "UI/UX Design",
                "Graphics Design",
                "National Diploma in Software Engineering",
                "Cloud Computing",
                "Children Coding Camp",
              ].map((course) => (
                <li key={course} className="px-4 py-2 hover:bg-gray-200 hover:text-orange-500">
                  <Link
                    href={`/courses/${course.toLowerCase().replace(/ /g, "-")}`}
                  >
                    {course}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          <li className="relative group">
            <button className="hover:text-orange-500">Our Services</button>
            <ul className="absolute hidden group-hover:block bg-white shadow-lg w-48 mt-2 rounded-lg">
              {["Coding School", "IT Consulting", " Software Development"].map(
                (service) => (
                  <li key={service} className="px-4 py-2 hover:bg-gray-200 hover:text-orange-500">
                    <Link
                      href={`/services/${service
                        .toLowerCase()
                        .replace(/ /g, "-")}`}
                    >
                      {service}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </li>

          <li>
            <Link href="/hire-us" className="hover:text-orange-500">
              Hiring Us
            </Link>
          </li>
          <li>
            <Link href="/contact-us" className="hover:text-orange-500">
              Contact Us
            </Link>
          </li>
          <li>
            <Link href="/career" className="hover:text-orange-500">
              Career
            </Link>
          </li>
        </ul>

        <button
          className="md:hidden text-2xl text-[#3527b1]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white w-full shadow-lg">
          <ul className="flex flex-col text-center text-[#3527b1] font-medium">
            <li className="py-3 border-b hover:text-orange-500">
              <Link href="/">Home</Link>
            </li>
            <li className="py-3 border-b hover:text-orange-500">
              <Link href="/about">About</Link>
            </li>

            <li
              className="py-3 border-b"
              onClick={() => toggleDropdown("courses")}
            >
              Courses {dropdown === "courses" ? "▲" : "▼"}
              {dropdown === "courses" && (
                <ul className="bg-gray-100">
                  {[
                    "Frontend Development",
                    "Backend Development",
                    "Fullstack Web Development",
                    "Data Science",
                    "AI/ML",
                    "Data Analysis",
                    "UI/UX Design",
                    "Graphics Design",
                    "National Diploma in Software Engineering",
                    "Cloud Computing",
                    "Children Coding Camp",
                  ].map((course) => (
                    <li key={course} className="py-2">
                      <Link
                        href={`/courses/${course
                          .toLowerCase()
                          .replace(/ /g, "-")}`}
                      >
                        {course}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li
              className="py-3 border-b"
              onClick={() => toggleDropdown("services")}
            >
              Our Services {dropdown === "services" ? "▲" : "▼"}
              {dropdown === "services" && (
                <ul className="bg-gray-100">
                  {[
                    "Coding School",
                    "IT Consulting and Software Development",
                  ].map((service) => (
                    <li key={service} className="py-2">
                      <Link
                        href={`/services/${service
                          .toLowerCase()
                          .replace(/ /g, "-")}`}
                      >
                        {service}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li className="py-3 border-b hover:text-orange-500">
              <Link href="/hiring-us">Hiring Us</Link>
            </li>
            <li className="py-3 border-b hover:text-orange-500">
              <Link href="/contact-us">Contact Us</Link>
            </li>
            <li className="py-3 border-b hover:text-orange-500">
              <Link href="/career">Career</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
