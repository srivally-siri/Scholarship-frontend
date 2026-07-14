import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>ScholarEase</h2>
          <p>
            AI Powered Smart Scholarship Discovery System that helps students
            find the best scholarships.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Scholarships</li>
            <li>Dashboard</li>
            <li>Profile</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>Email : support@scholarease.com</p>
          <p>Phone : +91 9876543210</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 ScholarEase. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;