'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import Image from "next/image";
import Review from "../public/images/review/gReview.jpg";
import GoogleReview from "../public/images/review/googleReview.jpg";

const TestimonialSlider = () => {
  return (
    <div className="mx-auto container px-4  py-10">
      <h2 className="text-3xl font-bold text-center mb-6">
        What Our Clients Say
      </h2>
      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        pagination={{ clickable: true }}
        navigation
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        modules={[Pagination, Autoplay, Navigation]}
        className=""
      >
        {[Review, GoogleReview, Review, GoogleReview].map((img, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white rounded-xl shadow-lg flex justify-center">
              <Image
                src={img}
                alt="Google review"
                className="w-full h-52 md:h-60 object-contain md:object-contain rounded-lg"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialSlider;