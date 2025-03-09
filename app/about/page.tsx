import AboutUs from "@/components/AboutUs";
import Faq from "@/components/Faq";
import GetStarted from "@/components/GetStarted";
import Hero from "@/components/Hero";
import MissionVisionComponent from "@/components/MissionVisionComponent";
import Officials from "@/components/Officials";
import OurTeams from "@/components/OurTeams";
import Welcome from "@/components/Welcome";
import React from "react";

const page = () => {
  return (
    <>
      <Hero
        title="About OIC Hub"
        description="Transforming Tech Education and Empowering Innovators Across Africa and Beyond."
        imageSrc="/images/banners/oichubabout.jpg"
        buttonText="Contact Us"
        buttonLink="/contact"
      />
      <Welcome />
      <AboutUs />
      <MissionVisionComponent />
      <Officials />
      <OurTeams />
      <Faq />
      <GetStarted />
    </>
  );
};

export default page;
