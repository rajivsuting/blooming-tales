import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Signature from "@/components/Signature";
import Experience from "@/components/Experience";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import { WaveDivider } from "@/components/Decor";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Menu />

        {/* cream → orange */}
        <WaveDivider className="bg-cream-paper" color="#ed7328" />
        <Signature />
        {/* orange → cream */}
        <WaveDivider className="bg-burnt-orange" color="#fbf9f6" />

        <Experience />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
