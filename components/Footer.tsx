import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaFacebook, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa6";
import Logo from "../public/logo/logo.png";

const Footer: React.FC = () => {
  return (
    <footer className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 p-10 bg-[#dededf]">
      <div>
        <Image
          src={Logo}
          alt="OIC HUB LOGO"
          className="w-full h-20 object-contain"
        />
      </div>
      <div className="flex flex-col space-y-2">
        <Link href="/" className="hover:text-orange-500">
          Home
        </Link>
        <Link href="/about" className="hover:text-orange-500">
          About
        </Link>
        <Link href="/courses" className="hover:text-orange-500">
          Courses
        </Link>
        <Link href="/contact-us" className="hover:text-orange-500">
          Contact
        </Link>
        <Link href="/services" className="hover:text-orange-500">
          Services
        </Link>
      </div>
      <div className="flex flex-col space-y-2">
        <Link href="/career" className="hover:text-orange-500">
          Career
        </Link>
        <Link href="/hire-us" className="hover:text-orange-500">
          Hire Us
        </Link>
        <Link href="/courses" className="hover:text-orange-500">
          Courses
        </Link>
        <Link href="/contact-us" className="hover:text-orange-500">
          Contact
        </Link>
        <Link href="/faq" className="hover:text-orange-500">
          FAQ
        </Link>
      </div>
      <div>
        <h2 className="font-semibold text-lg mb-2">Visit Our Socials</h2>
        <div className="flex space-x-4 text-2xl">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-500"
          >
            <FaFacebook />
          </a>
          <a
            href="https://wa.me/08102519926"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-500"
          >
            <FaWhatsapp />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-500"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-500"
          >
            <FaTwitter />
          </a>
        </div>
        <p className="my-2">
          2, Adekunle Square, Beside Ebenezer Hotel, Fagbewesa Street, Olaiya,
          Osogbo, Osun state.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
