import React from "react";

const Hero = () => {
  return (
    <div className="w-full h-[200px] md:h-[320px] flex items-center justify-center bg-[#261e7d]">
      <div className="text-center px-6">
        <h1 className="text-2xl md:text-3xl font-medium text-white mb-4 md:mb-6 tracking-tight">
          About OIC Hub
        </h1>
        <p className="text-lg md:text-sm italic text-white/90 max-w-2xl mx-auto leading-relaxed">
          Transforming Tech Education and Empowering Innovators Across Africa
          and Beyond
        </p>
      </div>
    </div>
  );
};

export default Hero;
