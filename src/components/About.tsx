export default function About() {
  return (
    <section id="experience" className="about section">
      <div className="container about-grid">
        <div className="about-image-wrapper">
          <img src="/images/legal_books.png" alt="Legal Excellence" className="about-image" />
          <div className="quote-card">
            <i className="ph-fill ph-quotes"></i>
            <p>&quot;Justice delayed is justice denied. My mission is swift and fair resolution.&quot;</p>
            <span>- ARVIND KUMAR</span>
          </div>
        </div>

        <div className="about-content">
          <span className="section-subtitle">ABOUT THE ADVOCATE</span>
          <h2 className="section-title">A Legacy of Legal Excellence & Unwavering Commitment</h2>
          <p>
            Arvind Kumar is a distinguished Senior Advocate practicing at the High Court of Delhi and the Supreme Court of India. With a robust academic background including an LL.M from the National Law University, he brings depth and clarity to every case.
          </p>
          <p>
            Known for his meticulous preparation and commanding courtroom presence, Arvind has successfully represented high-profile corporate clients and individuals in complex litigation matters.
          </p>
          
          <ul className="about-list">
            <li>
              <div className="list-icon"><i className="ph-fill ph-graduation-cap"></i></div>
              <span>LL.M. National Law University</span>
            </li>
            <li>
              <div className="list-icon"><i className="ph-fill ph-certificate"></i></div>
              <span>Bar Council Member since 2008</span>
            </li>
            <li>
              <div className="list-icon"><i className="ph-fill ph-trophy"></i></div>
              <span>Best Criminal Lawyer Award 2022</span>
            </li>
            <li>
              <div className="list-icon"><i className="ph-fill ph-globe-hemisphere-west"></i></div>
              <span>International Arbitration Expert</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
