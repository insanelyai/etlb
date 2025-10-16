"use client";

import Image from "next/image";
import AboutImage from "@/public/images/about.jpg";
import { MoveRight } from "lucide-react";

export default function About() {
  return (
    <section className='pt-16'>
      <div className='max-w-[1200px] h-[700px] mx-auto px-4 flex flex-col md:flex-row items-center gap-8'>
        {/* Left image */}
        <div className='relative w-full md:w-1/2 h-full flex-shrink-0 rounded-lg overflow-hidden shadow-lg'>
          <Image
            src={AboutImage}
            alt='Front view of Eternelle Bungalow'
            fill
            className='object-cover'
          />
        </div>

        {/* Right text */}
        <div className='w-full md:w-1/2 flex flex-col justify-end gap-6 h-full'>
          <div className='flex flex-col'>
            <h2 className='text-3xl md:text-4xl font-bold mb-4 text-gray-800'>
              About Us
            </h2>
            <p className='text-gray-700 text-base md:text-lg leading-relaxed'>
              Eternelle Bungalow is a cozy vintage home that carries the charm
              of a bygone era. With plenty of space indoors and wide open
              outdoors, it&apos;s made for bringing people together. Whether
              you&apos;re celebrating a birthday, hosting a family get-together,
              planning a class reunion, or simply enjoying time with friends or
              colleagues, Eternelle is the perfect place to relax, connect, and
              create memories with groups of up to 30-35 people.
            </p>
          </div>
          <span className='flex items-center justify-start gap-2 hover:underline transition-all'>
            Know More <MoveRight />
          </span>
        </div>
      </div>
    </section>
  );
}
