import { motion } from "framer-motion";

export default function ScrollReveal({ children, className = "", delay = 0, direction = "up", id }) {
  const offsets = { up: [0, 20], down: [0, -20], left: [22, 0], right: [-22, 0] };
  const [x, y] = offsets[direction] || offsets.up;

  return (
    <motion.div
      className={className}
      id={id}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
