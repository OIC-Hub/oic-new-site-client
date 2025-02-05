"use client"

import React from 'react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { SlBadge } from 'react-icons/sl'
import { PiArticleLight, PiHeadsetLight } from 'react-icons/pi'

const sliderData = [
    { id: 1, src: '/images/banners/oichubabout.jpg', 
        text: 'Learn Digital Skills From Experienced Tutors',
        paragraph_txt: 'The best coding school in Osogbo, Osun State. Learn Coding Skills: web development, data analysis, data science, mobile app development,  cloud computing, DevOps, AI/ML and UI/UX at our Osogbo hub or Luton Office in the UK. We equip students with modern technologies to solve real-world problems.'
    },
    { id: 2, src: '/images/banners/slide1.jpg', 
        text: 'OIC Hub Software & IT Consulting Innovative Tech Solutions for Your Business',
        paragraph_txt: 'We provide cutting-edge software development and IT consulting services in Osogbo and Luton, UK. Our expertise includes web mobile app development, cloud solutions, AI/ML, DevOps, and IT strategy. Let us help you streamline operations and scale your business with modern technology.'
    },
    { id: 3, src: '/images/courses/frontend-development.jpg', text: 'Frontend Development' },
    { id: 4, src: '/images/courses/backendwebdevelopment.jpg', text: 'Backend Development' },
    { id: 5, src: '/images/courses/Fullstack-web-development.jpg', text: 'Fullstack Development' },
    { id: 6, src: '/images/courses/data-science.jpg', text: 'Data Science' },
    { id: 7, src: '/images/courses/data-analysis.jpg', text: 'Data Analysis' },
    { id: 8, src: '/images/courses/uiux.jpg', text: 'UI/UX Design' },
    { id: 9, src: '/images/courses/computer-1185569_640.jpg', text: 'Computer Traning' },
]


const Slide = () => {

    const [currentIndex, setCurrentIndex ] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => 
                prevIndex === sliderData.length - 1 ? 0 : prevIndex + 1
            )
        }, 3000);

        return () => clearInterval(interval)
    }, [])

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
                    <div className="relative w-full h-[730px] overflow-hidden">

                        <Image
                            src={slide.src}
                            alt={slide.text}
                            layout="fill"
                            objectFit="cover"
                            className="opacity-75"
                        />
                    </div>
                    <div className="absolute top-0 left-0 right-0 bottom-0 flex flex-col items-center justify-center bg-black bg-opacity-25 ">
                        
                        <h1 className="text-white font-bold break-words whitespace-normal w-full
                            md:w-[80%] lg:max-w-3xl text-center md:text-center text-2xl md:text-4xl lg:text-6xl"
                        >
                            {slide.text}  
                        </h1>
                        
                        <p className="text-white max-w-full sm:max-w-lg md:max-w-2xl lg:max-w-3xl
                            font-bold text-center sm:text-center text-base sm:text-lg md:text-xl lg:text-2xl p-4 sm:p-6 md:p-8"
                        >
                            {slide.paragraph_txt}
                        </p>

                        
                        <div className="flex justify-center gap-3">
                            {slide.id === 1 && (
                                <button className="bg-[#07294D] flex gap-2 px-10 py-4 rounded text-white">
                                    <span>Our Course</span>
                                </button>
                            )}
                            {slide.id === 2 && (
                                <button className="bg-orange-500 flex gap-2 px-10 py-4 rounded text-white">
                                    <span>Hire Us</span>
                                </button>
                            )}
                        </div>
                    </div>

                </motion.div>
            ))}

            <div className="absolute bottom-[-120] left-0 right-0 z-10 grid grid-cols-1 md:grid-cols-3 gap-4 mx-auto w-[90%] lg:px-52">
                <div className="group flex gap-6 bg-white p-6 shadow-lg rounded-lg text-left
                 text-[#07294D] border-t-2 border-solid border-orange-500 transition-all duration-500 ease-in-out hover:shadow-xl hover:-translate-y-3"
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
                    text-[#07294D] border-t-2 border-solid border-orange-500 transition-all duration-500 ease-in-out hover:shadow-xl hover:-translate-y-3"
                >
                    <div>
                        <PiArticleLight className='text-5xl group-hover:text-orange-500' />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Conducive Environment</h3>
                        <p className=''>We offer top-tier equipment and a conducive environment.</p>
                    </div>
                </div>
                <div className="group flex gap-6 bg-white p-6 shadow-lg rounded-lg text-left
                 text-[#07294D] border-t-2 border-solid border-orange-500 transition-all duration-500 ease-in-out hover:shadow-xl hover:-translate-y-3"
                >
                    <div>
                        <PiHeadsetLight className='text-5xl group-hover:text-orange-500' />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Quality  Services</h3>
                        <p>We deliver high-quality software solutions tailored.</p>
                    </div> 
                </div>
            </div>

            
        </div>
    )
}

export default Slide