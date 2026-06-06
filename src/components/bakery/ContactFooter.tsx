import Icon from "@/components/ui/icon";

const IMG_LOGO = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/afc004fb-24c6-4324-a324-78a808805e28.jpg";
const NAV_LINKS = ["Home", "Menu", "Products", "Reviews", "Contact"];

interface ContactFooterProps {
  sectionRef: (id: string) => (el: HTMLElement | null) => void;
  scrollTo: (id: string) => void;
  vis: (id: string) => boolean;
}

export default function ContactFooter({ sectionRef, scrollTo, vis }: ContactFooterProps) {
  return (
    <>
      {/* CONTACT */}
      <section
        ref={sectionRef("Contact")}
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
              <div className="mt-10 space-y-3">
                <div className="p-5 bg-[#fdf0e8] rounded-2xl border border-[#e8c9a8]">
                  <p className="text-[#c5693a] text-xs tracking-widest uppercase font-semibold mb-2">Pickup & Delivery</p>
                  <p className="text-[#7a6858] text-sm">In-store pickup and local delivery available across Dartmouth & Halifax. Order online or call us directly.</p>
                </div>
                <div className="p-5 bg-[#fdf0e8] rounded-2xl border border-[#e8c9a8]">
                  <p className="text-[#c5693a] text-xs tracking-widest uppercase font-semibold mb-2">Retail · Wholesale · Catering</p>
                  <p className="text-[#7a6858] text-sm">We serve individuals, businesses and events of all sizes. Contact us for wholesale pricing and catering packages.</p>
                </div>
              </div>
            </div>
            <div className="bg-[#faf7f4] rounded-3xl p-8 border border-[#f0e4d6]">
              <h3 className="font-display text-2xl text-[#1a1410] mb-2">Place an order</h3>
              <p className="text-[#9a8878] text-sm mb-6">Fill in the form and we'll get back to you within 24 hours to confirm your order.</p>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full bg-white border border-[#e8d5c0] text-[#1a1410] placeholder:text-[#c4b0a0] px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#c5693a] transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="w-full bg-white border border-[#e8d5c0] text-[#1a1410] placeholder:text-[#c4b0a0] px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#c5693a] transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-white border border-[#e8d5c0] text-[#1a1410] placeholder:text-[#c4b0a0] px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#c5693a] transition-colors"
                />
                <select className="w-full bg-white border border-[#e8d5c0] text-[#7a6858] px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#c5693a] transition-colors">
                  <option value="">What are you ordering?</option>
                  <option>Haligonian Bundle (with decoration)</option>
                  <option>Haligonian Bundle (no decoration)</option>
                  <option>Custom Cake</option>
                  <option>Cheesecake</option>
                  <option>Cupcakes</option>
                  <option>Mini Cake / Cheesecake Sampler</option>
                  <option>Scones / Macarons</option>
                  <option>Corporate / Wholesale</option>
                  <option>Catering / Event</option>
                  <option>Other</option>
                </select>
                <select className="w-full bg-white border border-[#e8d5c0] text-[#7a6858] px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#c5693a] transition-colors">
                  <option value="">Pickup or Delivery?</option>
                  <option>Pickup — 50 Eileen Stubbs Ave, Dartmouth</option>
                  <option>Delivery — Dartmouth / Halifax</option>
                </select>
                <textarea
                  rows={3}
                  placeholder="Occasion, date needed, flavour preferences, special requests…"
                  className="w-full bg-white border border-[#e8d5c0] text-[#1a1410] placeholder:text-[#c4b0a0] px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#c5693a] transition-colors resize-none"
                />
                <button className="w-full bg-[#c5693a] text-white text-sm tracking-wider uppercase font-semibold py-4 rounded-xl hover:bg-[#a8562e] transition-colors">
                  Submit Order Request
                </button>
                <p className="text-[#c4b0a0] text-xs text-center">We'll confirm availability and payment details by phone or email.</p>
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
    </>
  );
}