import Navigation from '@/components/Navigation';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import LearningJourney from '@/components/sections/LearningJourney';
import Certifications from '@/components/sections/Certifications';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 text-paper-50 antialiased">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <LearningJourney />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
