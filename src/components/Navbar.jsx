import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "../data/restaurantData";

export default function Navbar({ onNavigate }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  const navigate = (event, id) => {
    event.preventDefault();
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className="site-header">
      <div className="nav-inner">
        <button className="brand brand-button" type="button" onClick={() => onNavigate("top")} aria-label="Back to beginning">
          <img
            className="brand-logo"
            src="/images/brand/secret-garden-logo-mark.png"
            alt=""
          />
          <span className="brand-copy">
            <span className="brand-name">THE SECRET GARDEN</span>
            <span className="brand-tagline">DINING &amp; EXPERIENCES</span>
          </span>
        </button>
        <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {navigation.map(({ label, id }) => (
            <a href={`#${id}`} key={id} onClick={(event) => navigate(event, id)}>{label}</a>
          ))}
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
