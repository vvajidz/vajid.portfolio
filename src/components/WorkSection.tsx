import ScrollFloat from './ScrollFloat';

const projects = [
  {
    title: "RENTWISE",
    subtitle: "Home Renting Platform",
    tech: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Zustand", "Tailwind"],
    highlights: [
      "Full-stack application with clean MVC architecture",
      "Advanced property management with image galleries, reviews & ratings, Geo-location maps",
      "Responsive, modern UI across all devices",
    ],
  },
  {
    title: "FORBI-POS",
    subtitle: "Billing & Business Management",
    tech: ["React", "TypeScript", "Zustand", "shadcn/ui"],
    highlights: [
      "Real-time inventory, invoice generation, GST-compliant billing",
      "Barcode scanning, multi-payment support, auto-invoice printing",
      "Role-based access, sales insights, expense tracking, PDF/Excel exports",
    ],
  },
];

const WorkSection = () => {
  return (
    <section id="work" className="px-6 md:px-16 lg:px-24 py-24 section-divider">
      <ScrollFloat
        animationDuration={1}
        ease="back.inOut(2)"
        scrollStart="center bottom+=50%"
        scrollEnd="bottom bottom-=40%"
        stagger={0.03}
        textClassName="!text-[clamp(2rem,5vw,4rem)] font-black"
      >
        WORKS
      </ScrollFloat>

      <div className="mt-12 space-y-0">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className="border border-border p-8 md:p-12 hover:bg-secondary transition-colors group"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="text-7xl md:text-9xl font-black text-muted-foreground/20 leading-none">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <ScrollFloat
                  animationDuration={1}
                  ease="back.inOut(2)"
                  scrollStart="center bottom+=50%"
                  scrollEnd="bottom bottom-=40%"
                  stagger={0.03}
                  textClassName="!text-[clamp(1.5rem,5vw,3rem)] font-black"
                >
                  {project.title}
                </ScrollFloat>
                <ScrollFloat
                  animationDuration={1}
                  ease="back.inOut(2)"
                  scrollStart="center bottom+=50%"
                  scrollEnd="bottom bottom-=40%"
                  stagger={0.02}
                  textClassName="!text-sm text-muted-foreground tracking-wider uppercase"
                >
                  {project.subtitle}
                </ScrollFloat>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span key={t} className="text-xs font-bold tracking-wider uppercase px-3 py-1 border border-border">
                  {t}
                </span>
              ))}
            </div>

            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="text-muted-foreground text-sm flex items-start gap-3">
                  <span className="text-accent font-bold mt-0.5">→</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkSection;
