import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import { capacity, guestJourney, targetGuests } from "../data/restaurantData";

export default function Experience() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isBookingOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsBookingOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isBookingOpen]);

  const openBooking = () => {
    setSubmitted(false);
    setIsBookingOpen(true);
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
  };

  const submitBooking = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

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

        <div className="journey-heading" id="guest-journey">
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
        <section className="booking-panel" id="booking-panel" aria-labelledby="booking-heading">
          <div className="booking-panel-heading">
            <p className="section-eyebrow">Reservations & private events</p>
            <h2 id="booking-heading">Plan your gathering with us.</h2>
            <p>
              Start a booking enquiry by messaging us on Instagram or TikTok,
              or speak to the team in person. Include your preferred date,
              time, occasion, guest count and any special requests. The team
              will check availability and confirm the details with you.
            </p>
            <div className="booking-contact-links" aria-label="Start a booking enquiry">
              <button type="button" className="booking-enquiry-button" onClick={openBooking}>
                Enquire About an Event
              </button>
              <a
                href="https://www.instagram.com/the_.secret._.garden"
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us on Instagram
              </a>
              <a
                href="https://www.tiktok.com/@the.secret._garden"
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us on TikTok
              </a>
            </div>
          </div>
          <div className="booking-steps" aria-label="How to make a booking">
            {[
              ["01", "Send an enquiry", "Share your preferred date, time and the best way to reach you."],
              ["02", "Tell us about the occasion", "Choose a booking type and let us know your expected guest count and any special requests."],
              ["03", "Plan the details", "For events, discuss the seating area, menu or service style, setup needs and timing with the team."],
              ["04", "Receive confirmation", "The team confirms availability and any agreed deposit or booking conditions before your reservation is final."],
            ].map(([number, title, copy]) => (
              <article key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="booking-occasions">
            <h3>What can you book?</h3>
            <ul>
              {[
                "Corporate meetings & team lunches",
                "Team-building days",
                "Birthdays & milestone celebrations",
                "Anniversaries & romantic dinners",
                "Weddings, engagements & receptions",
                "Baby showers & bridal showers",
                "Graduations & family reunions",
                "Private dining & family gatherings",
                "Product launches & business events",
                "Themed dinners & food competitions",
                "Seasonal parties & holiday celebrations",
              ].map((occasion) => <li key={occasion}>{occasion}</li>)}
            </ul>
          </div>
        </section>
        {isBookingOpen && (
          <div className="booking-modal-backdrop" role="presentation" onMouseDown={closeBooking}>
            <div
              className="booking-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="booking-form-title"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="booking-modal-close"
                aria-label="Close booking enquiry"
                onClick={closeBooking}
              >
                ×
              </button>
              {submitted ? (
                <div className="booking-success" role="status">
                  <p className="section-eyebrow">Enquiry received</p>
                  <h2 id="booking-form-title">Thank you for your enquiry.</h2>
                  <p>The Secret Garden team will review your details and get back to you about availability.</p>
                  <button type="button" className="booking-submit" onClick={closeBooking}>
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <p className="section-eyebrow">Reservations & private events</p>
                  <h2 id="booking-form-title">Plan Your Event With Us</h2>
                  <p className="booking-modal-intro">
                    Tell us about your occasion and our team will help you arrange the details.
                  </p>
                  <form className="booking-form" onSubmit={submitBooking}>
                    <div className="booking-form-grid">
                      <label>
                        Full name
                        <input type="text" name="fullName" autoComplete="name" required />
                      </label>
                      <label>
                        Email address
                        <input type="email" name="email" autoComplete="email" required />
                      </label>
                      <label>
                        Phone number
                        <input type="tel" name="phone" autoComplete="tel" required />
                      </label>
                      <label>
                        Type of event
                        <select name="eventType" defaultValue="" required>
                          <option value="" disabled>Select an event</option>
                          <option>Birthday celebration</option>
                          <option>Wedding or engagement</option>
                          <option>Corporate meeting or team lunch</option>
                          <option>Team-building day</option>
                          <option>Baby or bridal shower</option>
                          <option>Anniversary or romantic dinner</option>
                          <option>Graduation or family reunion</option>
                          <option>Product launch or business event</option>
                          <option>Private dining or other celebration</option>
                        </select>
                      </label>
                      <label>
                        Preferred event date
                        <input type="date" name="eventDate" required />
                      </label>
                      <label>
                        Preferred time
                        <input type="time" name="eventTime" required />
                      </label>
                      <label>
                        Expected number of guests
                        <input type="number" name="guestCount" min="1" max="200" required />
                      </label>
                      <label>
                        Preferred location or arrangement
                        <select name="location" defaultValue="">
                          <option value="" disabled>Select a seating preference</option>
                          <option>Indoor Dining Area</option>
                          <option>Main Outdoor Garden</option>
                          <option>Family Seating Area</option>
                          <option>Corporate / Private Events Hall</option>
                          <option>Let the team recommend</option>
                        </select>
                      </label>
                    </div>
                    <label className="booking-form-full">
                      Additional requests
                      <textarea
                        name="requests"
                        rows="4"
                        placeholder="Menu preferences, setup needs, accessibility requests or any special details"
                      />
                    </label>
                    <button type="submit" className="booking-submit">
                      Submit Booking Enquiry
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        )}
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
