"use client";
import React from "react";
import { motion } from "framer-motion";
import { courses } from "./Data/ServicesHomePage";
import { useRouter } from "next/navigation";

type Course = {
  title: string;
  description: string;
  image: string;
  id: string;
};

const OurCourses = () => {
  const router = useRouter();

  return (
    <>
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
          {courses.map((course: Course, index: number) => (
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
                <button
                  className="mt-6 w-full py-3 text-lg font-semibold text-white bg-blue-600 border-2 border-orange-500 rounded-lg hover:bg-orange-500 hover:text-white transition-all duration-300"
                  onClick={() => router.push(`/courses/${index + 1}`)}
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  );
};

export default OurCourses;
