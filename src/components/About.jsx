import { motion } from "framer-motion";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

function About() {
  const points = [
    "Certified and experienced beauty professionals",
    "Premium cruelty-free product selection",
    "Personalized consultation for every client",
    "Private bridal suite available",
  ];

  return (
    <section className="section about" id="about">
      <motion.div
        className="about-image"
        initial={{ opacity: 0, x: -35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <img
          src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85"
          alt="Beauty artist working"
        />
      </motion.div>

      <motion.div
        className="about-content"
        initial={{ opacity: 0, x: 35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="about-kicker">OUR STORY</p>
        <h2>Where Beauty Meets Artistry</h2>
        <p>
          Veloura Beauty Studio was created for people who want to feel
          confident, refreshed and beautifully themselves. Every visit is
          shaped around your style, your comfort and your occasion.
        </p>
        <p>
          From effortless everyday looks to complete bridal transformations,
          our artists combine modern techniques with a calm, luxurious studio
          experience.
        </p>

        <ul>
          {points.map((point) => (
            <li key={point}><FiCheckCircle /> {point}</li>
          ))}
        </ul>

        <a href="#services" className="primary-btn">
          Explore Our Services <FiArrowUpRight />
        </a>
      </motion.div>
    </section>
  );
}

export default About;