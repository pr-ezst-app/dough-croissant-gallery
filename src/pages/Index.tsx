import { useState, useEffect, useRef } from "react";
import Navbar, { NAV_LINKS } from "@/components/bakery/Navbar";
import HeroSections from "@/components/bakery/HeroSections";
import ProductsReviews from "@/components/bakery/ProductsReviews";
import ContactFooter from "@/components/bakery/ContactFooter";

export default function Index() {
  const [activeSection, setActiveSection] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set(["Home"]));
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    [...NAV_LINKS, "Gallery"].forEach((link) => {
      const el = sectionRefs.current[link];
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(link);
            setVisibleSections((prev) => new Set([...prev, link]));
          }
        },
        { threshold: 0.15 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const sectionRef = (id: string) => (el: HTMLElement | null) => {
    sectionRefs.current[id] = el;
  };

  const vis = (id: string) => visibleSections.has(id);

  return (
    <div className="bg-[#faf7f4] text-[#1a1410] font-body min-h-screen">
      <Navbar
        activeSection={activeSection}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        scrollTo={scrollTo}
      />
      <HeroSections
        sectionRef={sectionRef}
        scrollTo={scrollTo}
        vis={vis}
      />
      <ProductsReviews
        sectionRef={sectionRef}
        scrollTo={scrollTo}
        vis={vis}
      />
      <ContactFooter
        sectionRef={sectionRef}
        scrollTo={scrollTo}
        vis={vis}
      />
    </div>
  );
}
