"use client";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/public/logo/logo.png";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-md w-full fixed top-0 left-0 z-50 text-black">
      <div className="container mx-auto px-5 py-4 flex flex-wrap justify-between items-center">
        {/* Logo - Centered on Small Screens */}
        <Link href="/" className="text-2xl font-bold mx-auto sm:mx-0">
          <Image src={Logo} alt="OIC HUB" className="w-10 h-10" />
        </Link>

        {/* Navigation Menu */}
        <ul className="flex flex-wrap gap-8 font-medium items-center">
          <li className="hover:text-orange-500 ml-4 md:ml-0">
            <Link href="/">Home</Link>
          </li>
          <li className="hover:text-orange-500">
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/career" className="hover:text-orange-500">
              Career
            </Link>
          </li>

          {/* Courses Dropdown */}
          <li className="relative group">
            <button className="hover:text-orange-500 px-4 py-2">Courses</button>
            <ul className="absolute left-0 top-full bg-white shadow-lg min-w-max w-64 mt-1 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-50 pt-2">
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
                <li
                  key={course}
                  className="px-4 py-3 hover:bg-gray-200 hover:text-orange-500"
                >
                  <Link
                    href={`/courses/${course.toLowerCase().replace(/ /g, "-")}`}
                  >
                    {course}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          {/* Our Services Dropdown */}
          <li className="relative group ml-4 md:ml-0">
            <button className="hover:text-orange-500 py-2">Our Services</button>
            <ul className="absolute left-0 top-full bg-white shadow-lg min-w-max w-48 mt-1 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-50 pt-2">
              {["Coding School", "IT Consulting", "Software Development"].map(
                (service) => (
                  <li
                    key={service}
                    className="px-4 py-3 hover:bg-gray-200 hover:text-orange-500"
                  >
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
              Hire Us
            </Link>
          </li>
          <li>
            <Link href="/contact-us" className="hover:text-orange-500">
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
