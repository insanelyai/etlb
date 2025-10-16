import About from "@/components/About/about";
import Event from "@/components/Events/event";
import Hero from "@/components/Hero/hero";
import IndoorRetreats from "@/components/indoors/indoor";
import Services from "@/components/Services/services";
import InstagramCarousel from "@/components/Social/instagram";

export default function Home() {
  return (
    <main className='space-y-10'>
      <Hero />
      <About />
      <InstagramCarousel />
      <IndoorRetreats />
      <Event />
      <Services />
    </main>
  );
}
