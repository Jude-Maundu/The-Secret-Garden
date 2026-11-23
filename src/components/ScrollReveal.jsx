import { motion } from "framer-motion";

export default function ScrollReveal({ children, className = "", delay = 0, direction = "up" }) {
  const offsets = { up: [0, 36], down: [0, -36], left: [36, 0], right: [-36, 0] };
  const [x, y] = offsets[direction] || offsets.up;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
