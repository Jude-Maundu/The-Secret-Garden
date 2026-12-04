import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calculator,
  ChefHat,
  ChevronDown,
  ConciergeBell,
  Megaphone,
  Sprout,
} from "lucide-react";
import PresenterAvatar from "./PresenterAvatar";

const departmentIcons = [
  Sprout,
  ConciergeBell,
  ChefHat,
  Calculator,
  Megaphone,
];

export default function TeamCard({ person, index }) {
  const [expanded, setExpanded] = useState(false);
  const DeptIcon = departmentIcons[index] || Sprout;
  const displayNumber = person.number || `0${index + 1}`;

  return (
    <motion.article
      className={`team-card ${expanded ? "is-expanded" : ""}`}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
    >
      <button
        className="team-card-trigger"
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
      >
        <span className="team-card-heading">
          <PresenterAvatar
            name={person.name}
            photo={person.photo}
            className="team-avatar"
          />
          <span>
            <span className="team-card-index">
              {displayNumber} · {person.department || "Management"}
            </span>
            <span className="team-card-name">{person.name}</span>
            <span className="team-role">{person.role}</span>
          </span>
        </span>
        <span className="team-card-actions">
          <span className="team-dept-badge" aria-hidden="true">
            <DeptIcon size={15} />
          </span>
          <motion.span
            className="team-card-chevron-wrap"
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <ChevronDown className="team-card-chevron" size={18} aria-hidden="true" />
          </motion.span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            className="team-card-details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p className="team-summary">{person.summary}</p>
            <ul className="team-responsibilities">
              {person.responsibilities.map((responsibility, idx) => (
                <motion.li
                  key={responsibility}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.03 }}
                >
                  {responsibility}
                </motion.li>
              ))}
            </ul>
            <a className="team-card-presentation-link" href={`#${person.presentationId}`}>
              View presentation
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
