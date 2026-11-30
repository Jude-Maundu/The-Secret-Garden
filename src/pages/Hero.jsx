import { motion } from "framer-motion";
import { ArrowDown, Sprout } from "lucide-react";
import PresenterAvatar from "../components/PresenterAvatar";
import { team } from "../data/teamData";

export default function Hero() {
  const vanessa = team[0];

  const exploreProposal = (event) => {
    event.preventDefault();
    window.history.replaceState(null, "", "#general-management");
    document.querySelector("#general-management")?.scrollIntoView({ behavior: "smooth" });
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
          PROPOSED LOCATION <span>·</span> KAREN, NAIROBI, KENYA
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
          className="hero-subtagline"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.62 }}
        >
          A Garden Dining &amp; Event Experience
        </motion.p>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          Welcome to The Secret Garden, where exceptional food, nature and
          hospitality come together to create memorable dining experiences built
          around fresh ingredients, outdoor dining and interactive cooking.
        </motion.p>

        <motion.a
          className="hero-cta"
          href="#general-management"
          onClick={exploreProposal}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          whileHover={{ y: -3, backgroundColor: "rgba(255,255,255,.16)" }}
          whileTap={{ scale: 0.98 }}
        >
          Begin Presentation{" "}
          <motion.span
            style={{ display: "inline-flex" }}
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} />
          </motion.span>
        </motion.a>

        <motion.div
          className="hero-presenter"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <PresenterAvatar
            name={vanessa.name}
            photo={vanessa.photo}
            className="hero-presenter-photo"
          />
          <span className="hero-presenter-copy">
            <span>Business Proposal · Presented by</span>
            <strong>{vanessa.name}</strong>
            <small>{vanessa.role}</small>
          </span>
        </motion.div>

        <motion.div
          className="hero-note hero-note-left"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>01 / THE SETTING</span>
          <strong>A quieter kind<br />of dining.</strong>
        </motion.div>
        <motion.div
          className="hero-note hero-note-right"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>02 / THE EXPERIENCE</span>
          <strong>Fresh · Local<br />Memorable</strong>
        </motion.div>
      </div>

      <div className="hero-bottom-line">
        <span>GARDEN-TO-TABLE DINING</span>
        <span>QUALITY · NATURE · HOSPITALITY</span>
        <span>KAREN, NAIROBI</span>
      </div>
    </section>
  );
}
