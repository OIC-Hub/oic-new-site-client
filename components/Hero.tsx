import Image from "next/image";
import React from "react";
import Link from "next/link";

type HeroProps = {
  title: string;
  description: string;
  imageSrc: string;
  buttonText?: string;
  buttonLink?: string;
};

const Hero: React.FC<HeroProps> = ({
  title,
  description,
  imageSrc,
  buttonText,
  buttonLink,
}) => {
  return (
    <div className="relative w-full h-[400px] md:h-[500px] mt-36 md:mt-0">
      <Image
        src={imageSrc}
        alt="Hero Image"
        className="w-full h-full object-cover"
        priority
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/80"></div>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-white/90 italic leading-relaxed max-w-2xl">
          {description}
        </p>
        {buttonText && buttonLink && (
          <button className="mt-6 px-6 py-3 bg-orange-500 text-white text-lg font-medium rounded-lg shadow-lg hover:bg-orange-600 transition duration-300">
            <Link href={buttonLink}>{buttonText}</Link>
          </button>
        )}
      </div>
    </div>
  );
};

export default Hero;
