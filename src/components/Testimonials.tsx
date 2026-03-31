"use client";

export default function Testimonials() {
  const handlePrev = () => {
    console.log("Slide left");
  };

  const handleNext = () => {
    console.log("Slide right");
  };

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

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">
              <i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i>
            </div>
            <i className="ph-fill ph-quotes background-quote"></i>
            <p>&quot;Advocate Arvind handled my property dispute with incredible professionalism. His understanding of the law and strategy helped us win a case that had been dragging on for years.&quot;</p>
            <div className="client-info">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Karan&backgroundColor=e6e6e6" alt="Karan Singh" />
              <div>
                <h4>Karan Singh</h4>
                <span>Real Estate Developer</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">
              <i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i>
            </div>
            <i className="ph-fill ph-quotes background-quote"></i>
            <p>&quot;When my startup faced legal hurdles, Arvind's team provided swift and effective counsel. They explained everything clearly and protected our intellectual property.&quot;</p>
            <div className="client-info">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Priya&backgroundColor=c0aede" alt="Priya Mehta" />
              <div>
                <h4>Priya Mehta</h4>
                <span>Tech Entrepreneur</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">
              <i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i>
            </div>
            <i className="ph-fill ph-quotes background-quote"></i>
            <p>&quot;A compassionate and fierce advocate. He helped me through a very difficult divorce proceeding, ensuring the best outcome for my children.&quot;</p>
            <div className="client-info">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul&backgroundColor=d1d4f9" alt="Rahul Sharma" />
              <div>
                <h4>Rahul Sharma</h4>
                <span>Business Owner</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
