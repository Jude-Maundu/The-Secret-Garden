import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";

const objectives = [
  ["Build brand awareness", "Make The Secret Garden recognisable as a welcoming garden restaurant centred on fresh food, outdoor dining and interactive cooking."],
  ["Attract the right guests", "Reach young adults, families, corporate teams and people planning celebrations with messages and offers suited to their needs."],
  ["Grow visits and bookings", "Turn local discovery into dining visits, event enquiries and confirmed reservations, then make it easy for guests to return."],
  ["Strengthen loyalty", "Deliver a consistent experience, respond to guest feedback and give returning guests compelling reasons to visit again."],
];

const audiences = [
  ["Young adults", "Social gatherings, casual dates, birthdays and weekend dining, supported by shareable experiences and clear event updates."],
  ["Families", "Relaxed shared meals, children's menu choices and comfortable occasions where different ages can enjoy the garden together."],
  ["Corporate clients", "Team lunches, meetings, team-building and company celebrations, with advance booking and tailored event arrangements."],
  ["Weddings & events", "Private celebrations and special gatherings supported by early enquiries, personalised planning and suitable food and service options."],
];

const marketingMix = [
  ["Product", "Promote the complete experience: seasonal farm-to-table dishes, welcoming garden spaces, live outdoor cooking, family dining and private or corporate events."],
  ["Price", "Present clear menu and event information, explain what is included in packages, and use carefully planned promotions that support value without undermining food quality or costs."],
  ["Place", "Make it easy to find and visit the restaurant through accurate online listings, directions, current opening information, accessible booking details and clear event enquiry contacts."],
  ["Promotion", "Use a coordinated content calendar, local partnerships, event campaigns, guest recommendations and targeted digital advertising to reach relevant audiences."],
];

const digitalChannels = [
  ["Instagram", "Share polished food and garden stories, short cooking videos, event announcements and guest moments with permission."],
  ["TikTok", "Use short, engaging clips to show live cooking, seasonal ingredients, behind-the-scenes preparation and the atmosphere of the garden."],
  ["Facebook", "Publish practical event details, family and community updates, promotions and booking information for local audiences."],
  ["Google & listings", "Keep location, contact details, opening hours, menus and booking links accurate so nearby guests can discover and plan a visit."],
];

const campaignActions = [
  "Create a weekly content plan around dishes, ingredients, garden experiences and upcoming events.",
  "Use clear calls to action that link guests to current menus, reservations or event enquiries.",
  "Collaborate with suitable local businesses, community groups, event organisers and food creators.",
  "Promote themed dinners, food competitions and seasonal gatherings before, during and after each event.",
  "Request and respond to online reviews professionally, and use recurring feedback themes to improve the guest experience.",
  "Use paid social campaigns selectively, with audience, location and spend reviewed against enquiries and bookings.",
];

const guestJourney = [
  ["01", "Discover", "A guest sees a social post, local listing, recommendation or event partnership and finds accurate information about the restaurant."],
  ["02", "Consider", "They explore the menu, service style, garden atmosphere, prices and event options to decide whether the experience suits them."],
  ["03", "Book or visit", "Clear contact details and a responsive team make it straightforward to reserve a table or discuss a private or corporate event."],
  ["04", "Experience", "The welcome, food, service and outdoor setting deliver on the promise made in the restaurant's marketing."],
  ["05", "Return & recommend", "Thoughtful follow-up, review responses and consistent service encourage repeat visits and personal recommendations."],
];

function CardGrid({ items, className = "" }) {
  return (
    <div className={`marketing-card-grid ${className}`.trim()}>
      {items.map(([title, text], index) => (
        <motion.article
          className="marketing-detail-card"
          key={title}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.42, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
          <h4>{title}</h4>
          <p>{text}</p>
        </motion.article>
      ))}
    </div>
  );
}

export default function Marketing() {
  return (
    <section className="proposal-section marketing-section" id="marketing">
      <div className="section-shell">
        <div id="marketing-approach" className="marketing-chapter">
          <SectionHeading
            eyebrow="02 · Our marketing approach"
            title="Make the garden experience easy to discover."
            intro="At The Secret Garden, marketing will tell one clear story: fresh food, a memorable garden setting and experiences guests can share. We will build a consistent local presence, connect with relevant communities and make the path from discovery to booking simple."
          />
          <div className="growth-grid">
            {[
              ["01", "Local discovery", "Keep our online presence accurate and share useful, recognisable stories about the food, setting and guest experience."],
              ["02", "Community partnerships", "Build relationships with Karen businesses, community groups, suppliers, event organisers and corporate teams."],
              ["03", "Experiences worth sharing", "Promote themed dinners, live cooking, food competitions and seasonal garden gatherings."],
              ["04", "Guest loyalty", "Listen to feedback, recognise returning guests and keep improving the experience that brings them back."],
            ].map(([num, title, text], index) => (
              <motion.article
                className="growth-card"
                key={title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="card-index">{num}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <div id="marketing-objectives" className="marketing-chapter">
          <SectionHeading
            eyebrow="03 · Marketing objectives"
            title="Build awareness, bookings and lasting loyalty."
            intro="Marketing activity should support the restaurant's business goals. We will review progress regularly and refine campaigns based on guest response and operational capacity."
          />
          <CardGrid items={objectives} className="marketing-objectives-grid" />
        </div>

        <div id="target-market" className="marketing-chapter">
          <SectionHeading
            eyebrow="04 · Our target market"
            title="Speak to the people and occasions we serve."
            intro="The Secret Garden welcomes different types of guests. Our message, offer and booking information should make each group feel that their occasion has been considered."
          />
          <CardGrid items={audiences} className="marketing-audience-grid" />
        </div>

        <div id="marketing-mix" className="marketing-chapter">
          <SectionHeading
            eyebrow="05 · Our marketing mix — the 4Ps"
            title="Connect the offer to the right audience."
            intro="A balanced marketing mix keeps the restaurant's offer, pricing, access and promotion working together."
          />
          <CardGrid items={marketingMix} className="marketing-mix-grid" />
        </div>

        <div id="digital-marketing" className="marketing-chapter">
          <SectionHeading
            eyebrow="06 · Digital marketing & promotions"
            title="Turn online attention into real visits."
            intro="Digital channels will help guests discover the restaurant, understand what is on offer and take the next step. Content will be consistent, current and rooted in the real guest experience."
          />
          <CardGrid items={digitalChannels} className="marketing-channel-grid" />
          <div className="marketing-actions">
            <h3>Campaign activity</h3>
            <ul>
              {campaignActions.map((action) => <li key={action}>{action}</li>)}
            </ul>
          </div>
        </div>

        <div id="guest-experience-journey" className="marketing-chapter">
          <SectionHeading
            eyebrow="07 · The guest experience journey"
            title="Make every step match the promise."
            intro="Marketing does not end when a guest makes a booking. Each interaction should carry the same warm, reliable message—from first discovery through the visit and the decision to return."
          />
          <div className="journey-grid marketing-journey-grid">
            {guestJourney.map(([number, title, text], index) => (
              <motion.article
                key={number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.42, delay: index * 0.04 }}
              >
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            ))}
          </div>
          <ScrollReveal className="guest-feedback-band" delay={0.08}>
            <span>MEASURE & IMPROVE</span>
            <p>
              Review reach, engagement, menu visits, booking and event enquiries,
              attendance, repeat visits and guest feedback. Use the results to
              improve future campaigns while coordinating offers with the
              restaurant's capacity and service standards.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
