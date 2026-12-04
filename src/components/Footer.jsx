import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function SocialIcon({ path }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {path}
    </svg>
  );
}

export default function Footer() {
  const scrollToSection = (event, id) => {
    event.preventDefault();
    window.history.replaceState(null, "", `#${id}`);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="site-footer" id="conclusion">
      <motion.div
        className="site-footer-card"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="site-footer-hero">
          <img
            className="site-footer-mark"
            src="/images/brand/secret-garden-logo-mark.png"
            alt="The Secret Garden — Garden Restaurant"
          />
          <h2>A Taste of Nature. An Experience to Remember.</h2>
          <p className="site-footer-lead">
            Discover thoughtfully prepared cuisine, beautiful surroundings and
            memorable dining experiences at The Secret Garden.
          </p>
          <motion.a
            href="#concept"
            className="site-footer-cta"
            onClick={(event) => scrollToSection(event, "concept")}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Our Restaurant <ArrowRight size={15} />
          </motion.a>
        </div>

        <div className="site-footer-divider" />

        <div className="site-footer-columns">
          <div>
            <h3>Explore</h3>
            <ul>
              <li>
                <a href="#concept" onClick={(event) => scrollToSection(event, "concept")}>
                  Our Story
                </a>
              </li>
              <li>
                <a href="#menu" onClick={(event) => scrollToSection(event, "menu")}>
                  Our Menu
                </a>
              </li>
              <li>
                <a href="#experience" onClick={(event) => scrollToSection(event, "experience")}>
                  Our Experiences
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3>Connect With Us</h3>
            <ul>
              <li>
                <a
                  href="https://wa.me/254708748966"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contact - +254 708 748 966
                </a>
              </li>
              <li>Location · Karen, Nairobi</li>
              <li>Opening Hours · 5:00 a.m. – 10:00 p.m.</li>
            </ul>
          </div>

          <div className="site-footer-socials">
            <h3>Socials</h3>
            <div className="social-slots" aria-label="Social media links">
              <a
                className="social-slot"
                href="https://www.instagram.com/the_.secret._.garden"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <SocialIcon
                  path={
                    <>
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </>
                  }
                />
                <span>Instagram</span>
              </a>

              <a
                className="social-slot"
                href="https://www.tiktok.com/@the.secret._garden"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
              >
                <SocialIcon
                  path={<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />}
                />
                <span>TikTok</span>
              </a>

              <a
                className="social-slot"
                href="https://wa.me/254708748966"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <SocialIcon
                  path={
                    <>
                      <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-5.4A8.4 8.4 0 1 1 21 11.5z" />
                      <path d="M8.5 9.5c.5 2.5 2.5 4.5 5 5" />
                      <path d="M13 14.5l1.5-1 2 1" />
                    </>
                  }
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer-divider" />

        <p className="site-footer-copy">
          © 2026 THE SECRET GARDEN · DINING &amp; EXPERIENCES
        </p>
      </motion.div>
    </footer>
  );
}