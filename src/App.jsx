import CustomCursor           from './components/CustomCursor';
import ScrollProgress         from './components/ScrollProgress';
import PulseNetworkBackground from './components/PulseNetworkBackground';
import PortfolioTerminal      from './components/PortfolioTerminal';
import Navbar                 from './components/Navbar';
import Hero                   from './components/Hero';
import About                  from './components/About';
import Skills                 from './components/Skills';
import Projects               from './components/Projects';
import Journey                from './components/Journey';
import Resume                 from './components/Resume';
import GitHubSection          from './components/GitHubSection';
import Contact                from './components/Contact';
import Footer                 from './components/Footer';

export default function App() {
  return (
    <>
      <PulseNetworkBackground />
      <CustomCursor />
      <ScrollProgress />
      <PortfolioTerminal />

      <div
        className="noise-overlay"
        style={{ position: 'relative', zIndex: 1, background: 'transparent' }}
      >
        <Navbar />

        <main style={{ position: 'relative', zIndex: 1 }}>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Resume />
          <GitHubSection />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}
