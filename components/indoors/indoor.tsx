"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const sections = [
  {
    title: "The Living Room",
    description:
      "The living room is furnished with timeless pieces that exude grace. The grand room showcases an eclectic collection of art and décor from around the world, each piece adding a unique cultural flavor and celebrating diverse art forms.",
    image: "/images/living.png",
  },
  {
    title: "The Dining Area",
    description:
      "The dining area is equipped with a spacious 10-seater dining table, ideal for accommodating a sizable group of guests. The grand long table is where guests naturally come together — to enjoy hearty meals, exchange stories, and celebrate the simple joy of togetherness.",
    image: "/images/dining.jpeg",
  },
  {
    title: "The Bedrooms",
    description:
      "The five ensuite bedrooms feature a harmonious balance of privacy and togetherness — two on the ground floor and three above, each thoughtfully designed for relaxation.",
    image: "/images/bedroom.jpg",
  },
  {
    title: "Party Hall",
    description:
      "On the first floor, a cozy yet elegant party and entertainment hall complements the inviting living room below. It’s a cheerful, sunlit space for laughter and joyful gatherings.",
    image: "/images/party.png",
  },
];

export default function IndoorRetreats() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState(false);

  // Slideshow effect
  useEffect(() => {
    if (isHovered) return; // pause slideshow when hovered
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sections.length);
    }, 4000); // every 4 seconds
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section className='pt-8 bg-background text-foreground'>
      <div className='max-w-6xl mx-auto px-6'>
        <h2 className='text-3xl md:text-5xl font-semibold text-center mb-18'>
          Indoor Retreats
        </h2>

        <div className='flex flex-col md:flex-row items-start gap-10'>
          {/* Titles */}
          <div className='flex flex-col items-start justify-start space-y-5 w-1/3'>
            {sections.map((section, index) => (
              <p
                key={index}
                className={`text-2xl cursor-pointer ${
                  activeIndex === index ? "font-bold text-[#3d2412]" : ""
                }`}
                onMouseEnter={() => {
                  setActiveIndex(index);
                  setIsHovered(true);
                }}
                onMouseLeave={() => setIsHovered(false)}
              >
                {section.title}
              </p>
            ))}
          </div>

          {/* Right Preview */}
          <div className='flex-1 flex flex-col items-start'>
            <div className='relative w-[400px] h-[400px] mb-4'>
              <Image
                src={sections[activeIndex].image}
                alt={sections[activeIndex].title}
                fill
                className='object-cover rounded-lg transition-all duration-500'
              />
              <p className='text-sm relative top-11/12 left-90'>
                {sections[activeIndex].description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
