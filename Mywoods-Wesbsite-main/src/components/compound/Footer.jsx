import { Link } from "react-router";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import Logo from "../molecule/Logo";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-logo">
          <Link to="/" style={{ textDecoration: "none", display: "inline-block", marginBottom: "15px" }}>
            <Logo light={true} />
          </Link>
          <p>
            Bringing the rustic beauty and sustainable longevity of natural woodlands into modern living spaces.
          </p>
          <div style={{ display: "flex", gap: "15px", fontSize: "20px", marginTop: "15px" }}>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ color: "rgba(244, 247, 245, 0.6)", transition: "var(--transition)" }} onMouseOver={e => e.target.style.color = "var(--oak-accent)"} onMouseOut={e => e.target.style.color = "rgba(244, 247, 245, 0.6)"}><FaInstagram /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ color: "rgba(244, 247, 245, 0.6)", transition: "var(--transition)" }} onMouseOver={e => e.target.style.color = "var(--oak-accent)"} onMouseOut={e => e.target.style.color = "rgba(244, 247, 245, 0.6)"}><FaFacebook /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ color: "rgba(244, 247, 245, 0.6)", transition: "var(--transition)" }} onMouseOver={e => e.target.style.color = "var(--oak-accent)"} onMouseOut={e => e.target.style.color = "rgba(244, 247, 245, 0.6)"}><FaTwitter /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/woods">Woods Directory</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/cms">Dashboard (CMS)</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p><FaMapMarkerAlt style={{ color: "var(--oak-accent)" }} /> New Delhi, India</p>
          <p><FaEnvelope style={{ color: "var(--oak-accent)" }} /> hello@thecanopyconcept.com</p>
          <p><FaPhone style={{ color: "var(--oak-accent)" }} /> +91 98765 43210</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} The Canopy Concept. All Rights Reserved. Crafted with care for the wilderness.
      </div>
    </footer>
  );
}

export default Footer;