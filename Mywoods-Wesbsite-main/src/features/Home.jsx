import { Link } from "react-router";
import { FaLeaf, FaAward, FaSeedling, FaChevronRight } from "react-icons/fa";

const HomeDetail = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tagline">Welcome to The Canopy Concept</span>
          <h1>Touch the Soul of the <span>Forest</span></h1>
          <p className="hero-subtitle">
            Explore our curated selection of premium, sustainably sourced wood species and immersive wilderness experiences designed for the nature enthusiast.
          </p>
          <div className="hero-buttons">
            <Link to="/woods" className="btn hero-btn-primary">
              Explore Our Woods
            </Link>
            <Link to="/about" className="btn hero-btn-secondary">
              Our Legacy
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy / Features Section */}
      <section className="features-section">
        <div className="section-header">
          <span className="section-tag">Our Core Values</span>
          <h2>Why Choose The Canopy Concept?</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "1rem" }}>
            We bridge the gap between human comfort and environmental preservation, ensuring that every grain of wood tells a story of care and renewal.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <FaSeedling />
            </div>
            <h3>Sustainably Cultivated</h3>
            <p>
              Every tree harvested is matched by planting three more, preserving the biodiversity and balance of our local forest eco-reserves.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <FaLeaf />
            </div>
            <h3>Artisanal Grade</h3>
            <p>
              Selected and treated by master craftsmen, our wood retains its natural texture, durability, and rich coloration for generations.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <FaAward />
            </div>
            <h3>Eco Certification</h3>
            <p>
              Proudly certified by the Global Forestry Stewardship Alliance, assuring 100% compliance with ethical trade and labor standards.
            </p>
          </div>
        </div>
      </section>

      {/* Large Banner Call-to-Action */}
      <section className="cta-banner">
        <h2>Preserving Nature's Legacy</h2>
        <p>
          Join us in our mission to protect and cultivate green environments. Every purchase supports woodland preservation and environmental advocacy.
        </p>
        <Link to="/contact">
          <button className="btn" style={{ background: "var(--oak-accent)", color: "var(--forest-dark) !important" }}>
            Get in Touch <FaChevronRight style={{ marginLeft: "6px", fontSize: "12px", verticalAlign: "middle" }} />
          </button>
        </Link>
      </section>
    </>
  );
};

export default HomeDetail;