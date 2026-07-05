import { motion } from "framer-motion";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiAward,
  FiStar,
} from "react-icons/fi";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="hero-kicker">PREMIUM BEAUTY STUDIO</p>
        <h1>
          Reveal Your <br />
          <span>Natural</span> Beauty
        </h1>
        <p className="hero-text">
          Luxury hair, skin and makeup experiences for every occasion.
          Thoughtful artistry, elevated care.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="primary-btn">
            Book Appointment <FiArrowUpRight />
          </a>
          <a href="#services" className="secondary-btn">
            View Services <FiArrowDown />
          </a>
        </div>

        <div className="hero-stats">
          <div><strong>10+</strong><span>Years Experience</span></div>
          <div><strong>5K+</strong><span>Happy Clients</span></div>
          <div><strong>30+</strong><span>Expert Artists</span></div>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
      >
        <div className="rating"><FiStar /> 4.9 Rating</div>
        <img
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85"
          alt="Hair styling"
        />
        <div className="award">
          <FiAward />
          <div><b>Beauty Excellence</b><span>Studio Choice 2026</span></div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;