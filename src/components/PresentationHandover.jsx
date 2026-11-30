import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PresenterAvatar from "./PresenterAvatar";

export default function PresentationHandover({ nextPresenter, nextSection, department, message }) {
  return (
    <motion.section
      className="presentation-handover"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <p className="section-eyebrow">PRESENTATION HANDOVER</p>
        <h2>A Team. One Vision. One Experience.</h2>
        <p>{message}</p>
      </div>
      <motion.a
        className="handover-card"
        href={`#${nextSection}`}
        whileHover={{ y: -3, scale: 1.01 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => {
          event.preventDefault();
          window.history.replaceState(null, "", `#${nextSection}`);
          document.getElementById(nextSection)?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="handover-label">NEXT PRESENTATION</span>
        <span className="handover-person">
          <PresenterAvatar
            name={nextPresenter.name}
            photo={nextPresenter.photo}
            className="handover-avatar"
          />
          <span>
            <strong>{department}</strong>
            <small>{nextPresenter.name} · {nextPresenter.role}</small>
          </span>
        </span>
        <span className="handover-link">CONTINUE TO {department.toUpperCase()} <ArrowRight size={15} /></span>
      </motion.a>
    </motion.section>
  );
}
