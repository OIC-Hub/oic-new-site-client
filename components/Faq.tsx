'use client'
import React, { useState } from "react";
import { faqs } from "./Data/FaqData";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-10 px-10 bg-gray-50">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-black ">
          Frequently Asked Questions
        </h1>
        <p className="text-black mt-4 max-w-2xl mx-auto">
          Get answers to the most commonly asked questions about OIC Hub.
        </p>
      </div>
      <div className="max-w-7xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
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
    </section>
  );
};

export default Faq;
