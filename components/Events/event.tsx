import Image from "next/image";
import React from "react";

export default function Event() {
  return (
    <div className='h-96 py-20'>
      <div className='size-full'>
        <div className='w-full h-[600px] relative'>
          {/* Image */}
          <Image
            src='/images/events.jpg'
            alt='events'
            fill
            className='object-cover'
          />

          {/* Overlay */}
          <div className='absolute inset-0 bg-[#3d2412] opacity-70 z-10' />

          {/* Centered Text */}
          <div className='absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6'>
            <h2 className='text-4xl md:text-5xl font-semibold text-white mb-8'>
              Weddings and Events
            </h2>
            <p className='text-white max-w-3xl text-lg md:text-xl'>
              For over a decade, Eternelle Bungalow has been privileged to host
              countless cherished celebrations. From engagement parties filled
              with promises of forever, to weddings that unite not just two
              hearts but entire families. From vow renewals that honor decades
              of love, to birthdays joyfully celebrated year after year —
              Eternelle has been a backdrop for moments that become lifelong
              memories.
            </p>

            <span className='pt-10 text-primary-foreground underline underline-offset-2'>
              View Gallery
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
