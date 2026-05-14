import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Insights", href: "#insights" },
];

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${scrolled ? "bg-background/95 backdrop-blur border-border" : "bg-transparent border-transparent"} ${open ? "!bg-background !border-transparent backdrop-blur-none" : ""}`}>
      <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 py-5 flex items-center justify-between">
        <a 
          href="/" 
          className="flex items-center gap-3 group z-10"
        >
          <div className="grid grid-cols-2 gap-[3px]">
            <span className="w-2.5 h-2.5 bg-primary"></span>
            <span className="w-2.5 h-2.5 bg-primary/30"></span>
            <span className="w-2.5 h-2.5 bg-primary/30"></span>
            <span className="w-2.5 h-2.5 bg-primary"></span>
          </div>
          <span className="font-display font-bold uppercase tracking-widest text-sm">The Fourth Frame</span>
        </a>

        <nav className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center gap-10 text-sm font-medium tracking-wide uppercase">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-foreground/80 hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex z-10 items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-bold uppercase tracking-wide hover:scale-[1.03] transition-transform"
        >
          Work With Us
        </a>

        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground z-10 relative" aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu rolling down */}
      <div
        className={`md:hidden fixed top-[72px] left-0 right-0 bottom-0 z-40 overflow-hidden bg-background flex flex-col transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top ${
          open ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
        }`}
      >
        <div className="flex-1 overflow-y-auto flex flex-col divide-y divide-border border-t border-border mt-2">
          {links.map((l, i) => (
            <a 
              key={l.label} 
              href={l.href} 
              onClick={() => setOpen(false)}
              className="flex-1 flex items-center px-6 hover:bg-primary hover:text-primary-foreground transition-colors group"
            >
              <div className="flex flex-col w-full text-left">
                <span className="text-[10px] font-sans tracking-widest text-muted-foreground mb-1 group-hover:text-primary-foreground/70">0{i + 1}</span>
                <span className="font-display text-5xl sm:text-6xl uppercase tracking-wider">{l.label}</span>
              </div>
            </a>
          ))}
          <a 
             href="#contact" 
             onClick={() => setOpen(false)} 
             className="px-6 py-8 bg-primary text-primary-foreground flex items-center justify-between group"
          >
            <span className="font-display text-4xl uppercase tracking-widest">Let's Talk</span>
            <span className="text-3xl font-display group-hover:-rotate-45 transition-transform">→</span>
          </a>
        </div>
      </div>
    </header>
  );
};
