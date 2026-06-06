import { useState, useEffect, useRef } from "react";
import Icon from "@/components/ui/icon";

const SOURDOUGH_IMG = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/aca46f28-e095-4581-99fb-2625799ef052.jpg";
const CROISSANT_IMG = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/b57b82e0-5fa6-4df5-9e89-9117ec72f011.jpg";
const DISPLAY_IMG = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/82f643a9-7c74-4b56-b4c6-fbcf9802e07a.jpg";

const NAV_LINKS = ["Home", "Gallery", "Menu", "About", "Testimonials", "Contact"];

const MENU_ITEMS = [
  { category: "Breads", items: [
    { name: "Classic Sourdough", desc: "72-hour cold ferment, crispy crust, open crumb", price: "£6.50" },
    { name: "Seeded Rye", desc: "Dark rye with sunflower, pumpkin & sesame seeds", price: "£7.00" },
    { name: "Honey Oat Loaf", desc: "Soft, slightly sweet, perfect for toast", price: "£5.50" },
  ]},
  { category: "Viennoiserie", items: [
    { name: "Butter Croissant", desc: "Pure French butter, 27 flaky layers", price: "£3.20" },
    { name: "Almond Croissant", desc: "Frangipane filled, toasted almond crown", price: "£3.80" },
    { name: "Pain au Chocolat", desc: "Valrhona dark chocolate, twice baked", price: "£3.50" },
  ]},
  { category: "Specials", items: [
    { name: "Cardamom Morning Bun", desc: "Today's special — orange zest & cardamom sugar", price: "£3.00" },
    { name: "Cinnamon Roll", desc: "Sticky glaze, generous swirl, baked fresh at 7am", price: "£3.50" },
    { name: "Seasonal Tart", desc: "Ask us — changes daily with the freshest fruits", price: "£4.50" },
  ]},
];

const GALLERY_IMAGES = [
  { src: SOURDOUGH_IMG, label: "Artisan Sourdough" },
  { src: CROISSANT_IMG, label: "Butter Croissants" },
  { src: DISPLAY_IMG, label: "Daily Display" },
  { src: SOURDOUGH_IMG, label: "Fresh From Oven" },
  { src: CROISSANT_IMG, label: "Morning Pastries" },
  { src: DISPLAY_IMG, label: "The Full Spread" },
];

const TESTIMONIALS = [
  { name: "Sarah M.", rating: 5, text: "The sourdough here has completely ruined supermarket bread for me. Worth every penny and every early alarm to get there before it sells out.", location: "Dartmouth" },
  { name: "James T.", rating: 5, text: "I drive 25 minutes every Saturday morning. The almond croissant alone justifies the trip. Truly the best bakery in Devon.", location: "Totnes" },
  { name: "Emily R.", rating: 5, text: "Discovered this gem last summer and I've never looked back. The team is warm, the bread is extraordinary, and the shop smells like heaven.", location: "Dartmouth" },
  { name: "Oliver K.", rating: 5, text: "As a chef, I'm particular about bread. This is the real deal — proper fermentation, beautiful scoring, incredible flavour. Bravo.", location: "Kingsbridge" },
];

export default function Index() {
  const [activeSection, setActiveSection] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Breads");
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_LINKS.forEach((link) => {
      const el = sectionRefs.current[link];
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(link);
            setVisibleSections((prev) => new Set([...prev, link]));
          }
        },
        { threshold: 0.2 }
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

  const isVisible = (id: string) => visibleSections.has(id);

  return (
    <div className="bg-[#0e0c0a] text-[#f5f0ea] font-body min-h-screen">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-[#0e0c0a]/90 backdrop-blur-sm border-b border-white/5">
        <button onClick={() => scrollTo("Home")} className="font-display text-xl tracking-[0.2em] uppercase text-[#e8c98a] hover:text-white transition-colors">
          Dartmouth<span className="text-white/40 mx-2">×</span>Bakes
        </button>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className={`text-xs tracking-[0.15em] uppercase transition-colors hover:text-[#e8c98a] ${activeSection === link ? "text-[#e8c98a]" : "text-white/50"}`}
            >
              {link}
            </button>
          ))}
        </div>
        <button
          onClick={() => scrollTo("Order")}
          className="hidden md:block bg-[#e8c98a] text-[#0e0c0a] text-xs tracking-[0.15em] uppercase font-semibold px-5 py-2.5 hover:bg-white transition-colors"
        >
          Order Now
        </button>
        <button className="md:hidden text-white/70" onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? "X" : "Menu"} size={22} />
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0e0c0a] flex flex-col items-center justify-center gap-8 md:hidden">
          {NAV_LINKS.map((link) => (
            <button key={link} onClick={() => scrollTo(link)} className="font-display text-2xl tracking-widest uppercase text-white/80 hover:text-[#e8c98a] transition-colors">
              {link}
            </button>
          ))}
          <button onClick={() => scrollTo("Order")} className="mt-4 bg-[#e8c98a] text-[#0e0c0a] text-sm tracking-widest uppercase font-semibold px-8 py-3">
            Order Now
          </button>
        </div>
      )}

      {/* HERO */}
      <section
        ref={(el) => { sectionRefs.current["Home"] = el; }}
        id="Home"
        className="relative min-h-screen flex items-end pb-20 overflow-hidden"
      >
        <div className="absolute inset-0">
          <img src={SOURDOUGH_IMG} alt="Sourdough" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a] via-[#0e0c0a]/60 to-[#0e0c0a]/20" />
        </div>
        <div className="relative z-10 container mx-auto px-8 max-w-5xl">
          <p className="text-[#e8c98a] text-xs tracking-[0.35em] uppercase mb-6 animate-fade-in">Dartmouth, Devon — Est. 2018</p>
          <h1 className="font-display text-6xl md:text-8xl leading-[0.9] tracking-tight mb-8 animate-fade-in" style={{animationDelay: "0.1s"}}>
            Handcrafted<br />
            <span className="text-[#e8c98a]">Daily.</span><br />
            Gone by noon.
          </h1>
          <p className="text-white/60 max-w-md text-lg leading-relaxed mb-10 animate-fade-in" style={{animationDelay: "0.2s"}}>
            Freshly baked artisan sourdough and flaky butter croissants, made from scratch every morning right here in Dartmouth.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-in" style={{animationDelay: "0.3s"}}>
            <button onClick={() => scrollTo("Menu")} className="bg-[#e8c98a] text-[#0e0c0a] text-sm tracking-[0.15em] uppercase font-semibold px-8 py-4 hover:bg-white transition-colors">
              See Today's Menu
            </button>
            <button onClick={() => scrollTo("Gallery")} className="border border-white/20 text-white/70 text-sm tracking-[0.15em] uppercase px-8 py-4 hover:border-white/50 hover:text-white transition-colors">
              View Gallery
            </button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <Icon name="ChevronDown" size={20} className="text-white/30" />
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="border-y border-white/8 bg-[#13110e]">
        <div className="container mx-auto px-8 max-w-5xl grid grid-cols-2 md:grid-cols-4 divide-x divide-white/8">
          {[["6am", "Baked fresh"], ["100%", "Artisan made"], ["8+", "Years in Dartmouth"], ["5★", "Average rating"]].map(([val, label]) => (
            <div key={val} className="py-8 px-6 text-center">
              <div className="font-display text-3xl text-[#e8c98a] mb-1">{val}</div>
              <div className="text-xs tracking-widest uppercase text-white/40">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* GALLERY */}
      <section
        ref={(el) => { sectionRefs.current["Gallery"] = el; }}
        id="Gallery"
        className="py-28 container mx-auto px-8 max-w-5xl"
      >
        <div className={`transition-all duration-700 ${isVisible("Gallery") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#e8c98a] text-xs tracking-[0.35em] uppercase mb-3">Our Craft</p>
          <h2 className="font-display text-5xl md:text-6xl mb-16">Today's Specials</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {GALLERY_IMAGES.map((img, i) => (
              <div
                key={i}
                className="group relative overflow-hidden aspect-square"
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0e0c0a]/0 group-hover:bg-[#0e0c0a]/60 transition-colors duration-300 flex items-end p-4">
                  <span className="text-white text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {img.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU */}
      <section
        ref={(el) => { sectionRefs.current["Menu"] = el; }}
        id="Menu"
        className="py-28 bg-[#13110e]"
      >
        <div className={`container mx-auto px-8 max-w-5xl transition-all duration-700 ${isVisible("Menu") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#e8c98a] text-xs tracking-[0.35em] uppercase mb-3">What We Bake</p>
          <h2 className="font-display text-5xl md:text-6xl mb-12">Our Menu</h2>
          <div className="flex gap-1 mb-12 flex-wrap">
            {MENU_ITEMS.map(({ category }) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 text-xs tracking-[0.15em] uppercase transition-all ${
                  activeCategory === category
                    ? "bg-[#e8c98a] text-[#0e0c0a] font-semibold"
                    : "border border-white/15 text-white/50 hover:border-white/30 hover:text-white/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          {MENU_ITEMS.filter(({ category }) => category === activeCategory).map(({ items }) => (
            <div key={activeCategory} className="space-y-0 divide-y divide-white/8">
              {items.map((item, i) => (
                <div key={i} className="flex items-center justify-between py-6 group">
                  <div>
                    <h3 className="font-display text-xl text-white group-hover:text-[#e8c98a] transition-colors">{item.name}</h3>
                    <p className="text-white/40 text-sm mt-1">{item.desc}</p>
                  </div>
                  <div className="text-[#e8c98a] font-display text-2xl ml-8">{item.price}</div>
                </div>
              ))}
            </div>
          ))}
          <div className="mt-12 p-6 border border-[#e8c98a]/20 bg-[#e8c98a]/5">
            <p className="text-[#e8c98a] text-xs tracking-widest uppercase mb-1">Daily Special</p>
            <p className="text-white/60 text-sm">Menu changes daily based on what's freshest. Follow us on Instagram or visit in person to see today's full spread.</p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        ref={(el) => { sectionRefs.current["About"] = el; }}
        id="About"
        className="py-28"
      >
        <div className={`container mx-auto px-8 max-w-5xl transition-all duration-700 ${isVisible("About") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#e8c98a] text-xs tracking-[0.35em] uppercase mb-3">Our Story</p>
              <h2 className="font-display text-5xl md:text-6xl mb-8 leading-tight">Made with<br />patience &amp;<br />precision.</h2>
              <p className="text-white/55 leading-relaxed mb-6">
                We started Dartmouth Bakes in 2018 with one belief: that proper bread takes time. Our sourdoughs ferment for 72 hours. Our croissants are laminated by hand with pure French butter, folded into 27 layers.
              </p>
              <p className="text-white/55 leading-relaxed mb-10">
                Every morning we arrive before dawn, fire the ovens, and bake everything fresh. We sell out most days — and we consider that the highest compliment.
              </p>
              <div className="flex items-center gap-4 text-white/40 text-sm">
                <Icon name="MapPin" size={14} className="text-[#e8c98a]" />
                <span>14 Foss Street, Dartmouth, Devon TQ6 9DR</span>
              </div>
              <div className="flex items-center gap-4 text-white/40 text-sm mt-3">
                <Icon name="Clock" size={14} className="text-[#e8c98a]" />
                <span>Tue–Sun · 7:30am until sold out</span>
              </div>
            </div>
            <div className="relative">
              <img src={DISPLAY_IMG} alt="Bakery display" className="w-full aspect-[4/5] object-cover" />
              <div className="absolute -bottom-4 -left-4 bg-[#e8c98a] text-[#0e0c0a] px-6 py-4">
                <div className="font-display text-3xl">72hr</div>
                <div className="text-xs tracking-widest uppercase font-semibold mt-0.5">Fermentation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        ref={(el) => { sectionRefs.current["Testimonials"] = el; }}
        id="Testimonials"
        className="py-28 bg-[#13110e]"
      >
        <div className={`container mx-auto px-8 max-w-5xl transition-all duration-700 ${isVisible("Testimonials") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#e8c98a] text-xs tracking-[0.35em] uppercase mb-3">Reviews</p>
          <h2 className="font-display text-5xl md:text-6xl mb-16">What people say</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="p-8 border border-white/8 bg-[#0e0c0a] hover:border-[#e8c98a]/30 transition-colors duration-300"
              >
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Icon key={j} name="Star" size={14} className="text-[#e8c98a] fill-[#e8c98a]" />
                  ))}
                </div>
                <p className="text-white/70 leading-relaxed mb-6 text-sm">"{t.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#e8c98a]/20 flex items-center justify-center text-[#e8c98a] text-xs font-semibold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">{t.name}</div>
                    <div className="text-white/30 text-xs">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <div className="font-display text-6xl text-[#e8c98a] mb-2">4.9</div>
            <div className="flex justify-center gap-1 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon key={i} name="Star" size={16} className="text-[#e8c98a] fill-[#e8c98a]" />
              ))}
            </div>
            <p className="text-white/30 text-xs tracking-widest uppercase">Based on 340+ reviews</p>
          </div>
        </div>
      </section>

      {/* ORDER */}
      <section
        ref={(el) => { sectionRefs.current["Order"] = el; }}
        id="Order"
        className="py-28 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <img src={CROISSANT_IMG} alt="Croissants" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0e0c0a] via-transparent to-[#0e0c0a]" />
        </div>
        <div className={`relative z-10 container mx-auto px-8 max-w-3xl text-center transition-all duration-700 ${isVisible("Order") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#e8c98a] text-xs tracking-[0.35em] uppercase mb-4">Reserve Your Loaf</p>
          <h2 className="font-display text-5xl md:text-7xl mb-6 leading-tight">Don't miss out.<br />Order ahead.</h2>
          <p className="text-white/50 max-w-xl mx-auto mb-12 text-lg leading-relaxed">
            Pre-order your favourites before 6pm for next morning collection. We bake to order — guarantee yours before the queue.
          </p>
          <div className="grid md:grid-cols-2 gap-4 max-w-lg mx-auto">
            <input
              type="text"
              placeholder="Your name"
              className="w-full bg-white/5 border border-white/15 text-white placeholder:text-white/25 px-5 py-4 text-sm focus:outline-none focus:border-[#e8c98a]/50 transition-colors"
            />
            <input
              type="tel"
              placeholder="Phone / WhatsApp"
              className="w-full bg-white/5 border border-white/15 text-white placeholder:text-white/25 px-5 py-4 text-sm focus:outline-none focus:border-[#e8c98a]/50 transition-colors"
            />
          </div>
          <div className="mt-4 max-w-lg mx-auto">
            <textarea
              placeholder="What would you like? (e.g. 1 sourdough, 2 croissants…)"
              rows={3}
              className="w-full bg-white/5 border border-white/15 text-white placeholder:text-white/25 px-5 py-4 text-sm focus:outline-none focus:border-[#e8c98a]/50 transition-colors resize-none"
            />
          </div>
          <button className="mt-6 bg-[#e8c98a] text-[#0e0c0a] text-sm tracking-[0.15em] uppercase font-semibold px-12 py-4 hover:bg-white transition-colors w-full md:w-auto">
            Place My Order
          </button>
        </div>
      </section>

      {/* CONTACT */}
      <section
        ref={(el) => { sectionRefs.current["Contact"] = el; }}
        id="Contact"
        className="py-28 bg-[#13110e]"
      >
        <div className={`container mx-auto px-8 max-w-5xl transition-all duration-700 ${isVisible("Contact") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-1">
              <p className="text-[#e8c98a] text-xs tracking-[0.35em] uppercase mb-3">Find Us</p>
              <h2 className="font-display text-4xl mb-8 leading-tight">Come<br />say hello.</h2>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-white/40 text-xs tracking-widest uppercase mb-2">
                    <Icon name="MapPin" size={12} className="text-[#e8c98a]" /> Address
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">14 Foss Street<br />Dartmouth, Devon<br />TQ6 9DR</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-white/40 text-xs tracking-widest uppercase mb-2">
                    <Icon name="Clock" size={12} className="text-[#e8c98a]" /> Hours
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">Tue – Friday · 7:30am – 2pm<br />Sat – Sunday · 7:30am – 1pm<br />Monday · Closed</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-white/40 text-xs tracking-widest uppercase mb-2">
                    <Icon name="Phone" size={12} className="text-[#e8c98a]" /> Contact
                  </div>
                  <p className="text-white/70 text-sm">hello@dartmouthbakes.co.uk</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-2 border border-white/8 p-8">
              <h3 className="font-display text-2xl mb-6">Send us a message</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Name" className="w-full bg-white/3 border border-white/10 text-white placeholder:text-white/25 px-4 py-3 text-sm focus:outline-none focus:border-[#e8c98a]/40 transition-colors" />
                <input type="email" placeholder="Email" className="w-full bg-white/3 border border-white/10 text-white placeholder:text-white/25 px-4 py-3 text-sm focus:outline-none focus:border-[#e8c98a]/40 transition-colors" />
                <textarea rows={4} placeholder="Your message…" className="w-full bg-white/3 border border-white/10 text-white placeholder:text-white/25 px-4 py-3 text-sm focus:outline-none focus:border-[#e8c98a]/40 transition-colors resize-none" />
                <button className="bg-[#e8c98a] text-[#0e0c0a] text-xs tracking-[0.15em] uppercase font-semibold px-8 py-3 hover:bg-white transition-colors">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/8 py-10">
        <div className="container mx-auto px-8 max-w-5xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-display text-lg tracking-[0.2em] uppercase text-[#e8c98a]">
            Dartmouth<span className="text-white/30 mx-2">×</span>Bakes
          </div>
          <p className="text-white/25 text-xs tracking-widest">© 2026 Dartmouth Bakes · Handcrafted in Devon</p>
          <div className="flex items-center gap-6 text-white/30 text-xs tracking-widest uppercase">
            <button onClick={() => scrollTo("Menu")} className="hover:text-[#e8c98a] transition-colors">Menu</button>
            <button onClick={() => scrollTo("Order")} className="hover:text-[#e8c98a] transition-colors">Order</button>
            <button onClick={() => scrollTo("Contact")} className="hover:text-[#e8c98a] transition-colors">Contact</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
