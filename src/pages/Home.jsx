import { useEffect } from "react";
import { motion } from "framer-motion";
import { Sprout } from "lucide-react";
import Footer from "../components/Footer";
import Hero from "./Hero";
import Concept from "./Concept";
import Experience from "./Experience";
import Menu from "./Menu";
import Finance from "./Finance";
import Marketing from "./Marketing";

export default function Home() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      window.setTimeout(() => {
        document.querySelector(`#${hash}`)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, []);

  return (
    <>
      <Hero />
      <Concept />
      <Experience />
      <Menu />
      <Marketing />
      <Finance />

      <section className="closing-section" id="conclusion">
        <motion.div className="closing-content" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.8 }}>
          <Sprout className="closing-mark" aria-hidden="true" />
          <p className="closing-kicker">WHERE NATURE MEETS FINE DINING</p>
          <h2>Thank You</h2>
          <p>We welcome your questions and feedback.</p>
          <a
            href="#concept"
            className="closing-button"
            onClick={() => {
              window.history.replaceState(null, "", "#concept");
            }}
          >
            Back to beginning <span aria-hidden="true">↑</span>
          </a>
          <Footer />
        </motion.div>
      </section>
    </>
  );
}
