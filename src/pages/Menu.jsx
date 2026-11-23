import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import { menuCategories, serviceStyles } from "../data/menuData";
import { servicePeriods } from "../data/restaurantData";

export default function Menu() {
  return (
    <section className="proposal-section menu-section" id="menu">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Food & hospitality"
          title="Fresh from the garden, made for sharing."
          intro="The farm-to-table idea is brought to life through seasonal ingredients, well-planned menus and outdoor culinary showmanship."
        />
        <div className="menu-category-grid">
          {menuCategories.map(([title, text], index) => (
            <ScrollReveal className="menu-category" key={title} delay={index * 0.04}>
              <span className="card-index">0{index + 1}</span>
              <h3>{title}</h3><p>{text}</p>
            </ScrollReveal>
          ))}
        </div>

        <div className="service-periods">
          <p className="section-eyebrow">Service periods</p>
          <div className="tag-row">
            {servicePeriods.map((period) => <span key={period}>{period}</span>)}
          </div>
        </div>
        <div className="service-style-grid">
          {serviceStyles.map(([title, text]) => (
            <article key={title}><span className="card-sprig" aria-hidden="true">✳</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
        <p className="proposal-note menu-pricing-note">
          Menu prices are draft figures; recipe costing and supplier pricing
          should be confirmed before launch.
        </p>
      </div>
    </section>
  );
}
