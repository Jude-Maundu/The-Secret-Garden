import { useEffect } from "react";
import { motion } from "framer-motion";
import { Sprout } from "lucide-react";
import Footer from "../components/Footer";
import PresenterSection from "../components/PresenterSection";
import PresentationHandover from "../components/PresentationHandover";
import { team } from "../data/teamData";
import Hero from "./Hero";
import Concept from "./Concept";
import Experience from "./Experience";
import Menu from "./Menu";
import Finance from "./Finance";
import Marketing from "./Marketing";

export default function Home() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      window.setTimeout(() => {
        document.querySelector(`#${hash}`)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, []);

  return (
    <>
      <Hero />
      <PresenterSection
        id="general-management"
        number="01"
        department="GENERAL MANAGEMENT"
        presenter={team[0]}
        presentationTime="4 MIN"
      >
        <Concept />
        <PresentationHandover
          nextPresenter={team[1]}
          nextSection="restaurant-operations"
          department="Restaurant Operations"
          message="The Secret Garden is built on collaboration, creativity and a shared commitment to exceptional hospitality."
        />
      </PresenterSection>

      <PresenterSection id="restaurant-operations" number="02" department="RESTAURANT OPERATIONS" presenter={team[1]}>
        <Experience />
        <PresentationHandover
          nextPresenter={team[2]}
          nextSection="culinary-presentation"
          department="Culinary & Menu"
          message="A calm, well-organised service gives every guest the space to enjoy the garden."
        />
      </PresenterSection>

      <PresenterSection id="culinary-presentation" number="03" department="CULINARY & MENU" presenter={team[2]}>
        <Menu />
        <PresentationHandover
          nextPresenter={team[3]}
          nextSection="finance-presentation"
          department="Finance & Cost Control"
          message="Fresh ingredients and consistent preparation create a strong foundation for quality and value."
        />
      </PresenterSection>

      <PresenterSection id="finance-presentation" number="04" department="FINANCE & COST CONTROL" presenter={team[3]}>
        <Finance />
        <PresentationHandover
          nextPresenter={team[4]}
          nextSection="marketing-presentation"
          department="Marketing & Guest Experience"
          message="A responsible financial plan supports the people, product and guest experience behind the concept."
        />
      </PresenterSection>

      <PresenterSection id="marketing-presentation" number="05" department="MARKETING & GUEST EXPERIENCE" presenter={team[4]}>
        <Marketing />
        <section className="closing-section" id="conclusion">
          <motion.div className="closing-content" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.8 }}>
            <Sprout className="closing-mark" aria-hidden="true" />
            <p className="closing-kicker">WHERE NATURE MEETS FINE DINING</p>
            <h2>Thank You</h2>
            <p>We welcome your questions and feedback.</p>
            <a
              href="#top"
              className="closing-button"
              onClick={(event) => {
                event.preventDefault();
                window.history.replaceState(null, "", "#top");
                document.querySelector("#top")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Back to beginning <span aria-hidden="true">↑</span>
            </a>
            <Footer />
          </motion.div>
        </section>
      </PresenterSection>

    </>
  );
}
