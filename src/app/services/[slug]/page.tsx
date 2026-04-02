import { notFound } from "next/navigation";
import { services } from "@/data/services";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params for all services so Next.js can prerender them
export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col pt-[80px] bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      
      <main className="flex-1">
        {/* Service Hero Section */}
        <section className="py-16 md:py-24 bg-alt border-b border-[rgba(255,255,255,0.05)] relative">
          <div className="container relative">
            
            {/* Responsive Back Button - Aligned with NavBar logo */}
            <div className="absolute left-6 top-0 md:top-2 flex items-center z-10">
              <Link href="/services" className="group flex items-center text-[var(--text-secondary)] hover:text-white transition-all">
                <div className="w-10 h-10 rounded-full bg-[var(--bg-tertiary)] flex justify-center items-center group-hover:bg-[var(--accent)] group-hover:text-black border border-white/5 shadow-md transition-all">
                  <i className="ph-bold ph-arrow-left text-xl"></i>
                </div>
              </Link>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mt-12 md:mt-0 md:ml-16 lg:ml-20">
              <div className="w-20 h-20 rounded-2xl bg-[#00E5FF]/10 flex items-center justify-center shrink-0">
                <i className={`ph ${service.icon} text-4xl text-[#00E5FF]`}></i>
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
                <p className="text-xl text-[var(--text-secondary)] max-w-3xl">
                  {service.shortDesc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Details Section */}
        <section className="py-16 md:py-24">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold mb-6">Overview</h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-12">
              {service.longDesc}
            </p>

            <h3 className="text-2xl font-bold mb-6">Core Areas of Expertise</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-16">
              {service.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-[var(--bg-secondary)] border border-[rgba(255,255,255,0.05)]">
                  <i className="ph-fill ph-check-circle text-[#00E5FF] text-xl shrink-0 mt-0.5"></i>
                  <span className="text-[var(--text-secondary)]">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Action Card */}
            <div className="bg-alt p-8 md:p-12 rounded-3xl border border-[#00E5FF]/20 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#00E5FF]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              
              <h3 className="text-2xl font-bold mb-4 relative z-10">Need Assistance with {service.title}?</h3>
              <p className="text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto relative z-10">
                Schedule a professional consultation to discuss the intricacies of your specific legal scenario. We ensure confidentiality and dedicated advocacy.
              </p>
              
              <div className="flex justify-center gap-4 relative z-10">
                <Link href="/consultation" className="btn btn-primary">
                  Book a Consultation
                </Link>
                <Link href="/services" className="btn btn-outline">
                  View Other Services
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
