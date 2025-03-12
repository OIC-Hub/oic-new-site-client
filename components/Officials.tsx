import React from "react";
import { FiLinkedin, FiTwitter, FiGithub } from "react-icons/fi";
import Image from "next/image";

const Officials = () => {
  const director = {
    image: "https://dummyjson.com/image/300",
    name: "Mr. Sunday Omolewu Opeyemi",
    position: "Executive Director",
    description:
      "An innovative leader dedicated to driving impactful change through sustainable initiatives and cutting-edge technology.",
    socialLinks: {
      linkedin: "https://linkedin.com/in/james-anderson",
      twitter: "https://twitter.com/james-anderson",
      github: "https://github.com/james-anderson",
    },
    meetingLink: "https://calendly.com/your-meeting-link",
  };

  return (
    <div className="py-16 px-6 bg-gray-100 relative">
      <div className="absolute inset-0 bg-[url('https://source.unsplash.com/1600x900/?business,office')] bg-cover bg-center opacity-10"></div>

      <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-12 relative z-10">
        Meet Our Administrator
      </h1>

      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden relative z-10">
        {/* Left Section (Text & Social Links) */}
        <div className="p-8 flex-1">
          <h2 className="text-3xl font-bold text-gray-900">{director.name}</h2>
          <p className="text-orange-600 font-medium text-lg mt-1">
            {director.position}
          </p>
          <p className="text-gray-600 text-lg mt-4 leading-relaxed">
            {director.description}
          </p>

          {/* Social Media Icons */}
          <div className="flex space-x-6 mt-6">
            {Object.entries(director.socialLinks).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 text-2xl transition-transform transform hover:scale-110 hover:text-orange-500"
              >
                {platform === "linkedin" && <FiLinkedin />}
                {platform === "twitter" && <FiTwitter />}
                {platform === "github" && <FiGithub />}
              </a>
            ))}
          </div>

          {/* Schedule a Meeting Button */}
          <a
            href={director.meetingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 px-6 py-3 bg-orange-600 text-white font-medium text-lg rounded-lg shadow-md hover:bg-orange-700 transition duration-300"
          >
            Schedule a Meeting
          </a>
        </div>

        {/* Right Section (Square Image) */}
        <div className="w-full md:w-96 h-96 relative">
          <Image
            src={director.image}
            alt={director.name}
            layout="fill"
            objectFit="cover"
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Officials;
