import { motion } from "framer-motion";

export default function StatCard({ number, label, text, index = 0 }) {
  return (
    <motion.article
      className="financial-stat"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -3 }}
    >
      <span className="stat-label">{label}</span>
      <strong>{number}</strong>
      {text && <p>{text}</p>}
    </motion.article>
  );
}
