import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateScroll = () => setShowTop(window.scrollY > 520);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const navigate = (id) => {
    window.history.replaceState(null, "", `#${id}`);
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="progress-track" aria-hidden="true">
        <motion.div className="progress-fill" style={{ scaleX, transformOrigin: "0% 50%" }} />
      </div>
      <Navbar onNavigate={navigate} />
      <main><Outlet /></main>
      <AnimatePresence>
        {showTop && (
          <motion.button
            className="back-to-top is-visible"
            type="button"
            aria-label="Back to top"
            onClick={() => navigate("top")}
            initial={{ opacity: 0, y: 14, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.85 }}
            whileHover={{ y: -3, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
