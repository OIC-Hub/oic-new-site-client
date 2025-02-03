import Image from "next/image";
import AboutImage from "@/public/images/banners/oichubabout.jpg";

const AboutUs = () => {
  return (
    <section className="bg-gray-100 py-16 px-6 md:px-12 lg:px-24 mt-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <Image
            src={AboutImage}
            alt="OIC Hub Coding School"
            className="rounded-lg shadow-lg w-full h-auto"
          />
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#3527b1] mb-6">
            At OIC Hub, We Empower You with Cutting-Edge IT Training & Software
            Solutions
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            OIC Hub is a top IT consulting and software development company,
            offering the best coding school in Osogbo, Osun State, Nigeria, with
            an additional presence in Luton, UK. We provide businesses and
            individuals with high-quality software development and web design
            solutions.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Our IT coding school equips students with highly sought-after
            skills, including frontend and backend web development, full-stack
            development, mobile app development, data analysis, desktop
            application development, cloud computing, and software engineering.
            We also introduce young learners to programming through our engaging
            Children's Coding Camp.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            For those interested in non-coding tech skills, we provide training
            in UI/UX design, digital marketing, and web design without coding.
            Whether you're a business in need of top-tier software solutions or
            an aspiring tech professional looking to build a solid career, OIC
            Hub is your go-to IT training centre in Osogbo, Nigeria. Plus, our
            students enjoy a 24/7 power supply for uninterrupted learning.
          </p>
          <a
            href="/contact-us"
            className="px-6 py-3 bg-[#3527b1] text-white font-semibold rounded-lg shadow-lg hover:bg-[#261e7d] transition-all"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
