import CareerForm from '@/components/CareerForm';
import Hero from '@/components/Hero';
import React from 'react'

const page = () => {
  return (
    <>
      <Hero
        title="Join Our Career team"
        description="Transforming Tech Education and Empowering Innovators Across Africa and Beyond."
        imageSrc="/images/banners/oichubabout.jpg"
        buttonText="Contact Us"
        buttonLink="/contact"
      />
      <CareerForm />
    </>
  );
}

export default page