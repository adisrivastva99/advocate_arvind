import ConsultationForm from "@/components/ConsultationForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from 'next/link';

export default function BookConsultation() {
  return (
    <div className="min-h-screen flex flex-col pt-[80px] bg-[var(--bg-primary)]">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12 relative flex flex-col items-center">
        
        {/* Responsive Back Button - Aligned with NavBar logo & Headings */}
        <div className="absolute left-4 top-10 md:top-16 z-10">
          <Link href="/" className="group flex items-center text-[var(--text-secondary)] hover:text-white transition-all">
            <div className="w-10 h-10 rounded-full bg-[var(--bg-tertiary)] flex justify-center items-center group-hover:bg-[var(--accent)] group-hover:text-black border border-white/5 shadow-md transition-all">
              <i className="ph-bold ph-arrow-left text-xl"></i>
            </div>
          </Link>
        </div>

        <div className="flex justify-center items-center w-full mt-12 md:mt-0">
          <ConsultationForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
