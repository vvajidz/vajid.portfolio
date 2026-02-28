import ScrollFloat from './ScrollFloat';
import { ExternalLink } from 'lucide-react';
import Magnet from './Magnet';

const projects = [
  {
    title: "RENTWISE",
    subtitle: "Luxury Home Renting Platform",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
    highlights: [
      "A full-stack luxury property rental platform with filtering, maps, and smooth UI.",
      "Advanced property management with image galleries, reviews & ratings",
      "Geo-location integration for property searching"
    ],
    link: "https://rentwise-gilt.vercel.app/"
  },
  {
    title: "LOCAFY",
    subtitle: "Trusted Home Service Platform",
    tech: ["React.js", "TypeScript", "Node.js", "Express.js"],
    highlights: [
      "Home service booking platform with microservice-based backend",
      "Secure OAuth authentication for user and service providers",
      "Real-time service tracking and booking management"
    ],
    link: "https://locafyy.netlify.app/"
  },
  {
    title: "AJFAN PIZZA",
    subtitle: "Modern Food Delivery Platform",
    tech: ["Next.js", "Tailwind CSS", "Firebase", "Framer Motion"],
    highlights: [
      "Interactive pizza ordering app with real-time order updates",
      "Seamless payment integration and delivery tracking",
      "High-performance frontend with Framer Motion animations"
    ],
    link: "https://www.ajfanpizza.in/"
  },
  {
    title: "DENTA",
    subtitle: "Dental Clinic Appointment System",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    highlights: [
      "Elegant dental appointment booking platform with doctor scheduling",
      "Patient health record management and follow-up forms",
      "Automated appointment reminders and scheduling logic"
    ],
    link: "https://denta-ecru.vercel.app/"
  },
  {
    title: "FORBI-POS",
    subtitle: "Billing & Business Management",
    tech: ["React", "TypeScript", "Zustand", "shadcn/ui"],
    highlights: [
      "Real-time inventory, invoice generation, GST-compliant billing",
      "Barcode scanning and multi-payment support",
      "Role-based access, sales insights, and expense tracking"
    ],
    link: "https://4b-pos.vercel.app/"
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
            className="border border-border p-8 md:p-12 hover:bg-secondary transition-colors group relative"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-6">
              <div className="flex-1">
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

              <div className="flex flex-wrap gap-2 md:max-w-[40%]">
                {project.tech.map((t) => (
                  <span key={t} className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 border border-border">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-end">
              <ul className="space-y-3">
                {project.highlights.map((h, i) => (
                  <li key={i} className="text-muted-foreground text-sm flex items-start gap-3">
                    <span className="text-accent font-bold mt-0.5">→</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex justify-start md:justify-end mt-6 md:mt-0">
                <Magnet padding={50} magnetStrength={30}>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-foreground text-background font-bold text-xs tracking-widest uppercase hover:bg-accent hover:text-white transition-colors"
                  >
                    Visit Project <ExternalLink size={14} />
                  </a>
                </Magnet>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkSection;
