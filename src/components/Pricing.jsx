import { FiCheckCircle } from "react-icons/fi";

function Pricing() {
  const packages = [
    {
      name: "Essential",
      price: "₹1,999",
      note: "per session",
      features: ["Haircut & style", "Basic blow-dry", "Eyebrow threading", "Glow facial", "Nail polish"],
    },
    {
      name: "Signature",
      price: "₹5,999",
      note: "per session",
      popular: true,
      features: ["Everything in Essential", "Hair colouring", "Deep conditioning", "Full makeup application", "Gel nails + nail art", "60-min spa ritual"],
    },
    {
      name: "Bridal Luxe",
      price: "₹19,999",
      note: "complete package",
      features: ["Everything in Signature", "Trial makeup session", "Bridal hair styling", "Mehndi / henna art", "Bridal facial & skin prep", "Dedicated bridal artist"],
    },
  ];

  return (
    <section className="section pricing" id="pricing">
      <div className="section-head">
        <p className="eyebrow">TRANSPARENT PRICING</p>
        <h2 className="section-title">Choose Your Package</h2>
      </div>

      <div className="pricing-grid">
        {packages.map((item) => (
          <article className={`price-card ${item.popular ? "popular" : ""}`} key={item.name}>
            {item.popular && <span className="popular-tag">Most Popular</span>}
            <p className="package-name">{item.name}</p>
            <div className="price"><strong>{item.price}</strong><span>{item.note}</span></div>
            <ul>
              {item.features.map((feature) => (
                <li key={feature}><FiCheckCircle /> {feature}</li>
              ))}
            </ul>
            <a href="#contact" className={item.popular ? "gold-btn" : "primary-btn"}>
              Book This Package
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Pricing;