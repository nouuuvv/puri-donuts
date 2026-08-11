import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { VideoProfile } from "@/components/home/VideoProfile";
import { OurClassics } from "@/components/home/OurClassics";
import { WhyPuri } from "@/components/home/WhyPuri";
import { Moments } from "@/components/home/Moments";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow overflow-x-hidden">
        <Hero />
        <About />
        <VideoProfile />
        <OurClassics />
        <WhyPuri />
        <Moments />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
