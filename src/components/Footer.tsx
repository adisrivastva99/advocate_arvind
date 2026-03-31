export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#" className="logo">
            <i className="ph-fill ph-scales"></i>
            <div>
              <h2>Advocate Arvind</h2>
              <span>Senior Counsel</span>
            </div>
          </a>
          <p>Providing expert legal representation with a focus on integrity and results.</p>
          <div className="social-links">
            <a href="#" aria-label="LinkedIn"><i className="ph-fill ph-linkedin-logo"></i></a>
            <a href="#" aria-label="Twitter"><i className="ph-fill ph-twitter-logo"></i></a>
            <a href="#" aria-label="Facebook"><i className="ph-fill ph-facebook-logo"></i></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#practice-areas">Practice Areas</a></li>
            <li><a href="#experience">Attorney Profile</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>Practice Areas</h3>
          <ul>
            <li><a href="#">Criminal Defense</a></li>
            <li><a href="#">Corporate Law</a></li>
            <li><a href="#">Family Disputes</a></li>
            <li><a href="#">Property Litigation</a></li>
            <li><a href="#">Cyber Crime</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <ul>
            <li>
              <i className="ph-fill ph-map-pin"></i>
              <span>Chamber No. 104, Delhi High Court,<br />New Delhi, Delhi 110003</span>
            </li>
            <li>
              <i className="ph-fill ph-phone"></i>
              <span>+91 98765 43210</span>
            </li>
            <li>
              <i className="ph-fill ph-envelope"></i>
              <span>contact@advocatearvind.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container flex-between">
          <p>&copy; 2026 Advocate Arvind Kumar. All rights reserved.</p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
