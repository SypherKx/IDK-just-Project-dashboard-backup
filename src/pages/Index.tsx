import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { Portfolio } from "@/components/Portfolio";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Marquee } from "@/components/Marquee";
import { Contact } from "@/components/Contact";

const Index = () => {
  return (
    <main className="bg-background min-h-screen">
      <Nav />
      <Hero />
      <Mission />
      <Portfolio />
      <Services />
      <About />
      <Marquee />
      <Contact />
    </main>
  );
};

export default Index;
