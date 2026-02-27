import ScrollFloat from './ScrollFloat';
import { Mail, Github, Linkedin, Phone } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="px-6 md:px-16 lg:px-24 py-24 section-divider">
      <ScrollFloat
        animationDuration={1}
        ease="back.inOut(2)"
        scrollStart="center bottom+=50%"
        scrollEnd="bottom bottom-=40%"
        stagger={0.03}
        textClassName="!text-[clamp(2rem,5vw,4rem)] font-black"
      >
        GET IN TOUCH
      </ScrollFloat>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-0">
        <a
          href="mailto:vvajidz56@gmail.com"
          className="border border-border p-8 flex items-center gap-4 hover:bg-foreground hover:text-background transition-colors group"
        >
          <Mail size={24} />
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground group-hover:text-background/60">Email</p>
            <p className="font-bold">vvajidz56@gmail.com</p>
          </div>
        </a>

        <a
          href="tel:+917025800254"
          className="border border-border p-8 flex items-center gap-4 hover:bg-foreground hover:text-background transition-colors group"
        >
          <Phone size={24} />
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground group-hover:text-background/60">Phone</p>
            <p className="font-bold">+91-7025800254</p>
          </div>
        </a>

        <a
          href="https://github.com/vvajidz"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-border p-8 flex items-center gap-4 hover:bg-foreground hover:text-background transition-colors group"
        >
          <Github size={24} />
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground group-hover:text-background/60">GitHub</p>
            <p className="font-bold">github.com/vvajidz</p>
          </div>
        </a>

        <a
          href="https://linkedin.com/in/abdul-vajid-2a225a312"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-border p-8 flex items-center gap-4 hover:bg-foreground hover:text-background transition-colors group"
        >
          <Linkedin size={24} />
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground group-hover:text-background/60">LinkedIn</p>
            <p className="font-bold">Abdul Vajid</p>
          </div>
        </a>
      </div>

      {/* Footer */}
      <div className="mt-24 border-t border-border pt-6 flex justify-between items-center text-xs text-muted-foreground">
        <span>© 2025 Abdul Vajid</span>
        <span className="tracking-[0.3em] uppercase">Built with passion</span>
      </div>
    </section>
  );
};

export default ContactSection;
