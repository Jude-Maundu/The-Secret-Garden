import { motion } from "framer-motion";
import {
  Award,
  Flame,
  HeartHandshake,
  Leaf,
  PartyPopper,
  ShieldCheck,
  Sparkles,
  Sprout,
  Trophy,
  Users,
  Utensils,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import TeamCard from "../components/TeamCard";
import PresenterAvatar from "../components/PresenterAvatar";
import { team } from "../data/teamData";
import {
  businessOfferings,
  conceptHighlights,
  coreValues,
  managementPrinciples,
  missionPillars,
  strategicObjectives,
  supportingObjectives,
} from "../data/restaurantData";

const offeringIcons = [Utensils, Sprout, Flame, Trophy, PartyPopper];
const missionIcons = [Award, HeartHandshake, Flame, Sparkles];
const valueIcons = [HeartHandshake, Sparkles, Users, Leaf, ShieldCheck];

export default function Concept() {
  const generalManager = team[0];
  const departmentManagers = team.slice(1);

  return (
    <>
      <section className="proposal-intro" id="concept">
        <div className="section-shell">
          <p className="section-eyebrow">OUR STORY · BUSINESS BACKGROUND</p>
          <h1>A different kind of dining experience.</h1>
          <p className="proposal-lead">
            The Secret Garden is a proposed garden restaurant in Karen, Nairobi,
            combining traditional restaurant hospitality with outdoor cooking
            experiences, themed dining events, food competitions and private
            functions. It responds to guests looking for more than just a meal:
            an environment where dining becomes an experience.
          </p>

          <div className="business-at-glance" aria-label="Our business at a glance">
            {[
              ["Business Name", "The Secret Garden"],
              ["Location", "Karen, Nairobi"],
              ["Industry", "Hospitality & Food Service"],
              ["Business Type", "Garden Restaurant"],
              ["Primary Market", "Young Adults, Families & Corporate Guests"],
              ["Core Concept", "Garden Dining, Farm-to-Table & Interactive Food"],
            ].map(([label, value], index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.42, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -2 }}
              >
                <span>{label}</span>
                <strong>{value}</strong>
              </motion.div>
            ))}
          </div>

          <h2 className="small-section-title">Our Concept</h2>
          <ScrollReveal className="concept-highlights">
            {conceptHighlights.map(({ title, text }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
              >
                <span className="card-sprig" aria-hidden="true">✳</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section className="proposal-section business-description-section" id="discover-concept">
        <div className="section-shell">
          <SectionHeading
            eyebrow="OUR BUSINESS · DISCOVER OUR CONCEPT"
            title="More than just a restaurant."
            intro="The Secret Garden brings together five interconnected dining and hospitality experiences under one outdoor roof."
          />

          <div className="offerings-grid">
            {businessOfferings.map(({ title, subtitle, text }, index) => {
              const Icon = offeringIcons[index] || Sprout;
              return (
                <motion.article
                  className="offering-card"
                  key={title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="offering-card-top">
                    <span className="offering-icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <span className="card-index">0{index + 1}</span>
                  </div>
                  <p className="offering-subtitle">{subtitle}</p>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.article>
              );
            })}
          </div>

          <ScrollReveal className="usp-banner">
            <p className="section-eyebrow">OUR UNIQUE SELLING PROPOSITION</p>
            <h2>Farm-to-Table Through Culinary Showmanship</h2>
            <p>Fresh ingredients. Creative cooking. Memorable experiences.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="proposal-section concept-principles" id="vision-mission">
        <div className="section-shell">
          <ScrollReveal className="vision-showcase">
            <div className="vision-showcase-shade" aria-hidden="true" />
            <div className="vision-showcase-inner">
              <span className="vision-mark" aria-hidden="true">
                <Sprout size={20} />
              </span>
              <p className="section-eyebrow">OUR VISION</p>
              <h2>
                “To become a leading garden dining and event getaway known for
                memorable outdoor food experiences.”
              </h2>
              <p className="vision-aspiration">
                <span>OUR ASPIRATION · </span>
                To establish The Secret Garden as a recognised destination where
                exceptional dining, nature and memorable experiences come
                together.
              </p>
            </div>
          </ScrollReveal>

          <div className="mission-showcase">
            <div className="mission-statement-box">
              <p className="section-eyebrow">OUR MISSION</p>
              <h2>
                To provide quality food and exceptional outdoor dining
                experiences by offering good service, events and interactive
                cooking activities.
              </h2>
            </div>

            <h3 className="small-section-title">How We Deliver Our Mission</h3>
            <div className="mission-pillars-grid">
              {missionPillars.map(({ pillar, title, text }, index) => {
                const Icon = missionIcons[index] || Sprout;
                return (
                  <motion.article
                    className="mission-pillar-card"
                    key={title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ y: -3 }}
                  >
                    <div className="mission-pillar-head">
                      <span className="offering-icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <span className="card-index">{pillar}</span>
                    </div>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>

          <div className="objectives-block" id="objectives">
            <SectionHeading
              eyebrow="OUR BUSINESS OBJECTIVES"
              title="Building a successful restaurant."
              intro="Two strategic priorities guide how the business will be established and grow."
            />
            <div className="strategic-objectives">
              {strategicObjectives.map(([number, title, text]) => (
                <motion.article key={number} whileHover={{ y: -4 }}>
                  <span>{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </motion.article>
              ))}
            </div>
            <h3 className="small-section-title">Supporting Objectives</h3>
            <div className="supporting-objectives">
              {supportingObjectives.map(([title, text], index) => (
                <motion.article
                  key={title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -2 }}
                >
                  <h4>{title}</h4>
                  <p>{text}</p>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="values-block">
            <SectionHeading eyebrow="WHAT GUIDES US" title="Our core values." />
            <div className="values-grid">
              {coreValues.map(([title, text], index) => {
                const Icon = valueIcons[index] || Leaf;
                return (
                  <motion.article
                    className="info-card"
                    key={title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{ duration: 0.4, delay: index * 0.045 }}
                    whileHover={{ y: -3 }}
                  >
                    <div className="value-card-head">
                      <span className="card-index">0{index + 1}</span>
                      <Icon className="value-icon" size={15} aria-hidden="true" />
                    </div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>

          <div className="ownership-block" id="management-structure">
            <div className="ownership-copy">
              <p className="section-eyebrow">BUSINESS OWNERSHIP &amp; MANAGEMENT</p>
              <h2>One business. A coordinated team.</h2>
              <p>
                The Secret Garden is a proposed restaurant business based in
                Karen, Nairobi, Kenya. It will operate through a coordinated
                management structure overseeing restaurant operations, food
                production, financial management and marketing.
              </p>
              <p className="proposal-note">
                The proposal does not confirm a legal ownership form. Sole
                proprietorship, partnership or limited company status should be
                added only once confirmed by the group.
              </p>
            </div>
            <ScrollReveal className="organisation-chart" direction="left">
              <div aria-label="Proposed management structure">
                <motion.a
                  className="org-card org-card-link org-general"
                  href={`#${generalManager.presentationId}`}
                  aria-label={`View ${generalManager.name}'s presentation`}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <PresenterAvatar
                    name={generalManager.name}
                    photo={generalManager.photo}
                    className="org-avatar"
                  />
                  <span>GENERAL MANAGER</span>
                  <strong>{generalManager.name}</strong>
                </motion.a>
                <div className="org-connector" aria-hidden="true" />
                <div className="org-branch-bar" aria-hidden="true" />
                <div className="org-team">
                  {departmentManagers.map((person, index) => (
                    <motion.a
                      className="org-card org-card-link"
                      href={`#${person.presentationId}`}
                      aria-label={`View ${person.name}'s presentation`}
                      key={person.name}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.38, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -2 }}
                    >
                      <PresenterAvatar
                        name={person.name}
                        photo={person.photo}
                        className="org-avatar"
                      />
                      <span>{(person.shortRole || person.role).toUpperCase()}</span>
                      <strong>{person.name}</strong>
                    </motion.a>
                  ))}
                </div>
                <p className="org-caption">
                  Presentation-friendly hierarchy of the five executive roles;
                  formal reporting lines to be confirmed by the team.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <div className="management-philosophy">
            <p className="section-eyebrow">OUR MANAGEMENT PHILOSOPHY</p>
            <blockquote>
              “We believe in teamwork, customer-focused service, creativity and continuous improvement.”
            </blockquote>
            <div>
              {managementPrinciples.map((principle) => (
                <span key={principle}>{principle}</span>
              ))}
            </div>
          </div>

          <div className="team-presentation" id="team">
            <SectionHeading
              eyebrow="MEET OUR MANAGEMENT TEAM"
              title="Five people. One shared vision."
              intro="Select a manager profile to expand their portrait, full title and department responsibilities."
            />
            <div className="team-detail-list">
              {team.map((person, index) => (
                <TeamCard key={person.name} person={person} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
