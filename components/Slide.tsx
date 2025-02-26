"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { sliderImage } from "./Data/Home";
import OverlayCard from "./OverlayCard";

const Slide = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + sliderImage.length) % sliderImage.length
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImage.length);
  };

  useEffect(() => {
    intervalRef.current = setInterval(nextSlide, 6000);
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <section className="w-full min-h-screen flex flex-col mt-16 relative z-0 overflow-hidden">
      {sliderImage.map((slide, index) => (
        <motion.div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative w-full h-[600px] overflow-hidden">
            <Image
              src={slide.src}
              alt={slide.text || "Slide image"}
              fill
              priority
              objectFit="cover"
              className="opacity-60"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-center justify-center text-center px-4">
              {slide.title && (
                <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
                  {slide.title}
                </h2>
              )}
              {slide.text && (
                <h1 className="text-white text-xl sm:text-2xl md:text-3xl font-semibold mb-4">
                  {slide.text}
                </h1>
              )}
              {slide.paragraph_txt && (
                <p className="text-white max-w-xl sm:max-w-2xl text-sm sm:text-lg">
                  {slide.paragraph_txt}
                </p>
              )}
              <div className="flex justify-center gap-4 mt-6">
                {slide.id % 2 === 1 && (
                  <button className="bg-orange-500 px-6 py-3 rounded-lg text-white text-sm sm:text-base">
                    Our Course
                  </button>
                )}
                {slide.id % 2 === 0 && (
                  <button className="bg-orange-500 px-6 py-3 rounded-lg text-white text-sm sm:text-base">
                    Hire Us
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      ))}

      <button
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 hidden sm:block"
        onClick={prevSlide}
      >
        <ChevronLeft className="text-gray-600" />
      </button>
      <button
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 hidden sm:block"
        onClick={nextSlide}
      >
        <ChevronRight className="text-gray-600" />
      </button>

      <div className="relative w-full mt-[550px] md:mt-[550px]">
        <OverlayCard />
      </div>
    </section>
  );
};

export default Slide;