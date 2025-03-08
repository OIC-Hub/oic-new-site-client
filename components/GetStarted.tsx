import React from 'react'

const GetStarted = () => {
  return (
    <>
      <div className="relative bg-gradient-to-b from-[#3527b1] to-[#271c74] text-white py-12 px-6 text-center mx-3 mb-10">
        <h1 className="text-4xl font-extrabold mb-4">Get Started Today!</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Take the first step towards becoming a professional front-end
          developer. Whether you're a beginner or looking to refine your skills,
          OIC Hub's industry-focused training will help you succeed.
        </p>

        <div className="mt-6">
          <button className="bg-white text-[#3527b1] font-bold px-6 py-3 rounded-full shadow-lg hover:bg-gray-200 transition">
            Enroll Now
          </button>
          <span className="block mt-4 text-lg font-medium">
            📞 Contact Us: 08102519926 or{" "}
            <a href="mailto:info@oichub.org" className="underline">
              info@oichub.org
            </a>
          </span>
        </div>
      </div>
    </>
  );
}

export default GetStarted