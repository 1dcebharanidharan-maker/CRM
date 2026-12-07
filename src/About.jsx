import "./About.css";

const products = [
  { id: 1, emoji: "👗", name: "Kurti", price: "₹599", category: "Women", badge: "Trending" },
  { id: 2, emoji: "🥻", name: "Saree", price: "₹999", category: "Women", badge: "New" },
  { id: 3, emoji: "👚", name: "Top", price: "₹499", category: "Women", badge: "" },
  { id: 4, emoji: "👔", name: "Formal Shirt", price: "₹799", category: "Men", badge: "Popular" },
  { id: 5, emoji: "👖", name: "Jeans", price: "₹1199", category: "Men", badge: "" },
  { id: 6, emoji: "👟", name: "Sneakers", price: "₹1499", category: "Footwear", badge: "Hot" },
];

function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <div className="about-hero">
        <h1>🛍️ Sri Fashion Store</h1>
        <p>Your one-stop destination for trendy and affordable fashion</p>
        <div className="about-badges">
          <span>🚚 Free Delivery</span>
          <span>↩️ Easy Returns</span>
          <span>✅ 100% Genuine</span>
        </div>
      </div>

      {/* Stats */}
      <div className="about-stats">
        <div className="stat-card">
          <h3>10K+</h3>
          <p>Happy Customers</p>
        </div>
        <div className="stat-card">
          <h3>500+</h3>
          <p>Products</p>
        </div>
        <div className="stat-card">
          <h3>50+</h3>
          <p>Brands</p>
        </div>
        <div className="stat-card">
          <h3>4.8★</h3>
          <p>Rating</p>
        </div>
      </div>

      {/* Products */}
      <h2 className="section-heading">Featured Products</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            {p.badge && <span className="product-badge">{p.badge}</span>}
            <div className="product-emoji">{p.emoji}</div>
            <h3>{p.name}</h3>
            <p className="product-category">{p.category}</p>
            <p className="product-price">{p.price}</p>
            <button className="btn-cart">🛒 Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
