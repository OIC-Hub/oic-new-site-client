import React from "react";

const Welcome: React.FC = () => {
  const data = [
    {
      title: "The History of OIC Hub",
      description: `OIC Hub was established with a vision to bridge the gap between 
      technology education and real-world applications. Founded in 2019, the hub started 
      as a small initiative to equip young minds and professionals with in-demand tech 
      skills. Over the years, it has grown into a leading IT training center and software 
      development company, serving individuals and businesses in Osogbo, Osun State, Nigeria, 
      and Luton, UK. Recognizing the need for hands-on, industry-focused training, OIC Hub 
      introduced a structured learning system that combines theory with practical projects, 
      ensuring students gain job-ready skills.`,
      bgColor: "bg-[#3527b1] text-white",
    },
    {
      title: "The Founder",
      description: `OIC Hub was founded by Omolewu Sunday Opeyemi, a visionary tech 
      expert and entrepreneur passionate about building the next generation of software engineers, 
      developers, and IT professionals. With extensive experience in software development, 
      IT consulting, and digital transformation, the founder's mission is to create a platform 
      where learning meets innovation.`,
      bgColor: "bg-orange-500 text-white",
    },
    {
      title: "Our Mission",
      description: `To empower individuals and businesses with cutting-edge technology skills 
      and solutions, fostering innovation and digital transformation across various industries.`,
      bgColor: "bg-white text-gray-900",
    },
    {
      title: "Our Vision",
      description: `To be the leading tech hub in Africa and beyond, producing world-class software 
      engineers, developers, and IT professionals while driving business growth through technology.`,
      bgColor: "bg-[#3527b1] text-white",
    },
  ];

  return (
    <section className="py-16 px-5 bg-white">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to OIC Hub</h1>
        <p className="text-lg text-gray-600 mt-3">
          Empowering the next generation of tech innovators.
        </p>
      </div>

      <div className="space-y-10">
        {data.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center justify-between p-8 rounded-lg shadow-lg ${item.bgColor}`}
          >
            <h2 className="text-3xl font-bold mb-4 md:mb-0 md:w-1/3">
              {item.title}
            </h2>
            <p className="text-lg md:w-2/3 justify-normal">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Welcome;
