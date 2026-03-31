export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="practice-areas section bg-alt">
      <div className="container">
        <div className="section-header flex-between">
          <div>
            <span className="section-subtitle">PRACTICE AREAS</span>
            <h2 className="section-title">
              Comprehensive Legal Solutions <br />
              Tailored to Your Needs
            </h2>
          </div>
          <a href="#" className="view-all-link">
            View All Services <i className="ph-bold ph-arrow-right"></i>
          </a>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon"><i className="ph ph-handcuffs"></i></div>
            <h3>Criminal Defense</h3>
            <p>Expert representation in bail matters, trials, and appeals. Handling complex criminal proceedings with strategic precision.</p>
            <a href="#" className="learn-more">Learn More <i className="ph-bold ph-arrow-right"></i></a>
          </div>
          
          <div className="service-card">
            <div className="service-icon"><i className="ph ph-buildings"></i></div>
            <h3>Corporate Law</h3>
            <p>Strategic legal counsel for startups and established enterprises. Mergers, Acquisitions, and regulatory compliance.</p>
            <a href="#" className="learn-more">Learn More <i className="ph-bold ph-arrow-right"></i></a>
          </div>

          <div className="service-card">
            <div className="service-icon"><i className="ph ph-users-three"></i></div>
            <h3>Family Disputes</h3>
            <p>Compassionate handling of sensitive matters including divorce, child custody, and matrimonial settlements.</p>
            <a href="#" className="learn-more">Learn More <i className="ph-bold ph-arrow-right"></i></a>
          </div>

          <div className="service-card">
            <div className="service-icon"><i className="ph ph-house-line"></i></div>
            <h3>Property Litigation</h3>
            <p>Resolving land disputes, tenant-landlord conflicts, and real estate litigation with effective strategies.</p>
            <a href="#" className="learn-more">Learn More <i className="ph-bold ph-arrow-right"></i></a>
          </div>

          <div className="service-card">
            <div className="service-icon"><i className="ph ph-file-text"></i></div>
            <h3>Contract Law</h3>
            <p>Drafting, reviewing, and negotiating contracts to protect your interests and minimize future liabilities.</p>
            <a href="#" className="learn-more">Learn More <i className="ph-bold ph-arrow-right"></i></a>
          </div>

          <div className="service-card">
            <div className="service-icon"><i className="ph ph-shield-check"></i></div>
            <h3>Cyber Crime</h3>
            <p>Defense against digital fraud, harassment, and online harassment cases in the evolving digital landscape.</p>
            <a href="#" className="learn-more">Learn More <i className="ph-bold ph-arrow-right"></i></a>
          </div>
        </div>
      </div>
    </section>
  );
}
