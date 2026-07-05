import { motion } from "framer-motion";

function Gallery() {
  const images = [
    ["https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=85", "makeup"],
    ["https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=85", "nails"],
    ["https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=85", "hair"],
    ["https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=85", "bridal"],
    ["https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=85", "beauty"],
  ];

  return (
    <section className="section gallery" id="gallery">
      <div className="section-head">
        <p className="eyebrow">OUR PORTFOLIO</p>
        <h2 className="section-title">Beauty in Every Frame</h2>
      </div>

      <div className="gallery-grid">
        {images.map(([src, name], index) => (
          <motion.div
            className={`gallery-item item-${index + 1}`}
            key={name}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <img src={src} alt={name} />
            <span>{name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;