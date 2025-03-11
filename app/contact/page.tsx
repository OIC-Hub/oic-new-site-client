import ContactForm from "@/components/ContactForm";
import GetStarted from "@/components/GetStarted";
import Hero from "@/components/Hero";
import React from "react";

const page = () => {
  return (
    <>
      <Hero
        title="Contact Us @ OIC"
        description="Transforming Tech Education and Empowering Innovators Across Africa and Beyond."
        imageSrc="/images/banners/oichubabout.jpg"
        buttonText="Home"
        buttonLink="/"
      />
      <ContactForm />
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.1807587459884!2d4.542902974765836!3d7.77064819224876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1037895c78efeac5%3A0xac5ed308fc48ad34!2sOIC%20Hub!5e0!3m2!1sen!2sng!4v1741636276348!5m2!1sen!2sng"
        className="w-full h-[450px] my-10"
        style={{border:0}}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
      <GetStarted />
    </>
  );
};

export default page;
