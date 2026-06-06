import Icon from "@/components/ui/icon";

const IMG_LOGO = "https://cdn.ezst.app/projects/0dc24af4-1774-4185-92f2-9ccc38e13fa9/files/afc004fb-24c6-4324-a324-78a808805e28.jpg";
const NAV_LINKS = ["Home", "Menu", "Products", "Reviews", "Contact"];

interface NavbarProps {
  activeSection: string;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  scrollTo: (id: string) => void;
}

export default function Navbar({ activeSection, menuOpen, setMenuOpen, scrollTo }: NavbarProps) {
  return (
    <>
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
    </>
  );
}

export { NAV_LINKS };
