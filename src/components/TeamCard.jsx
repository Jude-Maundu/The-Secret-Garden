import { motion } from "framer-motion";

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function TeamCard({ person, index }) {
  return (
    <motion.article
      className="team-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -3 }}
    >
      <div className="team-card-heading">
        <div className="team-avatar" aria-hidden="true">{initials(person.name)}</div>
        <div>
          <h3>{person.name}</h3>
          <p className="team-role">{person.role}</p>
        </div>
      </div>
      <p className="team-summary">{person.summary}</p>
      <ul className="team-responsibilities">
        {person.responsibilities.map((responsibility) => (
          <li key={responsibility}>{responsibility}</li>
        ))}
      </ul>
    </motion.article>
  );
}
