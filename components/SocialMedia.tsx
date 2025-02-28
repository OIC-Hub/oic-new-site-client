import React from 'react'
import { FaWhatsapp } from "react-icons/fa6";

const SocialMedia = () => {
  return (
    <>
      <a
        href="https://wa.me/08102519926"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-600 text-white p-3 rounded-full shadow-lg 
             flex items-center justify-center w-12 h-12 md:w-16 md:h-16 
             transition-transform duration-300 hover:scale-110 hover:bg-green-500 
             animate-bounce" 
      >
        <FaWhatsapp className="text-4xl md:text-5xl" />
      </a>
    </>
  );
}

export default SocialMedia