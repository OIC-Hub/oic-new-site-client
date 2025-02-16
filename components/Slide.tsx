"use client"

import React, { useState, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { sliderImage } from './Data/Home'
import styles from './slide.module.css';
import OverlayCard from './OverlayCard'
const Slide = () => {
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [isHovered, setIsHovered] = useState<boolean>(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const prevSlide = (): void => {
        setCurrentIndex(
          (prevIndex) => (prevIndex - 1 + sliderImage.length) % sliderImage.length
        );
    };
    
    const nextSlide = (): void => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImage.length);
    };

    const startAutoSlide = (): void => {
        if (intervalRef.current === null) {
            intervalRef.current = setInterval(() => {
                nextSlide();
            }, 6000);
        }
    };

    const stopAutoSlide = (): void => {
        if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    const handleMouseOver = (): void => {
        setIsHovered(true);
        stopAutoSlide();
    };
    
    const handleMouseLeave = (): void => {
        setIsHovered(false);
        startAutoSlide();
    };

    // Start auto slide when component mounts
    React.useEffect(() => {
        startAutoSlide();
        return () => stopAutoSlide(); // Clean up on unmount
    }, []);
    return (
        <section className='w-full  min-h-screen flex flex-col mt-16 relative z-0 '>
            {sliderImage.map((slide, index) => (
                <motion.div
                    key={slide.id}
                    // absolute top-0
                    className={` w-full h-screen ${
                       index === currentIndex ? 'block' : 'hidden' 
                    }`}
                    initial={{ opacity: 0.5}}
                    animate={{ opacity: 1  }}
                    transition={{ duration: 0.2 }}
                >
                    <div className="relative w-full overflow-hidden h-full group hover:-translate-y-2"
                        onMouseOver={handleMouseOver}
                        onMouseLeave={handleMouseLeave}
                    >
                        <Image
                            src={slide.src}
                            alt={slide.text || 'OIC Hub Software & IT Consulting Innovative Tech Solutions for Your Business'}
                            fill
                            className="w-full h-full object-cover opacity-50"
                        />
                    </div>
                    <button
                        className="absolute z-20 left-0 top-1/2 transform h-fit opacity-90 cursor-pointer 
                        rounded-xl hover:bg-[#07294D] mx-1 -mt-[10px] -translate-y-1/2 bg-white
                        text-white p-2 group hidden md:block lg:block"
                        onClick={prevSlide}
                    >
                        <ChevronLeft className="text-gray-400 group-hover:text-white" />
                    </button>
                    <button
                        className="absolute z-20 right-0 top-1/2 transform h-fit opacity-90 cursor-pointer 
                        rounded-xl hover:bg-[#07294D] mx-1 -mt-[10px] -translate-y-1/2 bg-white
                        text-white p-2 group hidden md:block lg:block"
                        onClick={nextSlide}
                    >
                        <ChevronRight className="text-gray-400 group-hover:text-white" />
                    </button>
                    <div className="absolute top-0 left-0 md:top-[-30%] lg:top-0 right-0 bottom-0 flex flex-col items-center justify-center bg-black bg-opacity-25 ">
                       {slide.title && (
                            <span className={styles.slidesubheading + " lg:max-w-3xl text-2xl sm:text-3xl md:text-4xl lg:text-5xl p-4 sm:p-6 md:p-8"}>
                                {slide.title}
                                </span>
                            )}
                        {slide.text && (
                            <h1  className={styles.slideHeading + " sm:max-w-[80%] md:max-w-[70%] lg:max-w-[60%] text-2xl sm:text-3xl md:text-4xl lg:text-5xl p-4 sm:p-6 md:p-8"}>
                                {slide.text}  
                            </h1>
                        )}
                        {slide.paragraph_txt && (
                            <p className="text-white max-w-full sm:max-w-lg md:max-w-2xl lg:max-w-3xl
                                font-bold text-center sm:text-center text-base sm:text-lg md:text-xl lg:text-2xl p-4 sm:p-6 md:p-8"
                            >
                                {slide.paragraph_txt}
                            </p>
                        )}
                        <div className="flex justify-center gap-3">
                            {[1, 3, 5, 7, 9].includes(slide.id) && (
                                <button className="bg-orange-500 flex gap-2 px-10 py-4 rounded-lg text-white">
                                    <span>Our Course</span>
                                </button>
                            )}
                            {[2, 4, 6, 8].includes(slide.id) && (
                                <button className="bg-orange-500 flex gap-2 px-10 py-4 rounded-lg text-white">
                                    <span>Hire Us</span>
                                </button>
                            )}
                        </div>
                    </div>
                </motion.div>
            ))}
        <OverlayCard />
        </section>
    )
}

export default Slide