import React from "react";
import { FiLinkedin, FiTwitter, FiGithub } from "react-icons/fi";
import MariamPics from "@/public/images/teams/mariamProfilePicture.jpeg";
import Image from "next/image";

const Officials = () => {
  const directors = [
    {
      image: "https://dummyjson.com/image/150",
      name: "Mr. Sunday Omolewu Opeyemi",
      position: "Executive Director",
      description:
        "An innovative leader dedicated to driving impactful change through sustainable initiatives and cutting-edge technology.",
      socialLinks: {
        linkedin: "https://linkedin.com/in/james-anderson",
        twitter: "https://twitter.com/james-anderson",
        github: "https://github.com/james-anderson",
      },
    },
    {
      image: "https://dummyjson.com/image/150",
      name: "Mrs. Omolewu",
      position: "Managing Director",
      description:
        "A visionary strategist focused on sustainability and business growth, empowering communities through leadership.",
      socialLinks: {
        linkedin: "https://linkedin.com/in/olivia-thompson",
        twitter: "https://twitter.com/olivia-thompson",
        github: "https://github.com/olivia-thompson",
      },
    },
  ];
  return (
    <>
      <div className="p-10 bg-gray-200 text-black ">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-10">
          Meet Our Administrators
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {directors.map((director, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center transition-all duration-300 transform hover:scale-105 hover:shadow-orange-500/50"
            >
              <Image
                src={director.image}
                alt={director.name}
                width={150}
                height={150}
                className="w-36 h-36 rounded-full mb-4 object-cover border p-1 border-orange-600 dark:border-orange-600 shadow-md"
              />
              <h2 className="text-xl font-semibold text-gray-900">
                {director.name}
              </h2>
              <p className="text-gray-500 font-medium">
                {director.position}
              </p>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                {director.description}
              </p>

              <div className="flex space-x-4 mt-4">
                {Object.entries(director.socialLinks).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 text-xl transition-transform transform hover:scale-110 hover:text-orange-500"
                  >
                    {platform === "linkedin" && <FiLinkedin />}
                    {platform === "twitter" && <FiTwitter />}
                    {platform === "github" && <FiGithub />}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Officials;
