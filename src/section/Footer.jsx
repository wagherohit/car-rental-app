import React from "react";

const Footer = () => {
  return (
    <footer className="footer pt-5 pb-3">
      <div className="container">
        <div className="row gy-4">
          {/* Logo / About */}
          <div className="col-md-4">
            <h1 className="fw-bold m-0 mb-3" style={{ fontSize: "28px" }}>
          <span>R</span>
          <span style={{ color: "#8DA493" }}>E</span>
          <span>N</span>
          <span style={{ color: "#8DA493" }}>T</span>
        </h1>
            <p className="small ">
              Drive your dream car at affordable prices. Reliable, safe, and
              always available for your journey.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="/Model" className="footer-link">Model</a></li>
              <li><a href="/service" className="footer-link">Service</a></li>
              <li><a href="/contact" className="footer-link">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4">
            <h5 className="fw-bold">Contact Us</h5>
            <p className="mb-1">📍 Pune, India</p>
            <p className="mb-1">📞 +91 98765 43210</p>
            <p>✉️ support@carrent.com</p>
          </div>
        </div>

        <hr className="my-4 border-light" />

        {/* Bottom Bar */}
        <div className="d-flex justify-content-between align-items-center flex-column flex-md-row">
          <p className="mb-0 small">© {new Date().getFullYear()} CarRent. All rights reserved.</p>
          <div>
            <a href="#" className="footer-social me-3">🌐</a>
            <a href="#" className="footer-social me-3">🐦</a>
            <a href="#" className="footer-social">📘</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
