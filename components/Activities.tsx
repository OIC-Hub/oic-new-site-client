import React from "react";

// Define the type for an Activity item
interface Activity {
  id: number;
  title: string;
  desc: string;
  src: string;
}

// Import the activities data
import { ActivitiesData } from "./Data/ActivitiesData";

const Activities: React.FC = () => {
  return (
    <section className="px-4 py-10">
      <h1 className="text-3xl md:text-4xl font-bold text-center my-10">
        Our Activities
      </h1>

      <div className="">
        {ActivitiesData.map((data: Activity, index: number) => (
          <div
            key={data.id}
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 items-center border-b-2
              ${index % 2 === 0 ? "md:mx-20 lg:mx-20" : "md:mx-20 lg:mx-52"} mx-auto`}
          >
            {/* Image Section */}
            <div
              className={`flex justify-center ${
                index % 2 !== 0 ? "md:order-2" : ""
              }`}
            >
              <img
                src={data.src}
                alt={data.title}
                className="w-60 h-60 md:w-72 md:h-72 rounded-full object-cover shadow-md mb-10"
              />
            </div>

            {/* Text Section */}
            <div className="text-center md:text-left px-4">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                {data.title}
              </h2>
              <p className="text-gray-700 text-sm md:text-base">{data.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Activities;
