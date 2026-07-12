import Card from "../components/molecule/card";
import CardData from "../sampleData/cardData";

const WoodsPage = () => {
  return (
    <div className="woods-page-wrapper" style={{ padding: "60px 0 20px 0" }}>
      <div className="section-header">
        <span className="section-tag">Timber Catalogue</span>
        <h2>Explore Premium Timber</h2>
        <p>
          Discover our sustainable selections of fine-grain woods, cured and prepared to highest artisan standards.
        </p>
      </div>

      <div className="container">
        {CardData.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default WoodsPage;