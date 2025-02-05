import Image from "next/image";
import React from "react";
import HeroImage from "@/public/images/banners/oichubabout.jpg";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="relative w-full h-[400px] md:h-[500px] mt-36 md:mt-0">
      <Image
        src={HeroImage}
        alt="Hero Image"
        className="w-full h-full object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/80"></div>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          About OIC Hub
        </h1>
        <p className="text-lg md:text-xl text-white/90 italic leading-relaxed max-w-2xl">
          Transforming Tech Education and Empowering Innovators Across Africa
          and Beyond
        </p>
        <button className="mt-6 px-6 py-3 bg-orange-500 text-white text-lg font-medium rounded-lg shadow-lg hover:bg-orange-600 transition duration-300">
          <Link href="/contact"> Contact Us</Link>
        </button>
      </div>
    </div>
  );
};

export default Hero;
