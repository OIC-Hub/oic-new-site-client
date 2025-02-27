"use client";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/public/logo/logo.png";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-md w-full fixed top-0 left-0 z-50 text-black">
      <div className="container mx-auto px-5 py-4 flex flex-wrap justify-between items-center">
        <Link href="/" className="text-2xl font-bold mx-auto sm:mx-0">
          <Image src={Logo} alt="OIC HUB" className="w-10 h-10" />
        </Link>

        <ul className="flex flex-wrap gap-4 place-content-center font-medium items-center">
          <li className="hover:text-orange-500 transition-colors duration-300 ml-4 md:ml-0">
            <Link href="/">Home</Link>
          </li>
          <li className="hover:text-orange-500 transition-colors duration-300">
            <Link href="/about">About</Link>
          </li>
          <li className="hover:text-orange-500 transition-colors duration-300">
            <Link href="/contact-us">Contact Us</Link>
          </li>
          <li className="hover:text-orange-500 transition-colors duration-300">
            <Link href="/career">Career</Link>
          </li>

          <li className="relative group">
            <button className="hover:text-orange-500 transition-colors duration-300 px-4 py-2">
              <Link href="/courses"> Courses</Link>
            </button>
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
                  className="px-4 py-3 hover:bg-gray-200 hover:text-orange-500 transition-colors duration-300"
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

          <li className="relative group ml-4 md:ml-0">
            <button className="hover:text-orange-500 transition-colors duration-300 py-2">
              Our Services
            </button>
            <ul className="absolute left-0 top-full bg-white shadow-lg min-w-max w-48 mt-1 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-50 pt-2">
              {["Coding School", "Software Development & IT Consulting"].map(
                (service) => (
                  <li
                    key={service}
                    className="px-4 py-3 hover:bg-gray-200 hover:text-orange-500 transition-colors duration-300"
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

          <li className="hover:text-orange-500 transition-colors duration-300">
            <Link href="/hire-us">Hire Us</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;