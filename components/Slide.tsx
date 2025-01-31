"use client"

import React from 'react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

const sliderData = [
    { id: 1, src: '/images/banners/oichubabout.jpg', text: 'About OIC HUB' },
    { id: 2, src: '/images/banners/slide1.jpg', text: 'First slide' },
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
        <div className='w-full h-full overflow-hidden mt-16'>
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
                    <Image
                        src={slide.src}
                        alt={slide.text}
                        layout="fill"
                        objectFit="cover"
                        className="opacity-75"
                    />
                    <div className="relative insert-0 flex items-center justify-center bg-black bg-opacity-80 h-full">
                        <h2 className="text-white text-3xl font-bold">{slide.text}</h2>
                    </div>
                </motion.div>
            ))}
        </div>
    )
}

export default Slide