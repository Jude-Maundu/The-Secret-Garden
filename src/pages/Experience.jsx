import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import { capacity, guestJourney, targetGuests } from "../data/restaurantData";

export default function Experience() {
  return (
    <section className="proposal-section experience-section" id="experience">
      <div className="section-shell">
        <SectionHeading
          eyebrow="A place to gather"
          title="Made for different kinds of togetherness."
          intro="A welcoming garden setting for everyday dining, celebrations and time well spent as a team."
        />
        <div className="guest-grid">
          {targetGuests.map(([title, text], index) => (
            <ScrollReveal className="guest-card" key={title} delay={index * 0.06}>
              <span className="card-index">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </ScrollReveal>
          ))}
        </div>

        <div className="journey-heading">
          <p className="section-eyebrow">The guest journey</p>
          <h2>From first welcome to lasting memory.</h2>
        </div>
        <ScrollReveal className="journey-grid">
          {guestJourney.map(([num, title, text]) => (
            <article key={title}>
              <span>{num}</span><h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </ScrollReveal>

        <div className="capacity-panel" id="operations">
          <div className="capacity-copy">
            <p className="section-eyebrow">A garden with room to breathe</p>
            <h2>120 places to gather.</h2>
            <p>
              The private garden is planned for intimate celebrations and
              meetings, with an open lawn available for larger events.
            </p>
            <p className="hours-note"><strong>Open daily</strong> · Proposed hours: 5:00 a.m. – 10:00 p.m.</p>
          </div>
          <div className="capacity-list">
            {capacity.map(([number, label]) => (
              <motion.div key={label} whileHover={{ y: -3 }}>
                <strong>{number}</strong><span>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
