import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiHeart,
  FiScissors,
  FiShield,
  FiStar,
  FiSun,
  FiZap,
} from "react-icons/fi";

function Services() {
  const services = [
    [FiScissors, "Hair Styling", "Precision cuts, blowouts and styling designed for your everyday confidence.", "From ₹1,500"],
    [FiZap, "Bridal Makeup", "Radiant, camera-ready bridal looks tailored to your features and celebration.", "From ₹8,000"],
    [FiHeart, "Facial & Skin Care", "Restorative facials and advanced skin rituals with premium products.", "From ₹2,500"],
    [FiStar, "Nail Art", "Elegant manicures, gel finishes and creative nail designs for every mood.", "From ₹900"],
    [FiSun, "Hair Colour", "Balayage, highlights and rich colour transformations with healthy shine.", "From ₹3,500"],
    [FiShield, "Spa Rituals", "Relaxing treatments that restore softness, glow and calm.", "From ₹2,000"],
  ];

  return (
    <section className="section services" id="services">
      <div className="section-head">
        <p className="eyebrow">WHAT WE OFFER</p>
        <h2 className="section-title">Our Signature Services</h2>
        <p className="section-subtitle">
          Every service is a ritual of care, crafted with expertise, premium products and attention to detail.
        </p>
      </div>

      <div className="service-grid">
        {services.map(([Icon, title, text, price], index) => (
          <motion.article
            className="service-card"
            key={title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            <div className="service-icon"><Icon /></div>
            <h3>{title}</h3>
            <p>{text}</p>
            <div className="service-bottom">
              <b>{price}</b>
              <FiArrowUpRight />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Services;