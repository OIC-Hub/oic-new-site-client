"use client";
import { courses } from "./Data/ServicesHomePage";
import Image from "next/image";
import { motion } from "framer-motion";

export default function OurServices() {
  return (
    <section className="relative z-0 mt-6 text-gray-900 pt-10 bg-gradient-to-b from-gray-100 to-white pb-20">
      {/* Section Title */}
      <motion.h2
        className="text-5xl font-extrabold text-center text-gray-900 mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Our Services
      </motion.h2>

      {/* IT Consulting & Software Development Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-lg shadow-xl p-10 md:p-16"
        >
          <h2 className="text-4xl font-bold text-blue-600">
            OIC Hub Software & IT Consulting
          </h2>
          <p className="mt-4 text-lg text-gray-700">
            Innovative Tech Solutions for Your Business
          </p>
          <p className="mt-2 text-gray-600 leading-relaxed">
            We provide cutting-edge software development and IT consulting
            services in Osogbo and Luton, UK. Our expertise includes web &
            mobile development, cloud solutions, AI/ML, cybersecurity, DevOps,
            and IT strategy.
          </p>
          <div className="mt-6">
            <Image
              src="/images/banners/consulting.jpg"
              width={1200}
              height={500}
              alt="IT Consulting & Software Development"
              className="rounded-lg shadow-lg transform transition duration-500 hover:scale-105"
            />
          </div>
        </motion.div>
      </div>

      {/* Coding Courses Section */}
      <div className="container mx-auto px-4 mt-16">
        <motion.h2
          className="text-4xl font-bold text-center text-gray-800 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Coding Courses
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          {courses.map((course, index) => (
            <motion.div
              key={index}
              className="relative bg-white rounded-lg shadow-xl overflow-hidden group transform transition duration-500 hover:scale-105 hover:shadow-2xl"
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-10 transition-all duration-500"></div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-900">
                  {course.title}
                </h3>
                <p className="text-gray-600 mt-3 leading-relaxed">
                  {course.description}
                </p>
                <button className="mt-6 w-full py-3 text-lg font-semibold text-white bg-blue-600 border-2 border-orange-500 rounded-lg hover:bg-orange-500 hover:text-white transition-all duration-300">
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
