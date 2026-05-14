import { useEffect, useRef, useState } from "react";

export const ScrollReveal = ({
  children,
  className = "",
  yOffset = 50,
  duration = 700,
}: {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
  duration?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: "0px 0px -15% 0px", // Trigger slightly before it hits the bottom
        threshold: 0.1, // Toggles precisely when 10% blocks enter/leave view
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all ${className}`}
      style={{
        transform: inView ? "translateY(0)" : `translateY(${yOffset}px)`,
        opacity: inView ? 1 : 0,
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {children}
    </div>
  );
};
