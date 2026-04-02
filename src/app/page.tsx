import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import PracticeAreas from "@/components/PracticeAreas";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <PracticeAreas featuredSlugs={['criminal-defense', 'contract-law', 'cyber-crime']} />
        <About />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
