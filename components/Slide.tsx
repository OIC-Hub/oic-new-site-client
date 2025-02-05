"use client"

import React from 'react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { SlBadge } from 'react-icons/sl'
import { PiArticleLight, PiHeadsetLight } from 'react-icons/pi'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const sliderData = [
    { id: 1, src: '/images/banners/oichubabout.jpg', 
        text: 'Learn Digital Skills From Experienced Tutors',
        paragraph_txt: 'The best coding school in Osogbo, Osun State. Learn Coding Skills: web development, data analysis, data science, mobile app development,  cloud computing, DevOps, AI/ML and UI/UX at our Osogbo hub or Luton Office in the UK. We equip students with modern technologies to solve real-world problems.'
    },
    { id: 2, src: '/images/banners/slide1.jpg', 
        text: 'OIC Hub Software & IT Consulting Innovative Tech Solutions for Your Business',
        paragraph_txt: 'We provide cutting-edge software development and IT consulting services in Osogbo and Luton, UK. Our expertise includes web mobile app development, cloud solutions, AI/ML, DevOps, and IT strategy. Let us help you streamline operations and scale your business with modern technology.'
    },
    { id: 3, src: '/images/courses/frontend-development.jpg',
        text: 'Learn Digital Skills From Experienced Tutors',
        paragraph_txt: 'The best coding school in Osogbo, Osun State. Learn Coding Skills: web development, data analysis, data science, mobile app development,  cloud computing, DevOps, AI/ML and UI/UX at our Osogbo hub or Luton Office in the UK. We equip students with modern technologies to solve real-world problems.'
    },
    { id: 4, src: '/images/courses/backendwebdevelopment.jpg', 
        text: 'OIC Hub Software & IT Consulting Innovative Tech Solutions for Your Business',
        paragraph_txt: 'We provide cutting-edge software development and IT consulting services in Osogbo and Luton, UK. Our expertise includes web mobile app development, cloud solutions, AI/ML, DevOps, and IT strategy. Let us help you streamline operations and scale your business with modern technology.'
    },
    { id: 5, src: '/images/courses/Fullstack-web-development.jpg',
        text: 'Learn Digital Skills From Experienced Tutors',
        paragraph_txt: 'The best coding school in Osogbo, Osun State. Learn Coding Skills: web development, data analysis, data science, mobile app development,  cloud computing, DevOps, AI/ML and UI/UX at our Osogbo hub or Luton Office in the UK. We equip students with modern technologies to solve real-world problems.'
     },
    { id: 6, src: '/images/courses/data-science.jpg', 
        text: 'OIC Hub Software & IT Consulting Innovative Tech Solutions for Your Business',
        paragraph_txt: 'We provide cutting-edge software development and IT consulting services in Osogbo and Luton, UK. Our expertise includes web mobile app development, cloud solutions, AI/ML, DevOps, and IT strategy. Let us help you streamline operations and scale your business with modern technology.'
    },
    { id: 7, src: '/images/courses/data-analysis.jpg', 
        text: 'Learn Digital Skills From Experienced Tutors',
        paragraph_txt: 'The best coding school in Osogbo, Osun State. Learn Coding Skills: web development, data analysis, data science, mobile app development,  cloud computing, DevOps, AI/ML and UI/UX at our Osogbo hub or Luton Office in the UK. We equip students with modern technologies to solve real-world problems.'
    },
    { id: 8, src: '/images/courses/uiux.jpg', 
        text: 'OIC Hub Software & IT Consulting Innovative Tech Solutions for Your Business',
        paragraph_txt: 'We provide cutting-edge software development and IT consulting services in Osogbo and Luton, UK. Our expertise includes web mobile app development, cloud solutions, AI/ML, DevOps, and IT strategy. Let us help you streamline operations and scale your business with modern technology.'
    },
    { id: 9, src: '/images/courses/computer-1185569_640.jpg',
        text: 'Learn Digital Skills From Experienced Tutors',
        paragraph_txt: 'The best coding school in Osogbo, Osun State. Learn Coding Skills: web development, data analysis, data science, mobile app development,  cloud computing, DevOps, AI/ML and UI/UX at our Osogbo hub or Luton Office in the UK. We equip students with modern technologies to solve real-world problems.'
     }
]


const Slide = () => {

    const [currentIndex, setCurrentIndex ] = useState<number>(0);
    const [isHovered, setIsHovered] = useState<boolean>(false);

    const prevSlide = (): void => {
        setCurrentIndex(
          (prevIndex) => (prevIndex - 1 + sliderData.length) % sliderData.length
        );
    };
    

    const nextSlide = (): void => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderData.length);
    };


    useEffect(() => {
        if (!isHovered) {
          const interval = setInterval(() => {
            nextSlide();
          }, 3000);
    
          return () => {
            clearInterval(interval);
          };
        }
    }, [isHovered, currentIndex]);


    const handleMouseOver = (): void => {
        setIsHovered(true);
    };
    
    const handleMouseLeave = (): void => {
        setIsHovered(false);
    };
    

    return (
        <div className='w-full h-full overflow-hidden mt-16 z-10'>
            {sliderData.map((slide, index) => (
                <motion.div
                    key={slide.id}
                    className={`absolute top-0 w-full h-full ${
                       index === currentIndex ? 'block' : 'hidden' 
                    }`}
                    initial={{ opacity: 0}}
                    animate={{ opacity: 1  }}
                    transition={{ duration: 0.2 }}
                >
                    <div className="relative w-full overflow-hidden h-[95%]  md:h-[70%] lg:h-[98%] group hover:-translate-y-2"
                        onMouseOver={handleMouseOver}
                        onMouseLeave={handleMouseLeave}
                    >

                        <Image
                            src={slide.src}
                            alt={slide.text || 'Slide image'}
                            layout="fill"
                            objectFit="cover"
                            className="opacity-75 w-full"
                        />
                    </div>
                    <button
                        className="absolute z-20 left-0 top-1/2 md:top-1/3 lg:top-1/2 transform h-fit opacity-90 cursor-pointer 
                        rounded-xl hover:bg-[#1a222f] mx-1 -mt-[10px] -translate-y-1/2 bg-white
                        text-white p-2 group hidden md:block lg:block"
                        onClick={prevSlide}
                    >
                        <ChevronLeft className="text-gray-400 group-hover:text-white" />
                    </button>
                    <button
                        className="absolute z-20 right-0 top-1/2 md:top-1/3 lg:top-1/2 transform h-fit opacity-90 cursor-pointer 
                        rounded-xl hover:bg-[#1a222f] mx-1 -mt-[10px] -translate-y-1/2 bg-white
                        text-white p-2 group hidden md:block lg:block"
                        onClick={nextSlide}
                    >
                        <ChevronRight className="text-gray-400 group-hover:text-white" />
                    </button>
                    <div className="absolute top-0 left-0 md:top-[-30%] lg:top-0 right-0 bottom-0 flex flex-col items-center justify-center bg-black bg-opacity-25 ">
                        {slide.text && (

                            <h1 className="text-white font-bold break-words whitespace-normal w-full
                                md:w-[80%] lg:max-w-3xl text-center md:text-center text-2xl md:text-4xl lg:text-6xl"
                            >
                                {slide.text}  
                            </h1>
                        )}

                        {slide.text && (
                            <p className="text-white max-w-full sm:max-w-lg md:max-w-2xl lg:max-w-3xl
                                font-bold text-center sm:text-center text-base sm:text-lg md:text-xl lg:text-2xl p-4 sm:p-6 md:p-8"
                            >
                                {slide.paragraph_txt}
                            </p>
                        )}

                        
                        <div className="flex justify-center gap-3">
                            {[1, 3, 5, 7, 9].includes(slide.id) && (
                                <button className="bg-[#07294D] flex gap-2 px-10 py-4 rounded text-white">
                                    <span>Our Course</span>
                                </button>
                            )}
                            {[2, 4, 6, 8].includes(slide.id) && (
                                <button className="bg-orange-500 flex gap-2 px-10 py-4 rounded text-white">
                                    <span>Hire Us</span>
                                </button>
                            )}
                        </div>
                    </div>

                </motion.div>
            ))}

            <div className="absolute inset-y-[80%] bottom-0 md:inset-y-[60%] lg:inset-y-[88%] left-0 right-0 z-10 grid grid-cols-1 gap-2 md:gap-2 md:grid-cols-2 lg:grid-cols-3 lg:gap-4 mx-auto w-[90%] lg:px-52">
                <div className="group flex gap-6 bg-white p-6 shadow-lg rounded-lg text-left
                 text-[#07294D] border-t-2 border-solid border-orange-500 transition-all duration-500 ease-in-out hover:shadow-xl hover:-translate-y-1 md:hover:-translate-y-1 lg:hover:-translate-y-3"
                >
                    <div>
                        <SlBadge className='text-5xl group-hover:text-orange-500' />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Learn from Industry Experts</h3>
                        <p className=''>Our courses are taught by experienced experts in the IT  field.</p>
                    </div>
                </div>
                <div className="group flex gap-6 bg-white p-6 shadow-lg rounded-lg text-left
                    text-[#07294D] border-t-2 border-solid border-orange-500 transition-all duration-500 ease-in-out hover:shadow-xl hover:-translate-y-1 md:hover:-translate-y-1 lg:hover:-translate-y-3"
                >
                    <div>
                        <PiArticleLight className='text-5xl group-hover:text-orange-500' />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Conducive Environment</h3>
                        <p className=''>We offer top-tier equipment and a conducive environment with a 24/7 solar power supply to enhance students' learning experience.
                        </p>
                    </div>
                </div>
                <div className="group flex gap-6 bg-white p-6 shadow-lg rounded-lg text-left
                 text-[#07294D] border-t-2 border-solid border-orange-500 transition-all duration-500 ease-in-out hover:shadow-xl hover:-translate-y-1 md:hover:-translate-y-1 lg:hover:-translate-y-3"
                >
                    <div>
                        <PiHeadsetLight className='text-5xl group-hover:text-orange-500' />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Quality  Services</h3>
                        <p>We deliver high-quality software solutions tailored for SMEs and large enterprises, leveraging modern technology.
                        </p>
                    </div> 
                </div>
            </div>

            
        </div>
    )
}

export default Slide