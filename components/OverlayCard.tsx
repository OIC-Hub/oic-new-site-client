"use client";
import React from 'react';
import { SlBadge } from 'react-icons/sl';
import { PiArticleLight, PiHeadsetLight } from 'react-icons/pi';
function OverlayCard() {
  return (
           <section className="absolute -bottom-[10%]  sm:px-0 z-10 px-16 grid sm:grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3 md:gap-2 lg:gap-4 justify-center mx-auto">
                  {/* Learn from Industry Experts Card */}
                  <div className="group  gap-6 bg-white p-6 shadow-lg rounded-lg text-left text-[#07294D] border-t-2 border-solid border-orange-500 transition-all duration-500 ease-in-out hover:shadow-xl hover:-translate-y-1 md:hover:-translate-y-1 lg:hover:-translate-y-3">
           
                    <div>
                        <SlBadge className='text-5xl group-hover:text-orange-500' />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Learn from Industry Experts</h3>
                        <p className=''>Our courses are taught by experienced experts in the IT  field.</p>
                    </div>
                </div>
                {/* Conducive Environment Card */}
                <div className="group  gap-6 bg-white p-6 shadow-lg rounded-lg text-left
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
                {/* Quality Services Card */}
                <div className="group  gap-6 bg-white p-6 shadow-lg rounded-lg text-left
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
            </section>
  )
}

export default OverlayCard