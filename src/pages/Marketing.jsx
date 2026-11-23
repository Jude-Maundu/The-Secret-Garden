import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import TeamCard from "../components/TeamCard";
import { team } from "../data/teamData";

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
              <ScrollReveal className="growth-card" key={title} delay={index * 0.04}>
                <span className="card-index">{num}</span><h3>{title}</h3><p>{text}</p>
              </ScrollReveal>
            ))}
          </div>
          <div className="proposal-note">
            <strong>Planning note</strong>
            <p>The proposal identifies a KSh 50,000 estimated launch marketing budget; actual activity should be prioritised and measured.</p>
          </div>
        </div>
      </section>

      <section className="proposal-section team-section" id="team">
        <div className="section-shell">
          <SectionHeading
            eyebrow="The people behind the proposal"
            title="Meet the management team."
            intro="Five proposed leaders bring complementary skills to the Secret Garden."
          />
          <div className="team-grid">
            {team.map((person, index) => (
              <motion.article className="team-mini-card" key={person.name} whileHover={{ y: -3 }}>
                <div className="team-avatar" aria-hidden="true">
                  {person.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                </div>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
                <span>TEAM MEMBER 0{index + 1}</span>
              </motion.article>
            ))}
          </div>
          <p className="team-note">
            Clear roles and regular communication help the management team
            make guest-focused, safe and financially responsible decisions.
            Daily briefings, weekly management meetings and monthly performance
            reviews keep everyone aligned; unresolved concerns go to the
            General Manager for fair mediation.
          </p>

          <div className="team-detail-heading">
            <p className="section-eyebrow">One proposal. Five voices.</p>
            <h2>Leadership, put into practice.</h2>
            <p>Each role is a practical part of creating a consistent garden dining experience.</p>
          </div>
          <div className="team-detail-list">
            {team.map((person, index) => (
              <TeamCard key={person.name} person={person} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
