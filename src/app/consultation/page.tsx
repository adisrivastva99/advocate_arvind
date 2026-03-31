import ConsultationForm from "@/components/ConsultationForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BookConsultation() {
  return (
    <div className="min-h-screen flex flex-col pt-[80px] bg-[var(--bg-primary)]">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12 flex justify-center items-center">
        <ConsultationForm />
      </main>
      <Footer />
    </div>
  );
}
