import { motion } from "framer-motion";
import { ArrowDown, Sprout } from "lucide-react";

export default function Hero() {
  const exploreProposal = (event) => {
    event.preventDefault();
    window.history.replaceState(null, "", "#concept");
    document.querySelector("#concept")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <div className="hero-image" />
      <div className="hero-shade" />

      <div className="hero-inner">
        <motion.p
          className="hero-location"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          RESTAURANT BUSINESS PROPOSAL <span>·</span> KAREN, NAIROBI
        </motion.p>

        <motion.div
          className="hero-emblem"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          aria-hidden="true"
        >
          <Sprout />
        </motion.div>

        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35 }}
        >
          The Secret Garden
        </motion.h1>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          Where Nature Meets Fine Dining
        </motion.p>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          A proposed garden restaurant bringing together quality food, a
          relaxing outdoor setting, interactive cooking and memorable events.
        </motion.p>

        <motion.a
          className="hero-cta"
          href="#concept"
          onClick={exploreProposal}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          whileHover={{ y: -3, backgroundColor: "rgba(255,255,255,.16)" }}
          whileTap={{ scale: 0.98 }}
        >
          Explore Our Proposal <ArrowDown size={16} />
        </motion.a>

        <div className="hero-note hero-note-left">
          <span>01 / THE SETTING</span>
          <strong>A quieter kind<br />of dining.</strong>
        </div>
        <div className="hero-note hero-note-right">
          <span>02 / THE EXPERIENCE</span>
          <strong>Fresh · Local<br />Memorable</strong>
        </div>
      </div>

      <div className="hero-bottom-line">
        <span>GARDEN-TO-TABLE DINING</span>
        <span>QUALITY · NATURE · HOSPITALITY</span>
        <span>NAIROBI, KENYA</span>
      </div>
    </section>
  );
}
