import Icon from "@/components/ui/icon";

const IMG_CHEESECAKE = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/4f069300-191d-49ab-82f5-17f13193cc8f.jpg";
const IMG_ASSORTED = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/bb7ea888-7176-4436-9e88-eafe450c520a.jpg";
const IMG_CAKE = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/c36dc05e-727d-4add-ad76-996f7b67fb1b.jpg";
const IMG_CUPCAKES = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/9ae8440d-471a-4d28-8ff3-caa5b802b029.jpg";

const PRODUCTS = [
  {
    name: "Haligonian 10\"",
    sub: "Serves 16–20 people",
    detail: "With Party Decoration Kit",
    price: "$100",
    img: IMG_CAKE,
    tag: "Popular",
    inStock: true,
  },
  {
    name: "Haligonian 8\"",
    sub: "Serves 10–12 people",
    detail: "With Party Decoration Kit",
    price: "$80",
    img: IMG_CHEESECAKE,
    tag: "",
    inStock: true,
  },
  {
    name: "Haligonian 7\"",
    sub: "Serves 6–8 people",
    detail: "With Party Decoration Kit",
    price: "$70",
    img: IMG_ASSORTED,
    tag: "",
    inStock: true,
  },
  {
    name: "Haligonian 10\"",
    sub: "Serves 16–20 people",
    detail: "No Decoration",
    price: "$85",
    img: IMG_CAKE,
    tag: "",
    inStock: true,
  },
  {
    name: "Haligonian 8\"",
    sub: "Serves 10–12 people",
    detail: "No Decoration",
    price: "$70",
    img: IMG_ASSORTED,
    tag: "",
    inStock: true,
  },
  {
    name: "Haligonian 7\"",
    sub: "Serves 6–8 people",
    detail: "No Decoration",
    price: "$60",
    img: IMG_CUPCAKES,
    tag: "Best value",
    inStock: true,
  },
];

const REVIEWS = [
  {
    name: "Aabir A.",
    stars: 5,
    text: "I have ordered cake from here twice and they have never disappointed — fresh and tasty. Would recommend to anyone looking for a cake for any occasion.",
    date: "3 months ago",
    via: "Delivery",
  },
  {
    name: "M C",
    stars: 5,
    text: "Dennis and his team were extremely responsive and delivered a custom cake that exceeded expectations and tasted fantastic.",
    date: "4 months ago",
    via: "Delivery",
  },
  {
    name: "Ayesha B.",
    stars: 5,
    text: "Ordering from Delectable Desserts was another level!! Absolutely delicious — a cake you'd want to keep having for multiple days after a birthday.",
    date: "11 months ago",
    via: "Delivery · $60–70",
  },
  {
    name: "Colleen C.",
    stars: 5,
    text: "Melt in your mouth, fluffy cream, variety of flavors. Their blueberry scones are out of this world — like nothing I've ever tasted before.",
    date: "3 years ago",
    via: "In store",
  },
  {
    name: "Gillian P.",
    stars: 5,
    text: "I ordered a large bundle for a 60th birthday — carrot cake, cupcakes, cookies, macaroons, small tarts and scones. Each and every one a delight!",
    date: "a year ago",
    via: "Take out · $50–60",
  },
  {
    name: "Jim F.",
    stars: 5,
    text: "Called on VERY short notice — previous vendor fell through for my daughter's garden wedding. Within 3 hours Dennis had the order ready. I can see why they're Small Business of the Year!",
    date: "3 years ago",
    via: "In store",
  },
];

interface ProductsReviewsProps {
  sectionRef: (id: string) => (el: HTMLElement | null) => void;
  scrollTo: (id: string) => void;
  vis: (id: string) => boolean;
}

export default function ProductsReviews({ sectionRef, scrollTo, vis }: ProductsReviewsProps) {
  return (
    <>
      {/* PRODUCTS */}
      <section
        ref={sectionRef("Products")}
        id="Products"
        className="py-28 bg-white"
      >
        <div className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${vis("Products") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-center mb-14">
            <p className="text-[#c5693a] text-xs tracking-[0.35em] uppercase font-semibold mb-3">Order Online</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1410]">The Haligonian</h2>
            <p className="text-[#9a8878] mt-4 max-w-lg mx-auto text-sm leading-relaxed">
              Our signature celebration bundle — available in three sizes, with or without a Party Decoration Kit. Pickup or delivery across Dartmouth & Halifax.
            </p>
          </div>

          {/* Decoration toggle note */}
          <div className="flex justify-center gap-4 mb-10">
            <div className="inline-flex items-center gap-2 bg-[#fdf0e8] border border-[#e8c9a8] text-[#c5693a] text-xs px-4 py-2 rounded-full font-medium">
              🎉 With Party Decoration Kit — balloons, banner & more
            </div>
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
                  {p.inStock && (
                    <div className="absolute top-3 right-3 bg-green-500/90 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                      In stock
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-display text-lg text-[#1a1410] font-medium">{p.name}</h3>
                    <div className="text-[#c5693a] font-bold text-xl">{p.price}</div>
                  </div>
                  <p className="text-[#9a8878] text-xs">{p.sub}</p>
                  <p className="text-[#c5693a] text-xs font-medium mt-0.5">{p.detail}</p>
                  <button
                    onClick={() => scrollTo("Contact")}
                    className="mt-4 w-full bg-[#c5693a] text-white text-xs tracking-wider uppercase font-semibold py-2.5 rounded-xl hover:bg-[#a8562e] transition-colors"
                  >
                    Order This
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-[#9a8878] text-sm mb-4">Need a fully custom cake, corporate catering or wholesale order?</p>
            <button onClick={() => scrollTo("Contact")} className="border border-[#c5693a] text-[#c5693a] text-sm tracking-wider uppercase font-semibold px-8 py-3 rounded-full hover:bg-[#fdf0e8] transition-colors">
              Request Custom Order
            </button>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section
        ref={sectionRef("Reviews")}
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
              <div key={i} className="bg-white rounded-2xl p-6 border border-[#f0e4d6] hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: r.stars }).map((_, j) => (
                    <Icon key={j} name="Star" size={13} className="text-[#f5a623] fill-[#f5a623]" />
                  ))}
                </div>
                <p className="text-[#4a3c30] text-sm leading-relaxed mb-5 flex-1">"{r.text}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#fdf0e8] flex items-center justify-center text-[#c5693a] text-sm font-bold">
                      {r.name[0]}
                    </div>
                    <div>
                      <div className="text-[#1a1410] text-sm font-semibold">{r.name}</div>
                      <div className="text-[#9a8878] text-xs">{r.date}</div>
                    </div>
                  </div>
                  <span className="text-[#c4b0a0] text-xs hidden sm:block">{r.via}</span>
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
    </>
  );
}
