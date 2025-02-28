"use client";
import { courses } from "../../../../components/Data/ServicesHomePage";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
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
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mt-28 md:mt-8">{course.title}</h1>
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-[400px] rounded-md shadow-sm object-cover my-6"
      />
      <p className="text-lg">{course.description}</p>

      {course.detail && course.detail.length > 0 && (
        <>
          <h3 className="text-xl font-bold text-center my-10">
            Technologies and tools you will learn
          </h3>
          <div className="max-w-7xl mx-auto space-y-4">
            {course.detail.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left px-6 py-4 flex justify-between items-center bg-white focus:outline-none"
                >
                  <h2 className="text-lg font-bold text-black">
                    {faq.question}
                  </h2>
                  <span className="text-black text-2xl">
                    {openIndex === index ? "-" : "+"}
                  </span>
                </button>
                {openIndex === index && (
                  <div className="px-6 py-4 bg-gray-50 text-gray-700">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
