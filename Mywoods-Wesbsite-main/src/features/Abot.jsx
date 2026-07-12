import { Link } from "react-router";

export default function AboutDeatil() {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800"
            alt="Forest Stewardship"
          />
        </div>

        <div className="about-content">
          <span className="about-tag">Our Heritage</span>

          <h1>Cultivating Nature's Masterpiece</h1>

          <p>
            At The Canopy Concept, we believe in the timeless harmony between nature's architecture and human craftsmanship. For over half a decade, our foresters and wood artisans have curated the finest timber specimens, balancing commercial utility with a deep commitment to forest restoration and ecological stewardship.
          </p>

          <div className="about-stats">
            <div className="stat">
              <h2>150+</h2>
              <p>Woodland Projects</p>
            </div>

            <div className="stat">
              <h2>80+</h2>
              <p>Sustainable Partners</p>
            </div>

            <div className="stat">
              <h2>5+</h2>
              <p>Years Stewardship</p>
            </div>
          </div>

          <Link to="/woods">
            <button>Browse Collections</button>
          </Link>
        </div>
      </div>
    </section>
  );
}