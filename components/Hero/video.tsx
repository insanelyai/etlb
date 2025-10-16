import { Play } from "lucide-react";

export default function HeroVideo() {
  return (
    <section
      aria-label='Hero'
      className='relative w-full h-[90svh] min-h-[700px] overflow-hidden'
    >
      {/* Background local video */}
      <video
        className='absolute inset-0 z-0 h-full w-full object-cover motion-reduce:hidden'
        src='/videos/eternelle-bungalow.mp4'
        poster='/placeholder.jpg'
        preload='metadata'
        autoPlay
        muted
        loop
        playsInline
        aria-hidden='true'
        tabIndex={-1}
      />

      {/* Motion-reduce fallback image for accessibility */}
      <div
        className='absolute inset-0 z-0 hidden bg-cover bg-center motion-reduce:block'
        style={{ backgroundImage: "url('/placeholder.jpg')" }}
        aria-hidden='true'
      />

      {/* Gradient overlay */}
      <div
        className='absolute inset-0 z-10 pointer-events-none'
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.3), rgba(0,0,0,0.1))",
        }}
      />

      {/* Content overlay */}
      <div className='relative z-20 flex h-full flex-col items-center justify-center px-6 text-center'>
        <div className='mx-auto max-w-3xl'>
          <h1 className='text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl'>
            Gather, Relax, Repeat at Eternelle Bungalow: Your Spacious Lonavala
            Sanctuary!
          </h1>
          <p className='mt-4 text-base leading-relaxed text-primary-foreground/85 md:text-lg'>
            Escape to the hills with roomy interiors, private lawns, and
            everything you need to unwind with family and friends.
          </p>

          <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
            <a
              href='#booking'
              className='inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
            >
              Book your stay
            </a>
            <a
              href='/videos/eternelle-bungalow.mp4'
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center justify-center rounded-md border border-border bg-background/70 px-5 py-3 text-sm font-medium text-foreground shadow backdrop-blur hover:bg-background/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40'
            >
              <Play className='mr-2 h-4 w-4' aria-hidden='true' />
              Watch a quick tour
            </a>
          </div>
        </div>

        <div
          className='absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-primary-foreground/20 px-3 py-1 text-xs text-primary-foreground/70'
          aria-hidden='true'
        >
          Scroll
        </div>
      </div>
    </section>
  );
}
