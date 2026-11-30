import { useEffect } from "react";
import Footer from "../components/Footer";
import PresenterSection from "../components/PresenterSection";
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
      >
        <Concept />
      </PresenterSection>

      <PresenterSection
        id="restaurant-operations"
        number="02"
        department="RESTAURANT OPERATIONS"
        presenter={team[1]}
      >
        <Experience />
      </PresenterSection>

      <PresenterSection
        id="culinary-presentation"
        number="03"
        department="CULINARY & MENU"
        presenter={team[2]}
      >
        <Menu />
      </PresenterSection>

      <PresenterSection
        id="finance-presentation"
        number="04"
        department="FINANCE & COST CONTROL"
        presenter={team[3]}
      >
        <Finance />
      </PresenterSection>

      <PresenterSection
        id="marketing-presentation"
        number="05"
        department="MARKETING & GUEST EXPERIENCE"
        presenter={team[4]}
      >
        <Marketing />
      </PresenterSection>

      <Footer />
    </>
  );
}
