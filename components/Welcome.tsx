import React from "react";

const Welcome: React.FC = () => {
  const data = [
    {
      title: "The History of OIC Hub",
      description: `OIC Hub was established with a vision to bridge the gap between technology education and real-world applications. Founded in 2019, the hub started as a small initiative to equip young minds and professionals with in-demand tech skills. Over the years, it has grown into a leading IT training center and software development company, serving individuals and businesses in Osogbo, Osun State, Nigeria, and Luton, UK. Recognizing the need for hands-on, industry-focused training, OIC Hub introduced a structured learning system that combines theory with practical projects, ensuring students gain job-ready skills.`,
    },
    {
      title: "The Founder",
      description: `OIC Hub was founded by Omolewu Sunday Opeyemi, a visionary tech expert and entrepreneur passionate about building the next generation of software engineers, developers, and IT professionals. With extensive experience in software development, IT consulting, and digital transformation, the founder's mission is to create a platform where learning meets innovation.`,
    },
  ];

  return (
    <section className="py-16 px-10 bg-gray-100">
      <div className="text-center mb-12">
        <h1 className="text-4xl  font-bold text-gray-800 mb-4">
          Welcome to OIC Hub
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Empowering the next generation of tech innovators.
        </p>
      </div>
      <div className="flex flex-col md:flex-row gap-8 max-w-7xl mx-auto">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col bg-white text-black p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 w-full"
          >
            <h2 className="text-2xl font-semibold mb-4">{item.title}</h2>
            <p className="text-gray-700 leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Welcome;
