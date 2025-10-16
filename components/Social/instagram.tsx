"use client";

import Image from "next/image";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useRef } from "react";

const posts = [
  {
    id: 1,
    src: "/images/instagram_post.jpg",
    href: "https://www.instagram.com/p/CeQzW8yjC4L/?img_index=1",
  },
  {
    id: 2,
    src: "/videos/Video-55.mp4",
    href: "https://www.instagram.com/p/CxqKEgWtD96/",
  },
  {
    id: 3,
    src: "/videos/Video-290.mp4",
    href: "https://www.instagram.com/p/C6N0L-UtuPu/",
  },
  {
    id: 4,
    src: "/videos/Video-439.mp4",
    href: "https://www.instagram.com/p/C2udMPJtKBz/",
  },
  {
    id: 6,
    src: "/videos/Video-843.mp4",
    href: "https://www.instagram.com/p/C5n0TaFNMN1/",
  },
  {
    id: 7,
    src: "/videos/Video-276.mp4",
    href: "https://www.instagram.com/p/C3zCq-9NOhj/",
  },
];

export default function InstagramCarousel() {
  const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: false }));

  return (
    <section className='overflow-clip mx-auto pt-12'>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[plugin.current]}
        onMouseEnter={() => plugin.current?.stop()}
        onMouseLeave={() => plugin.current?.play()}
        className='w-full'
      >
        <CarouselContent>
          {posts.map((post) => {
            const isVideo = post.src.endsWith(".mp4");

            return (
              <CarouselItem
                key={post.id}
                className='basis-1/2 md:basis-1/3 lg:basis-1/4 group'
              >
                <Card className='overflow-hidden relative border-0 shadow-sm rounded-2xl'>
                  <CardContent className='p-0 '>
                    {isVideo ? (
                      <video
                        src={post.src}
                        className='w-full h-96 object-cover'
                        muted
                        loop
                        autoPlay
                        playsInline
                        preload='metadata'
                        // onMouseEnter={(e) => e.currentTarget.play()}
                        // onMouseLeave={(e) => e.currentTarget.pause()}
                      />
                    ) : (
                      <Image
                        src={post.src}
                        alt={`Instagram post ${post.id}`}
                        width={500}
                        height={500}
                        className='object-cover w-full h-96'
                      />
                    )}

                    {/* Hover Overlay */}
                    <Link
                      href={post.href}
                      target='_blank'
                      className='absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity'
                    >
                      <Instagram className='w-10 h-10 text-white' />
                    </Link>
                  </CardContent>
                </Card>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
}
