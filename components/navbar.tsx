"use client";

import React from "react";
import { Menu } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label='Primary'
      className={cn(
        // positioning + layout
        "fixed inset-x-0 top-0 z-50",
        "flex items-center justify-center",
        "h-20",
        // transitions
        "transition-[background-color,backdrop-filter,box-shadow,border-color] duration-300",
        // background states
        scrolled
          ? "bg-foreground/60 backdrop-blur-md  shadow-sm supports-[backdrop-filter]:bg-foreground/60"
          : "bg-transparent"
      )}
    >
      <div className='flex h-full w-full max-w-[1200px] items-center justify-between px-4 md:px-6'>
        <div className='flex-1' />
        <div className='flex-1'>
          <span
            className={cn(
              "block text-center text-2xl font-semibold",
              scrolled ? "text-primary-foreground" : "text-primary-foreground"
            )}
          >
            Eternelle Bungalow
          </span>
        </div>
        <div className='flex flex-1 items-center justify-end gap-3 md:gap-6'>
          <Button
            variant='outline'
            className={cn(
              "transition-colors",
              scrolled
                ? "border-2 border-primary text-foreground hover:bg-primary hover:text-primary-foreground"
                : "border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            )}
          >
            BOOK YOUR STAY
          </Button>
          <Menu
            aria-hidden='true'
            className={cn(
              scrolled ? "text-primary-foreground" : "text-primary-foreground"
            )}
          />
        </div>
      </div>
    </nav>
  );
}
