import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

function Testimonials() {
  const reviews = [
    ["Ananya R.", "My bridal look was elegant, soft and exactly what I imagined. The whole experience felt calm and premium."],
    ["Meera S.", "The artists listen carefully and always make me feel comfortable. My hair colour turned out beautiful."],
    ["Priya K.", "From the warm welcome to the final look, every detail was perfect. Veloura is now my go-to beauty studio."],
  ];

  return (
    <section className="section testimonials" id="testimonials">
      <div className="section-head">
        <p className="eyebrow">CLIENT LOVE</p>
        <h2 className="section-title">Words From Our Clients</h2>
      </div>

      <div className="testimonial-grid">
        {reviews.map(([name, review], index) => (
          <motion.article
            className="testimonial-card"
            key={name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="stars">{[1, 2, 3, 4, 5].map((star) => <FiStar key={star} />)}</div>
            <p>“{review}”</p>
            <b>{name}</b>
            <span>Veloura Client</span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;