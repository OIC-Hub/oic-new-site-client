import AboutUs from "@/components/AboutUs";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import MissionVisionComponent from "@/components/MissionVisionComponent";
import Officials from "@/components/Officials";
import OurTeams from "@/components/OurTeams";
import Welcome from "@/components/Welcome";
import React from "react";

const page = () => {
  return (
    <>
      <Hero />
      <Welcome />
      <AboutUs />
      <MissionVisionComponent />
      <Officials />
      <OurTeams />
      <Faq />
    </>
  );
};

export default page;
