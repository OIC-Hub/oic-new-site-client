import Hero from "@/components/Hero";
import OurCourses from "@/components/OurCourses";
import React from "react";

const page = () => {
  return (
    <>
      <div>
        <Hero
          title="Our Courses"
          description="Transforming Tech Education and Empowering Innovators Across Africa and Beyond."
          imageSrc="/images/banners/consulting.jpg"
          buttonText="Contact Us"
          buttonLink="/contact-us"
        />
        <OurCourses />
      </div>
    </>
  );
};

export default page;
