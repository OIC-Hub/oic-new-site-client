import React from "react";
import { FaEye, FaLeanpub, FaMillSign } from "react-icons/fa6";

const MissionVisionComponent = () => {
  return (
    <div className="bg-gray-100 py-10 px-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-center gap-8">
        <div className="relative shadow-lg rounded-lg bg-white p-8 w-full md:w-1/3 hover:scale-105 transition-transform duration-300">
          <div className="absolute -top-6 -left-6 bg-orange-500 w-16 h-16 rounded-tr-lg"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4 ">
              <div className="text-[#3527b1] text-4xl">
                <FaMillSign />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Our Mission</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To empower individuals and businesses with cutting-edge technology
              skills and solutions, fostering innovation and digital
              transformation across various industries.
            </p>
          </div>
        </div>

        <div className="relative shadow-lg rounded-lg bg-gradient-to-br from-[#3527b1] to-blue-600 text-white p-8 w-full md:w-1/3 hover:scale-105 transition-transform duration-300">
          <div className="absolute -top-6 -left-6 bg-orange-500 w-16 h-16 rounded-tr-lg"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-white text-4xl">
                <FaEye />
              </div>
              <h3 className="text-xl font-bold">Our Vision</h3>
            </div>
            <p className="leading-relaxed">
              To be the leading tech hub in Africa and beyond, producing
              world-class software engineers, developers, and IT professionals
              while driving business growth through technology.
            </p>
          </div>
        </div>

        <div className="relative shadow-lg rounded-lg bg-white p-8 w-full md:w-1/3 hover:scale-105 transition-transform duration-300">
          <div className="absolute -top-6 -left-6 bg-orange-500 w-16 h-16 rounded-tr-lg"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-[#3527b1] text-4xl">
                <FaLeanpub />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Our Values</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To uphold innovation, integrity, and excellence while fostering a
              collaborative and inclusive environment that drives technological
              advancement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionVisionComponent;