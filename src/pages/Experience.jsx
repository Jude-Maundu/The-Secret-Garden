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
        <div className="journey-grid">
          {guestJourney.map(([num, title, text], index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
            >
              <span>{num}</span><h3>{title}</h3><p>{text}</p>
            </motion.article>
          ))}
        </div>

        <ScrollReveal className="capacity-panel">
          <div id="operations" className="capacity-copy">
            <p className="section-eyebrow">Four distinct seating zones</p>
            <h2>200 places to gather.</h2>
            <p>
              Thoughtfully zoned for every occasion: an elegant indoor dining
              room, a lantern-lit main outdoor garden, a cosy family seating
              lounge and a dedicated hall for corporate and private events.
            </p>
            <p className="hours-note"><strong>Open daily</strong> · Proposed hours: 5:00 a.m. – 10:00 p.m.</p>
          </div>
          <div className="capacity-media-wrap">
            <div className="capacity-image-card">
              <img
                src="/images/restaurant/sitting%20area.jpeg"
                alt="The Secret Garden seating zones: Indoor Dining Area (40 seats), Main Outdoor Garden (60 seats), Family Seating Area (30 seats), and Corporate / Private Events (70 seats)"
              />
            </div>
            <div className="capacity-list">
              {capacity.map(([number, label], index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3 }}
                >
                  <strong>{number}</strong><span>{label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
        <div className="operations-details">
          {[
            [
              "Daily service rhythm",
              "Open every day",
              "Proposed operating hours are 5:00 a.m. to 10:00 p.m., covering breakfast through dinner and special event service.",
            ],
            [
              "Team communication",
              "One coordinated team",
              "Daily briefings, weekly management meetings and monthly performance reviews support consistent service and clear decisions.",
            ],
            [
              "Guest care",
              "Listen and improve",
              "Reservations, seating, table readiness and guest feedback are coordinated between the service and kitchen teams.",
            ],
          ].map(([eyebrow, title, copy], index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
            >
              <p className="section-eyebrow">{eyebrow}</p>
              <h3>{title}</h3>
              <p>{copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
