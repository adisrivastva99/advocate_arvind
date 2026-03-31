export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="badge">
            <i className="ph-fill ph-check-circle"></i> Available for New Cases
          </span>
          <h1 className="hero-title">
            Defending Your <br />
            Rights with <br />
            <span className="text-accent">Integrity</span> & <br />
            Precision.
          </h1>
          <p className="hero-subtitle">
            Senior Counsel at the High Court of Delhi with over 15 years of dedicated service. Providing expert legal representation in Criminal Defense, Corporate Litigation, and Civil Disputes.
          </p>
          
          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary">Free Consultation</a>
            <a href="#results" className="btn btn-outline">View Case Results</a>
          </div>
          
          <div className="trust-indicator">
            <div className="avatar-group">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=e6e6e6" alt="Client 1" />
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=c0aede" alt="Client 2" />
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jocelyn&backgroundColor=d1d4f9" alt="Client 3" />
            </div>
            <div className="trust-text">
              <div className="stars">
                <i className="ph-fill ph-star"></i>
                <i className="ph-fill ph-star"></i>
                <i className="ph-fill ph-star"></i>
                <i className="ph-fill ph-star"></i>
                <i className="ph-fill ph-star"></i>
              </div>
              <span>Trusted by 500+ clients</span>
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-bg"></div>
          <img src="/images/advocate_portrait.png" alt="Advocate Arvind Kumar" className="hero-image" />
          
          <div className="floating-badge">
            <div className="badge-icon">
              <i className="ph-fill ph-scales"></i>
            </div>
            <div className="badge-content">
              <strong>Bar Council of India</strong>
              <span>Registered Member</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
