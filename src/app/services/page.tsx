import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PracticeAreas from "@/components/PracticeAreas";
import CTA from "@/components/CTA";
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col pt-[80px] bg-[var(--bg-primary)]">
      <Navbar />
      <main className="flex-1">
        <div className="py-12 bg-alt">
          <div className="container relative">
            
            {/* Responsive Back Button - Aligned with NavBar logo & Headings */}
            <div className="absolute left-6 top-0 md:top-2 flex items-center z-10">
              <Link href="/" className="group flex items-center text-[var(--text-secondary)] hover:text-white transition-all">
                <div className="w-10 h-10 rounded-full bg-[var(--bg-tertiary)] flex justify-center items-center group-hover:bg-[var(--accent)] group-hover:text-black border border-white/5 shadow-md transition-all">
                  <i className="ph-bold ph-arrow-left text-xl"></i>
                </div>
              </Link>
            </div>
            
            <div className="text-center mt-12 md:mt-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Legal Services</h1>
              <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
                Advocate Arvind Kumar provides specialized legal counsel across multiple domains. Explore our practice areas to see how we can assist you.
              </p>
            </div>
          </div>
        </div>
        
        {/* We can re-use the PracticeAreas component since it maps all services perfectly */}
        <div className="mt-[-100px]">
          <PracticeAreas hideViewAll={true} />
        </div>
        
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
