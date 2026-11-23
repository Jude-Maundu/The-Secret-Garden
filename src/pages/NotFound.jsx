import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="section-shell">
        <p className="section-eyebrow">404</p>
        <h1>This path has gone back to nature.</h1>
        <Link className="outline-button" to="/">Return to the garden</Link>
      </div>
    </section>
  );
}
