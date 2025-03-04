import React from "react";
import TestimonialSlider from "./TestimonialSlider";

const Testimonies = () => {
  return (
    <section className="bg-[#dededf] py-12 px-4 md:px-28">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Testimonies</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative overflow-hidden rounded-md shadow-lg">
            <iframe
              src="https://www.youtube.com/embed/4nKWREmCvsE?si=UKMV11YN7dJ7624R"
              title="YouTube video player"
              className="w-full h-64 sm:h-72 md:h-80 lg:h-96 rounded-md"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
          <div className="relative overflow-hidden rounded-md shadow-lg">
            <iframe
              src="https://www.youtube.com/embed/4nKWREmCvsE?si=UKMV11YN7dJ7624R"
              title="YouTube video player"
              className="w-full h-64 sm:h-72 md:h-80 lg:h-96 rounded-md"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
      <div className="mt-12 mx-auto">
        <TestimonialSlider />
      </div>
    </section>
  );
};

export default Testimonies;
