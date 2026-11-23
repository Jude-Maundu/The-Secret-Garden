import { motion } from "framer-motion";

export default function Button({ children, onClick, href = "#", className = "outline-button" }) {
  return (
    <motion.a
      href={href}
      className={className}
      onClick={onClick}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.a>
  );
}
