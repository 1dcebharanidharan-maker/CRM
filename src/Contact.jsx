import "./Contact.css";

const menu = [
  { id: 1, emoji: "🍔", name: "Burger", desc: "Juicy grilled patty with fresh veggies", price: "₹149", tag: "Bestseller" },
  { id: 2, emoji: "🍕", name: "Pizza", desc: "Loaded with cheese and toppings", price: "₹299", tag: "Popular" },
  { id: 3, emoji: "🍛", name: "Biryani", desc: "Fragrant basmati with tender chicken", price: "₹199", tag: "Spicy" },
  { id: 4, emoji: "🌮", name: "Tacos", desc: "Crunchy shell with salsa & sour cream", price: "₹129", tag: "" },
  { id: 5, emoji: "🍜", name: "Noodles", desc: "Stir-fried hakka noodles", price: "₹149", tag: "" },
  { id: 6, emoji: "🧁", name: "Cupcake", desc: "Vanilla frosted mini cake", price: "₹89", tag: "Sweet" },
];

function Contact() {
  return (
    <div className="contact-page">
      {/* Hero */}
      <div className="food-hero">
        <h1>🍔 Sri Food Restaurant</h1>
        <p>Delicious food delivered to your door — fast, fresh & affordable</p>
        <div className="food-info">
          <span>⏱ 30 min delivery</span>
          <span>🌟 4.9 rated</span>
          <span>📞 1800-FOOD-SRI</span>
        </div>
      </div>

      {/* Menu */}
      <h2 className="section-heading">Our Menu</h2>
      <div className="menu-grid">
        {menu.map((item) => (
          <div className="menu-card" key={item.id}>
            {item.tag && <span className="menu-tag">{item.tag}</span>}
            <div className="menu-emoji">{item.emoji}</div>
            <h3>{item.name}</h3>
            <p className="menu-desc">{item.desc}</p>
            <div className="menu-footer">
              <span className="menu-price">{item.price}</span>
              <button className="btn-order">Order</button>
            </div>
          </div>
        ))}
      </div>

      {/* Contact Info */}
      <div className="contact-info">
        <h2>📍 Find Us</h2>
        <div className="contact-cards">
          <div className="contact-card">
            <span>📍</span>
            <div>
              <strong>Address</strong>
              <p>12, Anna Nagar, Chennai - 600040</p>
            </div>
          </div>
          <div className="contact-card">
            <span>🕐</span>
            <div>
              <strong>Timings</strong>
              <p>Mon – Sun: 10 AM – 11 PM</p>
            </div>
          </div>
          <div className="contact-card">
            <span>📞</span>
            <div>
              <strong>Call Us</strong>
              <p>+91 98765 43210</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
