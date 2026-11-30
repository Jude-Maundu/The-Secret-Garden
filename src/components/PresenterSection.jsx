import { motion } from "framer-motion";
import PresenterAvatar from "./PresenterAvatar";

export default function PresenterSection({
  id,
  number,
  totalSections = "05",
  department,
  presenter,
  presentationTime,
  children,
}) {
  const timeLabel = presentationTime || presenter.presentationTime;

  const jumpTo = (event, targetId) => {
    event.preventDefault();
    window.history.replaceState(null, "", `#${targetId}`);
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="presenter-section" id={id}>
      <div className="presenter-section-shell">
        <motion.aside
          className={`presenter-profile presenter-profile-${id}`}
          initial={{ opacity: 0, x: -20, y: 10 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -3 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <PresenterAvatar
              name={presenter.name}
              photo={presenter.photo}
              className="presenter-photo"
              showLabel
              labelText="PRESENTER"
            />
          </motion.div>

          <p className="presenter-profile-kicker">
            <span className="presenter-live-dot" aria-hidden="true" />
            SECTION {number} / {totalSections}
          </p>
          <h2>{presenter.name}</h2>
          <p className="presenter-profile-role">{presenter.role}</p>

          {presenter.presentationSection && (
            <p className="presenter-profile-topic">
              <span>PRESENTING</span>
              {presenter.presentationSection}
            </p>
          )}

          {presenter.chapters && (
            <nav className="presenter-chapters" aria-label={`${presenter.name} presentation chapters`}>
              <span className="presenter-chapters-label">IN THIS SECTION</span>
              {presenter.chapters.map((chapter, idx) => (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(event) => jumpTo(event, chapter.id)}
                >
                  <span>0{idx + 1}</span>
                  {chapter.label}
                </a>
              ))}
            </nav>
          )}

          {presenter.highlights && (
            <div className="presenter-highlights">
              <span className="presenter-chapters-label">KEY TOPICS</span>
              <ul>
                {presenter.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {timeLabel && <p className="presenter-time">{timeLabel} PRESENTATION</p>}
        </motion.aside>

        <div className="presenter-content">
          <motion.div
            className="presenter-content-heading"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="section-eyebrow">
              {number} / {totalSections} — {department}
            </p>
            <span className="presentation-chip">BUSINESS PROPOSAL PRESENTATION</span>
          </motion.div>
          {children}
        </div>
      </div>
    </section>
  );
}
