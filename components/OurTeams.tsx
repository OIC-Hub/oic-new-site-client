import React from "react";
import { FiLinkedin } from "react-icons/fi";
import MariamPics from '@/public/images/teams/mariamProfilePicture.jpeg'
import Image from "next/image";

const OurTeams = () => {
  const data = [
    {
      image: "https://dummyjson.com/image/150",
      name: "Adesanmi PraiseGod Adedayo",
      stack: "Data Scientist",
      description:
        "Passionate about AI and big data, working on innovative solutions to improve environmental sustainability.",
      socialLink: "https://linkedin.com",
    },
    {
      image: MariamPics,
      name: "Adesina Mariam Temitope",
      stack: "Frontend Developer",
      description:
        "Frontend developer passionate about making designs into creative reality that solves problems.",
      socialLink: "https://www.linkedin.com/in/mariam-adesina-temitope",
    },
    {
      image: "https://dummyjson.com/image/150",
      name: "Adefokun Israel Adeoluwa",
      stack: "Blockchain Developer",
      description:
        "Specializing in carbon footprint reduction and sustainable infrastructure design.",
      socialLink: "https://linkedin.com",
    },
    {
      image: "https://dummyjson.com/image/150",
      name: "Ademola Lukman Olamide",
      stack: "Fullstack Developer",
      description:
        "Analyzing sustainability trends and helping businesses adopt eco-friendly practices.",
      socialLink: "https://linkedin.com",
    },
  ];

  return (
    <div className="px-10 py-6 bg-white">
      <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">
        Meet Our Team
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((member, index) => (
          <div
            key={index}
            className="relative bg-white shadow-xl rounded-lg p-6 flex flex-col items-center text-center transition-all duration-300 transform hover:scale-105 
            before:absolute before:inset-0 before:border-2 before:border-dotted before:border-orange-500 before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100"
          >
            <Image
              src={member.image}
              alt={member.name}
              width={96}
              height={96}
              className="w-24 h-24 rounded-full mb-4 object-cover"
            />
            <h2 className="text-lg font-semibold text-black">
              {member.name}
            </h2>
            <p className="text-sm text-gray-600 font-medium">{member.stack}</p>
            <p className="text-gray-900 dark:text-gray-900 text-sm mt-2">
              {member.description}
            </p>
            <a
              href={member.socialLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center hover:underline cursor-pointer text-gray-600"
            >
              <FiLinkedin className="mr-2 text-xl cursor-pointer" />
              LinkedIn
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurTeams;
