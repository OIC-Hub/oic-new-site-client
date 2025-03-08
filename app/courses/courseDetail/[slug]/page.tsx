"use client";
import GetStarted from "@/components/GetStarted";
import { courses } from "../../../../components/Data/ServicesHomePage";
import { useParams, notFound } from "next/navigation";
import { useState } from "react";
import { FaClock, FaBookOpen, FaGraduationCap } from "react-icons/fa";
import { FaCheck } from "react-icons/fa6";

export default function CourseDetail() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const params = useParams();
  const course = courses.find((c) => c.slug === params.slug);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!course) {
    return notFound();
  }

  return (
    <>
      <div className="max-w-7xl mx-auto py-16 px-6">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 dark:text-white mt-28 md:mt-8">
          {course.title}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 mt-12">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-auto max-h-[450px] object-cover rounded-2xl shadow-lg"
          />
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Overview
            </h2>
            <p className="text-lg text-gray-700 font-semibold dark:text-gray-300 leading-relaxed">
              {course.subtopic}
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {course.description}
            </p>
          </div>
        </div>

        {course.whatYouWillLearn && course.whatYouWillLearn.length > 0 && (
          <>
            <div className="max-w-7xl mx-auto py-12 px-6">
              <h1 className="text-3xl font-bold text-center mb-8">
                What You Will Learn?
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {course.whatYouWillLearn.map((learn, index) => (
                  <div key={index} className="flex items-start space-x-4 p-6">
                    {/* Icon Container */}
                    <div className="relative">
                      {/* Subscript Icon */}
                      <div className="relative bg-orange-500 text-white p-3 rounded-full">
                        {learn.subIcon}
                      </div>
                      {/* Superscript Icon */}
                      <div className="absolute -top-2 -right-2 bg-[#3527b1] text-white p-1 rounded-full">
                        {learn.supIcon}
                      </div>
                    </div>

                    {/* Text Content */}
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">
                        {learn.heading}
                      </h2>
                      <p className="text-gray-600">{learn.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {course.trackData && course.trackData.length > 0 && (
          <div className="max-w-7xl mx-auto py-12 px-6">
            <h1 className="text-3xl font-extrabold text-center mb-10">
              Course Duration & Learning Tracks
            </h1>

            {/* FLEX CONTAINER */}
            <div className="flex flex-wrap justify-between gap-6">
              {course.trackData.map((data, index) => (
                <div
                  key={index}
                  className="flex-1 min-w-full md:min-w-[48%] lg:min-w-[32%] bg-white shadow-xl p-6 rounded-lg transition-transform transform hover:scale-105 border-t-4 border-orange-500"
                >
                  {/* Track 1 */}
                  <div className="flex items-center space-x-4">
                    <FaClock className="text-orange-500 text-2xl" />
                    <h2 className="text-lg font-bold text-gray-800">
                      {data.track1}
                    </h2>
                  </div>
                  <p className="text-gray-600 mt-2">{data.word1}</p>

                  {/* Track 2 */}
                  <div className="flex items-center space-x-4 mt-4">
                    <FaBookOpen className="text-[#3527b1] text-2xl" />
                    <h2 className="text-lg font-bold text-gray-800">
                      {data.track2}
                    </h2>
                  </div>
                  <p className="text-gray-600 mt-2">{data.word2}</p>

                  {/* Track 3 */}
                  <div className="flex items-center space-x-4 mt-4">
                    <FaGraduationCap className="text-orange-500 text-2xl" />
                    <h2 className="text-lg font-bold text-gray-800">
                      {data.track3}
                    </h2>
                  </div>
                  <p className="text-gray-600 mt-2">{data.word3}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {course.whyChooseOIC && course.whyChooseOIC.length > 0 && (
          <div className="max-w-7xl mx-auto py-12 px-6">
            <h1 className="text-3xl font-extrabold text-center mb-10">
              Why Choose OIC Hub Learn?
            </h1>
            <div className="flex flex-wrap justify-between gap-6">
              {course.whyChooseOIC.map((data, index) => (
                <div
                  key={index}
                  className="flex-1 min-w-full md:min-w-[48%] lg:min-w-[32%] bg-white shadow-xl p-6 rounded-lg transition-transform transform hover:scale-105 border-t-4 border-orange-500"
                >
                  {/* Track 1 */}
                  <div className="flex items-center space-x-4">
                    <FaCheck className="text-[#3527b1] text-2xl" />
                    <h2 className="text-lg font-bold text-gray-800">
                      {data.title}
                    </h2>
                  </div>
                  <p className="text-gray-600 mt-2">{data.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {course.faqs && course.faqs.length > 0 && (
          <>
            <h3 className="text-3xl font-bold text-center mt-14 mb-8 text-gray-900 dark:text-white">
              Frequently Asked Questions (FAQs)
            </h3>

            <div className="max-w-7xl mx-auto space-y-4">
              {course.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-gray-300 dark:border-gray-600 rounded-xl overflow-hidden shadow-md transition-all"
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex justify-between items-center px-6 py-4 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold transition-colors duration-300"
                  >
                    <span>{faq.question}</span>
                    <span className="text-2xl">
                      {openIndex === index ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === index
                        ? "max-h-96 p-4 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                        : "max-h-0"
                    }`}
                  >
                    {faq.answer}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <GetStarted />
    </>
  );
}
