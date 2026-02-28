import ScrollFloat from './ScrollFloat';
import TargetCursor from './TargetCursor';

const skills = {
  Frontend: ["HTML", "CSS","JavaScript","ReactJs", "NextJs", "TypeScript", "Tailwind", "Zustand"],
  Backend: ["NodeJs", "ExpressJs", "RESTful APIs", "Microservice", "GRPC",],
  "Databases": ["MongoDB", "Schema Modeling", "NoSQL", "Query Optimization"],
  "DevOps": ["Git", "GitHub", "CI/CD","Redis", "Vercel", "Render", "AWS", "Docker", "Jenkins"],
  "Tools": ["Cloudinary", "OAuth", "Postman", "Framer Motion", "N8N"],
};

const SkillsSection = () => {
  return (
    <section id="skills" className="px-6 md:px-16 lg:px-24 py-24 section-divider">
      <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn hoverDuration={0.2} />
      <ScrollFloat
        animationDuration={1}
        ease="back.inOut(2)"
        scrollStart="center bottom+=50%"
        scrollEnd="bottom bottom-=40%"
        stagger={0.03}
        textClassName="!text-[clamp(2rem,5vw,4rem)] font-black"
      >
        SKILLS
      </ScrollFloat>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 mt-12">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="border border-border p-6 hover:bg-secondary transition-colors">
            <ScrollFloat animationDuration={1} ease="back.inOut(2)" scrollStart="center bottom+=50%" scrollEnd="bottom bottom-=40%" stagger={0.03} textClassName="!text-xs font-bold tracking-[0.3em] uppercase text-muted-foreground">
              {category}
            </ScrollFloat>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="cursor-target text-sm font-medium px-3 py-1.5 border border-border hover:bg-foreground hover:text-background transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
