"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonialsData = [
  {
    id: 1,
    text: "Arvind sir is highly knowledgeable. Our ancestral property dispute was stuck in civil court for 15 years. His deep understanding of civil law and brilliant courtroom arguments finally got our family justice. Highly recommended!",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh&backgroundColor=e6e6e6",
    name: "Ramesh Prasad",
    role: "Farmer / Landowner"
  },
  {
    id: 2,
    text: "We were in total panic when a false FIR was filed against my brother. Arvind ji handled the bail matter very quickly. His confidence and reputation in the Motihari court are unmatched. A very honest and straightforward lawyer.",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sunita&backgroundColor=c0aede",
    name: "Sunita Devi",
    role: "Homemaker"
  },
  {
    id: 3,
    text: "Very genuine advocate. I was facing harassment from a fraudulent supplier. Arvind sir gave precise legal advice and his strong legal notice solved the matter without years of court rounds. Best lawyer in East Champaran.",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjay&backgroundColor=d1d4f9",
    name: "Sanjay Gupta",
    role: "Local Business Owner"
  },
  {
    id: 4,
    text: "My son was falsely implicated in a serious criminal case. We lost all hope until we met Advocate Arvind. His deep knowledge of IPC and cross-examination skills in the sessions court brought the truth to light. The court honorably acquitted my son.",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dinesh&backgroundColor=ffe0e0",
    name: "Dinesh Verma",
    role: "Retired Teacher"
  },
  {
    id: 5,
    text: "When our rival family filed a fabricated attempt to murder case against us due to village politics, Arvind sir stood like a rock. He secured anticipatory bail for us from the High Court and systematically dismantled the false evidence.",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mukesh&backgroundColor=fff5cc",
    name: "Mukesh Yadav",
    role: "Local Leader"
  },
  {
    id: 6,
    text: "I lost ₹5 Lakhs to an online phishing scam and the local police were not registering an FIR. Arvind ji guided me legally, helped me file cases through the cyber cell, and persistently followed up. The bank reversed the fraudulent transaction.",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali&backgroundColor=d4f1f9",
    name: "Anjali Kumari",
    role: "IT Professional"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(testimonialsData.length / itemsPerPage);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  const visibleTestimonials = testimonialsData.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  );

  return (
    <section id="testimonials" className="testimonials section bg-alt">
      <div className="container">
        <div className="section-header flex-between">
          <div>
            <span className="section-subtitle">CLIENT STORIES</span>
            <h2 className="section-title">What Our Clients Say</h2>
          </div>
          <div className="carousel-controls">
            <button className="nav-btn prev" aria-label="Previous testimonial" onClick={handlePrev}>
              <i className="ph-bold ph-arrow-left"></i>
            </button>
            <button className="nav-btn next" aria-label="Next testimonial" onClick={handleNext}>
              <i className="ph-bold ph-arrow-right"></i>
            </button>
          </div>
        </div>

        <div style={{ overflow: "hidden", padding: "20px 0" }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: direction * 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="testimonials-grid"
            >
              {visibleTestimonials.map((testimonial) => (
                <div className="testimonial-card" key={testimonial.id}>
                  <div className="stars">
                    <i className="ph-fill ph-star"></i>
                    <i className="ph-fill ph-star"></i>
                    <i className="ph-fill ph-star"></i>
                    <i className="ph-fill ph-star"></i>
                    <i className="ph-fill ph-star"></i>
                  </div>
                  <i className="ph-fill ph-quotes background-quote"></i>
                  <p>&quot;{testimonial.text}&quot;</p>
                  <div className="client-info">
                    <img src={testimonial.avatarUrl} alt={testimonial.name} />
                    <div>
                      <h4>{testimonial.name}</h4>
                      <span>{testimonial.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
