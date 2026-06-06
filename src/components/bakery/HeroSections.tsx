import { useState } from "react";
import Icon from "@/components/ui/icon";

const IMG_CHEESECAKE = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/4f069300-191d-49ab-82f5-17f13193cc8f.jpg";
const IMG_ASSORTED = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/bb7ea888-7176-4436-9e88-eafe450c520a.jpg";
const IMG_CAKE = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/c36dc05e-727d-4add-ad76-996f7b67fb1b.jpg";
const IMG_CUPCAKES = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/9ae8440d-471a-4d28-8ff3-caa5b802b029.jpg";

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

const GALLERY = [
  { src: IMG_CHEESECAKE, label: "Signature Cheesecakes" },
  { src: IMG_ASSORTED, label: "Specialty Desserts" },
  { src: IMG_CAKE, label: "Celebration Cakes" },
  { src: IMG_CUPCAKES, label: "Cupcake Collections" },
  { src: IMG_CHEESECAKE, label: "Mini Samplers" },
  { src: IMG_ASSORTED, label: "Custom Orders" },
];

interface HeroSectionsProps {
  sectionRef: (id: string) => (el: HTMLElement | null) => void;
  scrollTo: (id: string) => void;
  vis: (id: string) => boolean;
}

export default function HeroSections({ sectionRef, scrollTo, vis }: HeroSectionsProps) {
  const [activeCategory, setActiveCategory] = useState("Cheesecakes");

  return (
    <>
      {/* HERO */}
      <section
        ref={sectionRef("Home")}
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
        ref={sectionRef("Menu")}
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
        ref={sectionRef("Gallery")}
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
    </>
  );
}
