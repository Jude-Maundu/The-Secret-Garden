import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock3, Sparkles } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import { pricedMenu, servicePeriodDetails, serviceStyles } from "../data/menuData";
import { servicePeriods } from "../data/restaurantData";

function formatPrice(price) {
  const formatted = typeof price === "number" ? price.toLocaleString("en-KE") : price;
  return `KSh ${formatted}`;
}

export default function Menu() {
  const [selectedPeriod, setSelectedPeriod] = useState(null);
  const selectedDetails = selectedPeriod ? servicePeriodDetails[selectedPeriod] : null;

  return (
    <section className="proposal-section menu-section" id="menu">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Food & hospitality"
          title="Fresh from the garden, made for sharing."
          intro="The farm-to-table idea is brought to life through seasonal ingredients, well-planned menus and outdoor culinary showmanship. Suggested prices are in Kenyan shillings."
        />
        <p className="menu-price-note">
          Suggested planning prices · Alcoholic beverage prices show glass/bottle,
          bottle or 30 ml serving where applicable.
        </p>
        <div className="priced-menu" id="priced-menu">
          {pricedMenu.map((category, index) => (
            <motion.details
              className="priced-menu-category"
              key={category.title}
              open={index === 0}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.44, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
            >
              <summary>
                <span className="card-index">0{index + 1}</span>
                <span className="priced-menu-title">{category.title}</span>
                <span className="priced-menu-count">
                  {category.sections.reduce((total, section) => total + section.items.length, 0)} items
                </span>
              </summary>
              <div className="priced-menu-sections">
                {category.sections.map((section) => (
                  <div className="priced-menu-subsection" key={section.title || category.title}>
                    {section.title && <h4>{section.title}</h4>}
                    <ul>
                      {section.items.map(([name, price]) => (
                        <li key={name}>
                          <span>{name}</span>
                          <strong>{formatPrice(price)}</strong>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.details>
          ))}
        </div>

        <ScrollReveal className="service-periods" id="service-periods">
          <p className="section-eyebrow">Service periods</p>
          <div className="tag-row">
            {servicePeriods.map((period, index) => (
              <motion.button
                type="button"
                className="service-period-button"
                aria-expanded={selectedPeriod === period}
                aria-controls="service-period-image"
                onClick={() => setSelectedPeriod((current) => current === period ? null : period)}
                key={period}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.32, delay: index * 0.04 }}
                whileHover={{ y: -2 }}
              >
                {period}
              </motion.button>
            ))}
          </div>
          {selectedPeriod && selectedDetails && (
            <motion.figure
              className="service-period-card"
              id="service-period-image"
              key={selectedPeriod}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="service-period-photo">
                <img
                  src={selectedDetails.image}
                  alt={`${selectedPeriod} at The Secret Garden`}
                />
              </div>
              <figcaption className="service-period-content">
                <span className="service-period-kicker">
                  <Sparkles size={13} aria-hidden="true" />
                  SERVICE PERIOD {String(servicePeriods.indexOf(selectedPeriod) + 1).padStart(2, "0")}
                </span>
                <h3>{selectedPeriod} Experience</h3>
                <p className="service-period-description">{selectedDetails.description}</p>
                <div className="service-period-hours">
                  <Clock3 size={20} aria-hidden="true" />
                  <span>
                    <strong>Proposed daily opening hours</strong>
                    <b>5:00 a.m. – 10:00 p.m.</b>
                  </span>
                </div>
                <div className="service-period-highlights">
                  <h4>
                    <Sparkles size={14} aria-hidden="true" />
                    {selectedPeriod === "Special events" ? "Experience highlights" : "Proposed menu highlights"}
                  </h4>
                  <ul>
                    {selectedDetails.highlights.map((highlight) => (
                      <li key={highlight}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="service-period-note">
                  {selectedPeriod === "Special events"
                    ? "Event details are planned around each occasion; separate hours and menus are not specified."
                    : "Menu picks are from the proposed menu; separate menus and hours for each period are not specified."}
                </p>
                <a className="service-period-menu-link" href="#priced-menu">
                  Browse the full menu <ArrowRight size={15} aria-hidden="true" />
                </a>
              </figcaption>
            </motion.figure>
          )}
        </ScrollReveal>
        <div className="service-style-grid" id="service-styles">
          {serviceStyles.map(([title, text], index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
            >
              <span className="card-sprig" aria-hidden="true">✳</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
        <ScrollReveal className="culinary-standards" id="culinary-standards">
          <p className="section-eyebrow">Kitchen standards</p>
          <p>
            Standard recipes, portion control, hygienic food handling and HACCP
            practices support a consistent plate and responsible food costs.
            Menu reviews should use seasonal availability and guest feedback.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
