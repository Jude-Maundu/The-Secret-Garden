import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";

const growthIdeas = [
  ["01", "Local discovery", "Build awareness with clear restaurant storytelling, social channels and local listings."],
  ["02", "Partnerships", "Connect with Karen businesses, community groups, suppliers and corporate teams."],
  ["03", "Signature events", "Host food competitions, themed dinners and seasonal garden gatherings."],
  ["04", "Guest loyalty", "Listen to feedback, recognise returning guests and keep the experience fresh."],
];

export default function Marketing() {
  return (
    <>
      <section className="proposal-section marketing-section" id="marketing">
        <div className="section-shell">
          <SectionHeading
            eyebrow="A thoughtful way to grow"
            title="Give guests a reason to return."
            intro="The concept can grow through community connection, event experiences and a consistent promise of quality."
          />
          <div className="growth-grid">
            {growthIdeas.map(([num, title, text], index) => (
              <motion.article
                className="growth-card"
                key={title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
              >
                <span className="card-index">{num}</span><h3>{title}</h3><p>{text}</p>
              </motion.article>
            ))}
          </div>
          <ScrollReveal className="proposal-note" delay={0.05}>
            <strong>Planning note</strong>
            <p>The proposal identifies a KSh 50,000 estimated launch marketing budget; actual activity should be prioritised and measured.</p>
          </ScrollReveal>
          <ScrollReveal className="guest-feedback-band" delay={0.08}>
            <span>GUEST EXPERIENCE</span>
            <p>Welcome every guest, handle concerns professionally, gather feedback and use it to shape memorable reasons to return.</p>
          </ScrollReveal>
        </div>
      </section>

    </>
  );
}
