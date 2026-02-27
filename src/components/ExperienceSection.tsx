import ScrollFloat from './ScrollFloat';

const ExperienceSection = () => {
  return (
    <section id="experience" className="px-6 md:px-16 lg:px-24 py-24 section-divider">
      <ScrollFloat
        animationDuration={1}
        ease="back.inOut(2)"
        scrollStart="center bottom+=50%"
        scrollEnd="bottom bottom-=40%"
        stagger={0.03}
        textClassName="!text-[clamp(2rem,5vw,4rem)] font-black"
      >
        EXPERIENCE
      </ScrollFloat>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* Experience */}
        <div className="border border-border p-8">
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-accent">2025</span>
          <ScrollFloat animationDuration={1} ease="back.inOut(2)" scrollStart="center bottom+=50%" scrollEnd="bottom bottom-=40%" stagger={0.03} textClassName="!text-2xl font-bold">
            FullStack Developer
          </ScrollFloat>
          <ScrollFloat animationDuration={1} ease="back.inOut(2)" scrollStart="center bottom+=50%" scrollEnd="bottom bottom-=40%" stagger={0.02} textClassName="!text-sm text-muted-foreground">
            Bridgeon Solutions
          </ScrollFloat>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><span className="text-accent">→</span>Built responsive UI with React & Tailwind</li>
            <li className="flex items-start gap-2"><span className="text-accent">→</span>Hands-on Redux, Zustand state management</li>
            <li className="flex items-start gap-2"><span className="text-accent">→</span>Agile development & version control</li>
          </ul>
        </div>

        {/* Education */}
        <div className="border border-border p-8">
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-accent">Certification</span>
          <ScrollFloat animationDuration={1} ease="back.inOut(2)" scrollStart="center bottom+=50%" scrollEnd="bottom bottom-=40%" stagger={0.03} textClassName="!text-2xl font-bold">
            Diploma in Cyber Defence
          </ScrollFloat>
          <ScrollFloat animationDuration={1} ease="back.inOut(2)" scrollStart="center bottom+=50%" scrollEnd="bottom bottom-=40%" stagger={0.02} textClassName="!text-sm text-muted-foreground">
            RedTeam Academy
          </ScrollFloat>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><span className="text-accent">→</span>Cybersecurity & digital forensics via TryHackMe</li>
            <li className="flex items-start gap-2"><span className="text-accent">→</span>EC-Council CEH certification</li>
          </ul>
        </div>
      </div>

      {/* Soft skills */}
      <div className="mt-0 border border-border p-8 flex flex-wrap gap-4">
        {["Team Collaboration", "Time Management", "Communication", "Problem Solving", "Agile/Scrum", "Code Reviews"].map((s) => (
          <span key={s} className="text-sm font-medium px-4 py-2 border border-border hover:bg-accent hover:text-accent-foreground transition-colors cursor-default">
            {s}
          </span>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
