import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import StatCard from "../components/StatCard";
import {
  capitalCosts,
  financialHighlights,
  monthlyCosts,
  profitSummary,
  revenueMix,
} from "../data/financialData";

const money = (amount) =>
  `${amount < 0 ? "−" : ""}KSh ${Math.abs(amount).toLocaleString("en-KE")}`;

function CostTable({ title, rows, totalLabel }) {
  const total = rows.reduce((sum, [, value]) => sum + value, 0);

  return (
    <div className="cost-table-card">
      <h3>{title}</h3>
      <div className="cost-table">
        {rows.map(([label, amount]) => (
          <div className="cost-row" key={label}>
            <span>{label}</span><span>{money(amount)}</span>
          </div>
        ))}
        <div className="cost-row cost-total">
          <strong>{totalLabel}</strong><strong>{money(total)}</strong>
        </div>
      </div>
    </div>
  );
}

export default function Finance() {
  return (
    <section className="proposal-section finance-section" id="finance">
      <div className="section-shell">
        <SectionHeading
          eyebrow="The numbers behind the proposal"
          title="A clear first look at feasibility."
          intro="The figures below are estimates from the working proposal. They should be checked against supplier quotes, actual demand and final operating costs."
        />
        <div className="financial-cards" id="financial-overview">
          {financialHighlights.map(([number, label, text], index) => (
            <StatCard
              key={label}
              number={number}
              label={label}
              text={text}
              index={index}
            />
          ))}
        </div>

        <div className="cost-tables" id="capital-costs">
          <ScrollReveal>
            <CostTable title="Start-up capital (CAPEX)" rows={capitalCosts} totalLabel="Estimated start-up capital" />
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <CostTable title="Monthly operating costs (OPEX)" rows={monthlyCosts} totalLabel="Estimated monthly OPEX" />
          </ScrollReveal>
        </div>

        <div className="finance-bottom-grid" id="finance-projections">
          <ScrollReveal className="revenue-card">
            <h3>Projected monthly sales mix</h3>
            {revenueMix.map(([label, value]) => (
              <div className="cost-row" key={label}><span>{label}</span><span>{money(value)}</span></div>
            ))}
            <div className="cost-row cost-total"><strong>Estimated monthly sales</strong><strong>{money(1182500)}</strong></div>
          </ScrollReveal>
          <ScrollReveal className="profit-card" delay={0.08}>
            <h3>Projected monthly result</h3>
            {profitSummary.map(([label, value]) => (
              <div className={`cost-row ${label.includes("operating profit") ? "cost-total" : ""}`} key={label}>
                <span>{label}</span><strong>{money(value)}</strong>
              </div>
            ))}
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              Operating profit is a projection, not a guarantee. This simplified estimate excludes financing, depreciation, taxes and other unlisted costs.
            </motion.p>
          </ScrollReveal>
        </div>
        <p className="financial-disclaimer">
          These planning assumptions need validation through detailed market
          research, location assessment, supplier quotations and complete
          financial forecasts before implementation.
        </p>
        <div className="compliance-note" id="opening-readiness">
          <p className="section-eyebrow">Readiness before opening</p>
          <p>
            Plan for business registration, Nairobi County permits, food hygiene
            and public-health approvals, TRA restaurant licensing, workplace
            and fire safety, tax registration and environmental requirements
            where applicable.
          </p>
        </div>
      </div>
    </section>
  );
}
