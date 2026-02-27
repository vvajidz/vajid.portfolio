import { Mail, Github, Linkedin } from 'lucide-react';
import Magnet from './Magnet';
import DecryptedText from './DecryptedText';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 relative">
      {/* Top bar - just logo */}
      <div className="absolute top-0 left-0 right-0 flex items-center px-6 md:px-16 lg:px-24 py-6 border-b border-border">
        <span className="text-xs font-bold tracking-[0.3em] uppercase text-muted-foreground">Portfolio</span>
      </div>

      <div className="mt-20">
        <p className="text-muted-foreground text-sm tracking-[0.2em] uppercase mb-4">Hello, I'm</p>
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-black tracking-tight leading-none">
          <DecryptedText
            text="ABDUL VAJID"
            animateOn="view"
            revealDirection="start"
            sequential={true}
            speed={60}
            maxIterations={10}
            parentClassName="all-letters"
            encryptedClassName="encrypted text-blue-300"
          />
        </h1>

        <div className="mt-8 flex flex-col md:flex-row md:items-end gap-8">
          <div className="flex-1">
            <h2 className="text-2xl md:text-4xl font-bold">
              FullStack <span className="text-stroke">Developer</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg leading-relaxed">
              Building scalable web applications with React, Next.js, Node.js & MongoDB.
              Clean code. Bold design. Something different.
            </p>
          </div>

          <div className="flex gap-4">
            <Magnet padding={50} magnetStrength={50}>
              <a href="mailto:vvajidz56@gmail.com" className="p-3 border border-border hover:bg-foreground hover:text-background transition-colors block">
                <Mail size={20} />
              </a>
            </Magnet>
            <Magnet padding={50} magnetStrength={50}>
              <a href="https://github.com/vvajidz" target="_blank" rel="noopener noreferrer" className="p-3 border border-border hover:bg-foreground hover:text-background transition-colors block">
                <Github size={20} />
              </a>
            </Magnet>
            <Magnet padding={50} magnetStrength={50}>
              <a href="https://linkedin.com/in/abdul-vajid-2a225a312" target="_blank" rel="noopener noreferrer" className="p-3 border border-border hover:bg-foreground hover:text-background transition-colors block">
                <Linkedin size={20} />
              </a>
            </Magnet>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-border overflow-hidden py-4">
        <div className="animate-marquee whitespace-nowrap flex">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="text-8xl font-black text-blue-300/30 mx-8 shrink-0">
              REACT • NEXT.JS • NODE • TYPESCRIPT • MONGODB • TAILWIND • ZUSTAND • AWS • VERCEL • JENKINS •&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
