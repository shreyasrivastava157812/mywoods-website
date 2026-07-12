import { FaCalendarCheck } from "react-icons/fa";

function Card({ item }) {
  return (
    <div className="card">
      <div style={{ overflow: "hidden", position: "relative" }}>
        <img src={item.image} alt={item.title} className="card-image" />
      </div>

      <div className="card-content">
        <span className="category">{item.category}</span>

        <h2>{item.title}</h2>

        <p>{item.description}</p>

        <div className="card-footer">
          <h3>{item.price}</h3>
          <button>
            <FaCalendarCheck style={{ marginRight: "6px", verticalAlign: "middle" }} />
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;