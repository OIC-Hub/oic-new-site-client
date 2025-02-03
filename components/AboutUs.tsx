import Image from "next/image";
import AboutImage from "@/public/images/banners/oichubabout.jpg";

const AboutUs = () => {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-6 md:px-12 lg:px-24">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative group">
          <Image
            src={AboutImage}
            alt="OIC Hub Coding School"
            className="rounded-2xl shadow-2xl w-full h-auto transition-transform duration-300 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-[#3527b1] opacity-20 rounded-2xl group-hover:opacity-0 transition-opacity duration-300"></div>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#261e7d] mb-6 leading-tight tracking-tight">
            At OIC Hub, We Empower You with Cutting-Edge IT Training & Software
            Solutions
          </h2>
          <div className="space-y-4 mb-6">
            <p className="text-gray-600 leading-relaxed font-medium">
              OIC Hub is a top IT consulting and software development company,
              offering the best coding school in Osogbo, Osun State, Nigeria,
              with an additional presence in Luton, UK. We provide businesses
              and individuals with high-quality software development and web
              design solutions.
            </p>
            <p className="text-gray-600 leading-relaxed font-medium">
              Our IT coding school equips students with highly sought-after
              skills, including frontend and backend web development, full-stack
              development, mobile app development, data analysis, desktop
              application development, cloud computing, and software
              engineering. We also introduce young learners to programming
              through our engaging Children's Coding Camp.
            </p>
            <p className="text-gray-600 leading-relaxed font-medium">
              For those interested in non-coding tech skills, we provide
              training in UI/UX design, digital marketing, and web design
              without coding. Whether you're a business in need of top-tier
              software solutions or an aspiring tech professional looking to
              build a solid career, OIC Hub is your go-to IT training centre in
              Osogbo, Nigeria. Plus, our students enjoy a 24/7 power supply for
              uninterrupted learning.
            </p>
          </div>
          <a
            href="/contact-us"
            className="inline-block px-8 py-4 bg-[#3527b1] text-white font-bold rounded-xl shadow-xl 
            hover:bg-[#261e7d] hover:shadow-2xl 
            transition-all duration-300 
            transform hover:-translate-y-1 
            focus:outline-none focus:ring-2 focus:ring-[#261e7d] focus:ring-offset-2"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
