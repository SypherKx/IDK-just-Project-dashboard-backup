import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projectsData } from "@/data/projects";


export const Portfolio = () => {
  return (
    <section id="work" className="relative py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex items-end justify-between mb-12 md:mb-20 gap-8 flex-wrap">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Selected Work / 2024–2025</p>
            <h2 className="font-display uppercase text-6xl md:text-8xl lg:text-9xl text-foreground leading-[0.92] pb-2">
              Recent<br/>Projects.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground text-base leading-relaxed">
            A handful of recent flagship builds, each engineered for speed, conversion and a story worth telling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-[280px] md:auto-rows-[320px]">
          {projectsData.map((p) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative overflow-hidden rounded-2xl bg-card ${p.span}`}
            >
              <img
                src={p.image}
                alt={`${p.title}, ${p.category}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent" />

              <div className="absolute top-5 left-5 right-5 flex items-start justify-between">
                <span className="text-[10px] uppercase tracking-widest font-bold bg-background/80 backdrop-blur text-foreground px-3 py-1.5 rounded-full">
                  {p.category}
                </span>
                <span className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center -translate-y-1 translate-x-1 opacity-0 group-hover:opacity-100 transition-all">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="font-display uppercase text-3xl md:text-4xl text-foreground leading-tight">{p.title}</h3>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">↗ View live · {p.year}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Minimal "View More" */}
        <div className="mt-16 flex justify-center">
          <Link
            to="/work"
            className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.25em] font-semibold text-foreground border-b border-foreground/30 hover:border-primary hover:text-primary pb-1.5 transition-colors"
          >
            View all projects
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};
