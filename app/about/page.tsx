import AboutUs from "@/components/AboutUs";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import React from "react";

const page = () => {
  return (
    <>
      <Hero />
      <AboutUs />
      <Welcome />
      <Faq />
    </>
  );
};

export default page;
