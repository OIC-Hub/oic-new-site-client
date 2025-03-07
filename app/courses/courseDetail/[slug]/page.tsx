"use client";
import { courses } from "../../../../components/Data/ServicesHomePage";
import { useParams, notFound } from "next/navigation";
import { useState } from "react";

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
            What you will learn?
          </h2>
          <p className="text-lg text-gray-700 font-semibold dark:text-gray-300 leading-relaxed">
            {course.subtopic}
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            {course.description}
          </p>
        </div>
      </div>

      {course.detail && course.detail.length > 0 && (
        <>
          <h3 className="text-2xl font-bold text-center mt-14 mb-8 text-gray-900 dark:text-white">
            Technologies and Tools You Will Learn
          </h3>

          <div className="max-w-4xl mx-auto space-y-4">
            {course.detail.map((faq, index) => (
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
  );
}
