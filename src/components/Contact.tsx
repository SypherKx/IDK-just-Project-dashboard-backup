import { ArrowUpRight, Copy } from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("+917307596052");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-24 md:py-40 bg-background grid-bg overflow-hidden">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40">
        <div className="w-[1100px] h-[1100px] radial-rings" />
      </div>
      <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 text-center">
        <ScrollReveal yOffset={60} duration={800}>
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-6">Let's Build</p>
          <h2 className="font-display uppercase text-6xl md:text-9xl lg:text-[12rem] leading-[0.85]">
            Got a brand<br/>worth <span className="text-primary">building?</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal yOffset={40} duration={1000}>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 items-center justify-center">
            <a
              href="https://wa.me/917307596052?text=Hi%21%20I%20am%20interested%20in%20discussing%20a%20new%20project%20with%20you."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-8 py-5 text-base font-bold uppercase tracking-wider hover:scale-[1.03] transition-transform"
            >
            Start a Project <ArrowUpRight className="w-5 h-5" />
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-3 rounded-full border border-border px-8 py-5 text-base font-bold uppercase tracking-wider hover:bg-secondary transition-colors"
          >
            View work
          </a>
        </div>

        <div className="mt-16 mb-8 flex flex-col md:flex-row items-center justify-center gap-6">
          <a href="tel:+917307596052" className="group">
            <span className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground group-hover:text-primary transition-colors tracking-wide">+91 7307 5960 52</span>
          </a>
          <button 
            onClick={handleCopy}
            className="flex items-center gap-2 px-5 py-3 rounded-full border border-border hover:bg-secondary transition-colors text-xs uppercase tracking-[0.2em] font-medium text-muted-foreground hover:text-foreground"
          >
            <Copy className="w-4 h-4" />
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        </ScrollReveal>
      </div>

      {/* Giant Brutalist Back to Top Bar */}
      <div 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="relative w-full border-t border-border mt-24 hover:bg-primary transition-colors cursor-pointer group"
      >
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 py-10 md:py-16 flex items-center justify-between">
          <span className="font-display uppercase text-4xl md:text-6xl text-foreground group-hover:text-primary-foreground tracking-wide transition-colors duration-300">
            Back to Top
          </span>
          <span className="text-4xl md:text-6xl font-display text-foreground group-hover:text-primary-foreground group-hover:-translate-y-4 transition-all duration-300">
            ↑
          </span>
        </div>
      </div>

      <footer className="relative border-t border-border pt-10 pb-6 mx-auto max-w-[1500px] px-6 md:px-10 flex flex-wrap justify-between gap-4 text-xs uppercase tracking-widest text-muted-foreground">
        <span>© 2025 The Fourth Frame · All rights reserved</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground">Instagram</a>
          <a href="#" className="hover:text-foreground">Dribbble</a>
          <a href="#" className="hover:text-foreground">LinkedIn</a>
        </div>
      </footer>
    </section>
  );
};
