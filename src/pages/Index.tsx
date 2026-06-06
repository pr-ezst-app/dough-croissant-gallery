import { useState, useEffect, useRef } from "react";
import Icon from "@/components/ui/icon";

const IMG_LOGO = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/afc004fb-24c6-4324-a324-78a808805e28.jpg";
const IMG_CHEESECAKE = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/4f069300-191d-49ab-82f5-17f13193cc8f.jpg";
const IMG_ASSORTED = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/bb7ea888-7176-4436-9e88-eafe450c520a.jpg";
const IMG_CAKE = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/c36dc05e-727d-4add-ad76-996f7b67fb1b.jpg";
const IMG_CUPCAKES = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/9ae8440d-471a-4d28-8ff3-caa5b802b029.jpg";

const NAV_LINKS = ["Home", "Menu", "Products", "Reviews", "Contact"];

const MENU_CATEGORIES = [
  {
    name: "Cheesecakes",
    emoji: "🍰",
    items: [
      { name: "Chocolate Cheesecake", desc: "Rich dark chocolate ganache on a chocolate cookie crust", price: "from $35" },
      { name: "Passion Fruit Cheesecake", desc: "Tropical passion fruit glaze, light & tangy", price: "from $35" },
      { name: "Salted Caramel Cheesecake", desc: "Buttery caramel ribbons, fleur de sel finish", price: "from $35" },
      { name: "Peanut Butter Cheesecake", desc: "Silky peanut butter mousse, chocolate drizzle", price: "from $35" },
    ],
  },
  {
    name: "Layer Cakes",
    emoji: "🎂",
    items: [
      { name: "The Darkside", desc: "Triple chocolate mousse, deeply indulgent", price: "from $60" },
      { name: "White Chocolate Raspberry", desc: "Fluffy layers, fresh raspberry compote", price: "from $60" },
      { name: "Rainbow Haven", desc: "Vibrant rainbow layers, vanilla buttercream", price: "from $55" },
      { name: "Lemon Blueberry", desc: "Bright lemon curd, wild blueberry compote", price: "from $55" },
    ],
  },
  {
    name: "Cupcakes & Minis",
    emoji: "🧁",
    items: [
      { name: "Cupcake Dozen", desc: "Choice of flavors, swirled buttercream, custom decoration", price: "from $36" },
      { name: "Mini Cake Sampler", desc: "Assorted mini cakes — perfect for events", price: "from $40" },
      { name: "Mini Cheesecake Sampler", desc: "6 flavors, individually portioned", price: "from $30" },
      { name: "Blueberry Scones", desc: "Buttery, sweet, legendary. Order early — sell out fast!", price: "from $12" },
    ],
  },
];

const PRODUCTS = [
  { name: "Haligonian 10\"", sub: "Serves 16–20 · With decoration", price: "$100", img: IMG_CAKE, tag: "Popular" },
  { name: "Haligonian 8\"", sub: "Serves 10–12 · With decoration", price: "$80", img: IMG_CHEESECAKE, tag: "" },
  { name: "Haligonian 7\"", sub: "Serves 6–8 · With decoration", price: "$70", img: IMG_ASSORTED, tag: "" },
  { name: "Haligonian 10\"", sub: "Serves 16–20 · No decoration", price: "$85", img: IMG_CAKE, tag: "" },
  { name: "Haligonian 8\"", sub: "Serves 10–12 · No decoration", price: "$70", img: IMG_ASSORTED, tag: "" },
  { name: "Haligonian 7\"", sub: "Serves 6–8 · No decoration", price: "$60", img: IMG_CUPCAKES, tag: "Best value" },
];

const REVIEWS = [
  { name: "Aabir A.", stars: 5, text: "Ordered twice and never disappointed — fresh, tasty, and perfect for any occasion. Would recommend to anyone!", date: "3 months ago" },
  { name: "M C", stars: 5, text: "Dennis and his team were extremely responsive and delivered a custom cake that exceeded expectations and tasted fantastic.", date: "4 months ago" },
  { name: "Ayesha B.", stars: 5, text: "Ordering from Delectable Desserts was another level!! Absolutely delicious — a cake you'd want for multiple days after a birthday.", date: "11 months ago" },
  { name: "Colleen C.", stars: 5, text: "Melt in your mouth, fluffy cream, variety of flavors. And their blueberry scones are out of this world. Like nothing I've ever tasted.", date: "3 years ago" },
  { name: "Gillian P.", stars: 5, text: "I ordered a large bundle for a 60th birthday — carrot cake, cupcakes, cookies, macaroons, tarts and scones. Each and every one a delight!", date: "a year ago" },
  { name: "Jim F.", stars: 5, text: "Called on VERY short notice — previous vendor fell through for my daughter's wedding. Within 3 hours Dennis had the order ready. Incredible!", date: "3 years ago" },
];

const GALLERY = [
  { src: IMG_CHEESECAKE, label: "Signature Cheesecakes" },
  { src: IMG_ASSORTED, label: "Specialty Desserts" },
  { src: IMG_CAKE, label: "Celebration Cakes" },
  { src: IMG_CUPCAKES, label: "Cupcake Collections" },
  { src: IMG_CHEESECAKE, label: "Mini Samplers" },
  { src: IMG_ASSORTED, label: "Custom Orders" },
];

export default function Index() {
  const [activeSection, setActiveSection] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Cheesecakes");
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

  const vis = (id: string) => visibleSections.has(id);

  return (
    <div className="bg-[#faf7f4] text-[#1a1410] font-body min-h-screen">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#e8d5c0]/60">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <button onClick={() => scrollTo("Home")} className="flex items-center gap-2.5">
            <img src={IMG_LOGO} alt="Delectable Desserts Logo" className="w-10 h-10 rounded-full object-cover border border-[#e8d5c0]" />
            <span className="font-display text-base font-semibold text-[#1a1410] tracking-tight hidden sm:block">Delectable Desserts</span>
          </button>
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className={`text-xs tracking-[0.1em] uppercase font-medium transition-colors ${activeSection === link ? "text-[#c5693a]" : "text-[#7a6858] hover:text-[#c5693a]"}`}
              >
                {link}
              </button>
            ))}
          </div>
          <a
            href="https://delectabledesserts.ca"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block bg-[#c5693a] text-white text-xs tracking-widest uppercase font-semibold px-5 py-2.5 rounded-full hover:bg-[#a8562e] transition-colors"
          >
            Order Now
          </a>
          <button className="md:hidden text-[#7a6858]" onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? "X" : "Menu"} size={22} />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8">
          {NAV_LINKS.map((link) => (
            <button key={link} onClick={() => scrollTo(link)} className="font-display text-2xl text-[#1a1410] hover:text-[#c5693a] transition-colors">
              {link}
            </button>
          ))}
          <a href="https://delectabledesserts.ca" target="_blank" rel="noopener noreferrer" className="mt-2 bg-[#c5693a] text-white text-sm tracking-widest uppercase font-semibold px-8 py-3 rounded-full">
            Order Now
          </a>
        </div>
      )}

      {/* HERO */}
      <section
        ref={(el) => { sectionRefs.current["Home"] = el; }}
        id="Home"
        className="relative min-h-screen pt-16 flex items-center overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[55%] h-full">
          <img src={IMG_CHEESECAKE} alt="Cheesecake" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#faf7f4] via-[#faf7f4]/70 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#faf7f4]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-[#fdf0e8] border border-[#e8c9a8] text-[#c5693a] text-xs tracking-widest uppercase font-semibold px-4 py-2 rounded-full mb-8">
              <Icon name="Star" size={11} className="fill-[#c5693a] text-[#c5693a]" />
              4.9 · 122 Reviews · Dartmouth, NS
            </div>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.0] font-light mb-6 text-[#1a1410]">
              Life is sweeter<br />
              <span className="italic text-[#c5693a]">with cake.</span>
            </h1>
            <p className="text-[#7a6858] text-lg leading-relaxed mb-10 max-w-md">
              Specialty cheesecakes, mousse cakes, cupcakes & more — handcrafted for every celebration in Dartmouth, Nova Scotia.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://delectabledesserts.ca" target="_blank" rel="noopener noreferrer" className="bg-[#c5693a] text-white text-sm tracking-wider uppercase font-semibold px-8 py-4 rounded-full hover:bg-[#a8562e] transition-colors">
                Shop Now
              </a>
              <button onClick={() => scrollTo("Menu")} className="border border-[#c5693a] text-[#c5693a] text-sm tracking-wider uppercase font-semibold px-8 py-4 rounded-full hover:bg-[#fdf0e8] transition-colors">
                View Menu
              </button>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-6 text-[#7a6858] text-sm">
              <div className="flex items-center gap-2">
                <Icon name="MapPin" size={14} className="text-[#c5693a]" />
                <span>50 Eileen Stubbs Ave, Unit 112</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Clock" size={14} className="text-[#c5693a]" />
                <span>Open · Closes 3 pm</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="bg-[#c5693a]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
          {[["4.9★", "Google Rating"], ["122+", "Reviews"], ["$10–60", "Price Range"], ["Pickup & Delivery", "Order Options"]].map(([val, label]) => (
            <div key={label} className="py-6 px-6 text-center">
              <div className="font-display text-2xl text-white font-medium mb-0.5">{val}</div>
              <div className="text-xs tracking-widest uppercase text-white/60">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* MENU */}
      <section
        ref={(el) => { sectionRefs.current["Menu"] = el; }}
        id="Menu"
        className="py-28"
      >
        <div className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${vis("Menu") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-center mb-14">
            <p className="text-[#c5693a] text-xs tracking-[0.35em] uppercase font-semibold mb-3">What We Make</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1410]">Our Specialties</h2>
          </div>
          <div className="flex justify-center gap-2 mb-12 flex-wrap">
            {MENU_CATEGORIES.map(({ name, emoji }) => (
              <button
                key={name}
                onClick={() => setActiveCategory(name)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === name
                    ? "bg-[#c5693a] text-white shadow-md"
                    : "bg-white border border-[#e8d5c0] text-[#7a6858] hover:border-[#c5693a] hover:text-[#c5693a]"
                }`}
              >
                {emoji} {name}
              </button>
            ))}
          </div>
          {MENU_CATEGORIES.filter(({ name }) => name === activeCategory).map(({ items }) => (
            <div key={activeCategory} className="grid md:grid-cols-2 gap-4">
              {items.map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 border border-[#f0e4d6] hover:border-[#c5693a]/30 hover:shadow-md transition-all group">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl text-[#1a1410] group-hover:text-[#c5693a] transition-colors mb-1">{item.name}</h3>
                      <p className="text-[#9a8878] text-sm leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="text-[#c5693a] font-semibold text-sm whitespace-nowrap mt-0.5">{item.price}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY STRIP */}
      <section
        ref={(el) => { sectionRefs.current["Gallery"] = el; }}
        id="Gallery"
        className="py-8 bg-[#f5ede4]"
      >
        <div className={`transition-all duration-700 ${vis("Gallery") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <div className="flex gap-3 px-6 overflow-x-auto pb-4 max-w-6xl mx-auto">
            {GALLERY.map((img, i) => (
              <div key={i} className="group relative flex-shrink-0 w-56 h-56 overflow-hidden rounded-2xl">
                <img src={img.src} alt={img.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="text-white text-xs font-medium">{img.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        ref={(el) => { sectionRefs.current["Products"] = el; }}
        id="Products"
        className="py-28 bg-white"
      >
        <div className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${vis("Products") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-center mb-14">
            <p className="text-[#c5693a] text-xs tracking-[0.35em] uppercase font-semibold mb-3">Order Online</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1410]">The Haligonian</h2>
            <p className="text-[#9a8878] mt-4 max-w-md mx-auto">Our signature celebration bundles — pickup or delivery across Dartmouth & Halifax.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCTS.map((p, i) => (
              <div key={i} className="bg-[#faf7f4] rounded-2xl overflow-hidden border border-[#f0e4d6] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className="relative h-48 overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {p.tag && (
                    <div className="absolute top-3 left-3 bg-[#c5693a] text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {p.tag}
                    </div>
                  )}
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-lg text-[#1a1410] font-medium">{p.name}</h3>
                    <p className="text-[#9a8878] text-xs mt-0.5">{p.sub}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-[#c5693a] font-bold text-xl">{p.price}</div>
                    <a href="https://delectabledesserts.ca" target="_blank" rel="noopener noreferrer" className="mt-1 text-xs text-[#c5693a] underline underline-offset-2 hover:text-[#a8562e] transition-colors">
                      Order
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-[#9a8878] text-sm mb-4">Need something custom? We do custom cakes, corporate events & wholesale orders.</p>
            <button onClick={() => scrollTo("Contact")} className="border border-[#c5693a] text-[#c5693a] text-sm tracking-wider uppercase font-semibold px-8 py-3 rounded-full hover:bg-[#fdf0e8] transition-colors">
              Request Custom Order
            </button>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section
        ref={(el) => { sectionRefs.current["Reviews"] = el; }}
        id="Reviews"
        className="py-28 bg-[#faf7f4]"
      >
        <div className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${vis("Reviews") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-center mb-6">
            <p className="text-[#c5693a] text-xs tracking-[0.35em] uppercase font-semibold mb-3">What Customers Say</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1410]">People love us</h2>
          </div>
          <div className="flex items-center justify-center gap-2 mb-14">
            {Array.from({ length: 5 }).map((_, i) => (
              <Icon key={i} name="Star" size={20} className="text-[#f5a623] fill-[#f5a623]" />
            ))}
            <span className="font-display text-2xl font-semibold text-[#1a1410] ml-2">4.9</span>
            <span className="text-[#9a8878] text-sm ml-1">· 122 Google Reviews</span>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REVIEWS.map((r, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-[#f0e4d6] hover:shadow-md transition-shadow">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: r.stars }).map((_, j) => (
                    <Icon key={j} name="Star" size={13} className="text-[#f5a623] fill-[#f5a623]" />
                  ))}
                </div>
                <p className="text-[#4a3c30] text-sm leading-relaxed mb-5">"{r.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#fdf0e8] flex items-center justify-center text-[#c5693a] text-sm font-bold">
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="text-[#1a1410] text-sm font-semibold">{r.name}</div>
                    <div className="text-[#9a8878] text-xs">{r.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href="https://www.google.com/maps/place/Delectable+Desserts+Specialty+Bakery/@44.6772,-63.5922,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#c5693a] text-sm font-semibold hover:underline"
            >
              <Icon name="ExternalLink" size={14} />
              Read all 122 reviews on Google
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        ref={(el) => { sectionRefs.current["Contact"] = el; }}
        id="Contact"
        className="py-28 bg-white"
      >
        <div className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${vis("Contact") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-[#c5693a] text-xs tracking-[0.35em] uppercase font-semibold mb-3">Get in Touch</p>
              <h2 className="font-display text-5xl font-light text-[#1a1410] mb-8 leading-tight">
                Let's create<br />something<br /><span className="italic text-[#c5693a]">delectable.</span>
              </h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#fdf0e8] flex items-center justify-center flex-shrink-0">
                    <Icon name="MapPin" size={16} className="text-[#c5693a]" />
                  </div>
                  <div>
                    <div className="text-xs tracking-widest uppercase text-[#9a8878] mb-1">Location</div>
                    <a href="https://maps.google.com/?q=50+Eileen+Stubbs+Ave+Unit+112+Dartmouth+NS" target="_blank" rel="noopener noreferrer" className="text-[#1a1410] text-sm leading-relaxed hover:text-[#c5693a] transition-colors">50 Eileen Stubbs Ave, Unit 112<br />Dartmouth, NS B3B 0M7</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#fdf0e8] flex items-center justify-center flex-shrink-0">
                    <Icon name="Clock" size={16} className="text-[#c5693a]" />
                  </div>
                  <div>
                    <div className="text-xs tracking-widest uppercase text-[#9a8878] mb-1">Hours</div>
                    <p className="text-[#1a1410] text-sm">Open daily · Closes 3:00 pm</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#fdf0e8] flex items-center justify-center flex-shrink-0">
                    <Icon name="Phone" size={16} className="text-[#c5693a]" />
                  </div>
                  <div>
                    <div className="text-xs tracking-widest uppercase text-[#9a8878] mb-1">Phone</div>
                    <a href="tel:+19024682700" className="text-[#1a1410] text-sm hover:text-[#c5693a] transition-colors">(902) 468-2700</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#fdf0e8] flex items-center justify-center flex-shrink-0">
                    <Icon name="Globe" size={16} className="text-[#c5693a]" />
                  </div>
                  <div>
                    <div className="text-xs tracking-widest uppercase text-[#9a8878] mb-1">Website</div>
                    <a href="https://delectabledesserts.ca" target="_blank" rel="noopener noreferrer" className="text-[#1a1410] text-sm hover:text-[#c5693a] transition-colors">delectabledesserts.ca</a>
                  </div>
                </div>
              </div>
              <div className="mt-10 p-5 bg-[#fdf0e8] rounded-2xl border border-[#e8c9a8]">
                <p className="text-[#c5693a] text-xs tracking-widest uppercase font-semibold mb-2">Pickup & Delivery</p>
                <p className="text-[#7a6858] text-sm">We offer in-store pickup and local delivery across Dartmouth & Halifax. Wholesale and catering available.</p>
              </div>
            </div>
            <div className="bg-[#faf7f4] rounded-3xl p-8 border border-[#f0e4d6]">
              <h3 className="font-display text-2xl text-[#1a1410] mb-6">Send a message</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full bg-white border border-[#e8d5c0] text-[#1a1410] placeholder:text-[#c4b0a0] px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#c5693a] transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-white border border-[#e8d5c0] text-[#1a1410] placeholder:text-[#c4b0a0] px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#c5693a] transition-colors"
                />
                <select className="w-full bg-white border border-[#e8d5c0] text-[#7a6858] px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#c5693a] transition-colors">
                  <option value="">What are you ordering?</option>
                  <option>Custom Cake</option>
                  <option>Cheesecake</option>
                  <option>Cupcakes</option>
                  <option>Corporate / Wholesale</option>
                  <option>Catering / Event</option>
                  <option>Other</option>
                </select>
                <textarea
                  rows={4}
                  placeholder="Tell us about your occasion, size, flavour preferences…"
                  className="w-full bg-white border border-[#e8d5c0] text-[#1a1410] placeholder:text-[#c4b0a0] px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#c5693a] transition-colors resize-none"
                />
                <button className="w-full bg-[#c5693a] text-white text-sm tracking-wider uppercase font-semibold py-4 rounded-xl hover:bg-[#a8562e] transition-colors">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1a1410] py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-3">
              <img src={IMG_LOGO} alt="Delectable Desserts Logo" className="w-10 h-10 rounded-full object-cover border border-white/20" />
              <div>
                <div className="font-display text-white text-base font-medium">Delectable Desserts</div>
                <div className="text-white/40 text-xs">Specialty Bakery · Dartmouth, NS</div>
              </div>
            </div>
            <div className="flex items-center gap-6 text-white/40 text-xs tracking-widest uppercase">
              {NAV_LINKS.map((link) => (
                <button key={link} onClick={() => scrollTo(link)} className="hover:text-[#c5693a] transition-colors">
                  {link}
                </button>
              ))}
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-white/25 text-xs">© 2026 Delectable Desserts Specialty Bakery · All rights reserved</p>
            <p className="text-white/25 text-xs">
              <a href="tel:+19024682700" className="hover:text-[#c5693a] transition-colors">(902) 468-2700</a>
              {" · "}
              <a href="https://delectabledesserts.ca" target="_blank" rel="noopener noreferrer" className="hover:text-[#c5693a] transition-colors">delectabledesserts.ca</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}