import Hero from "@/components/Hero";
import HireForm from "@/components/HireForm";
import React from "react";

const page = () => {
  return (
    <>
      <Hero
        title="Hire Our Expert Team"
        description="Transforming Tech Education and Empowering Innovators Across Africa and Beyond."
        imageSrc="/images/banners/oichubabout.jpg"
        buttonText="Contact Us"
        buttonLink="/contact"
      />
      <HireForm />
    </>
  );
};

export default page;
