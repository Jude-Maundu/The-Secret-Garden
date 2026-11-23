import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import { conceptHighlights, coreValues } from "../data/restaurantData";

export default function Concept() {
  return (
    <>
      <section className="proposal-intro" id="concept">
        <div className="section-shell">
          <p className="section-eyebrow">THE SECRET GARDEN · KAREN, NAIROBI</p>
          <h1>More than a place to eat.</h1>
          <p className="proposal-lead">
            The Secret Garden is a proposed garden restaurant in Karen, bringing
            together quality dining, outdoor living and memorable food
            experiences.
          </p>
          <ScrollReveal className="concept-highlights">
            {conceptHighlights.map(({ title, text }) => (
              <motion.article key={title} whileHover={{ y: -3 }}>
                <span className="card-sprig" aria-hidden="true">✳</span>
                <h2>{title}</h2>
                <p>{text}</p>
              </motion.article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section className="proposal-section concept-principles">
        <div className="section-shell">
          <div className="vision-mission-grid">
            <ScrollReveal className="principle-card">
              <p className="section-eyebrow">Our vision</p>
              <h2>A leading garden dining and event getaway.</h2>
              <p>Known for memorable outdoor food experiences and a genuine connection to nature.</p>
            </ScrollReveal>
            <ScrollReveal className="principle-card" delay={0.08}>
              <p className="section-eyebrow">Our mission</p>
              <h2>Quality food. Exceptional outdoor hospitality.</h2>
              <p>Good service, thoughtful events and interactive cooking make each visit special.</p>
            </ScrollReveal>
          </div>

          <SectionHeading
            eyebrow="What guides us"
            title="Our values."
          />
          <div className="values-grid">
            {coreValues.map(([title, text], index) => (
              <motion.article
                className="info-card"
                key={title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.4, delay: index * 0.045 }}
                whileHover={{ y: -3 }}
              >
                <span className="card-index">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
