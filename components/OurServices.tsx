"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import OurCourses from "./OurCourses";

export default function OurServices() {

  return (
    <>
      <h1 className="text-4xl font-bold text-center my-10">Our Services</h1>
    <section className="relative w-full h-screen overflow-hidden">
      {/* Full-Screen Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/banners/consulting.jpg"
          layout="fill"
          objectFit="cover"
          alt="IT Consulting & Software Development"
          className="w-full h-[250px]"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Moving Text on Scroll */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          OIC Hub Software & IT Consulting
        </h2>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
          Innovative Tech Solutions for Your Business
        </p>
        <p className="mt-2 text-white/80 max-w-3xl">
          We provide cutting-edge software development and IT consulting
          services in Osogbo and Luton, UK. Our expertise includes web & mobile
          development, cloud solutions, AI/ML, cybersecurity, DevOps, and IT
          strategy.
        </p>
      </motion.div>
    </section>
    <OurCourses />
    </>
  );
}
