import StaggeredMenu from '../components/StaggeredMenu';
import Silk from '../components/Silk';
import HeroSection from '../components/HeroSection';
import SkillsSection from '../components/SkillsSection';
import WorkSection from '../components/WorkSection';
import ExperienceSection from '../components/ExperienceSection';
import ContactSection from '../components/ContactSection';

const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home', link: '#home' },
  { label: 'Skills', ariaLabel: 'View skills', link: '#skills' },
  { label: 'Work', ariaLabel: 'View work', link: '#work' },
  { label: 'Experience', ariaLabel: 'View experience', link: '#experience' },
  { label: 'Contact', ariaLabel: 'Get in touch', link: '#contact' },
];

const socialItems = [
  { label: 'GitHub', link: 'https://github.com/vvajidz' },
  { label: 'LinkedIn', link: 'https://linkedin.com/in/abdul-vajid-2a225a312' },
];

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Background Silk Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Silk
          speed={10}
          scale={1}
          color="#00002cff"
          noiseIntensity={1.5}
          rotation={0}
        />
      </div>

      <div className="relative z-10">
        <StaggeredMenu
          position="right"
          items={menuItems}
          socialItems={socialItems}
          displaySocials
          displayItemNumbering
          menuButtonColor="hsl(0 0% 95%)"
          openMenuButtonColor="#fff"
          changeMenuColorOnOpen
          colors={['#1e3a8a', '#00002c']}
          accentColor="#3b82f6"
        />

        <HeroSection />
        <SkillsSection />
        <WorkSection />
        <ExperienceSection />
        <ContactSection />
      </div>
    </div>
  );
};

export default Index;
