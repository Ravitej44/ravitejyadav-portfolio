import { useState } from 'react';
import { Loader } from './components/Loader';
import { Cursor } from './components/Cursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { CodingProfiles } from './components/CodingProfiles';
import { TechStack3D } from './components/TechStack3D';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <Loader onComplete={() => setLoading(false)} />
      ) : (
        <div className="relative min-h-screen bg-[#050816] text-textMain selection:bg-accent selection:text-background">
          {/* Global custom cursor */}
          <Cursor />

          {/* Sticky floating navigation */}
          <Navbar />

          {/* Page Sections */}
          <main>
            {/* Hero Intro */}
            <Hero />

            {/* About / Bio / Timeline */}
            <About />

            {/* Technical Skills meters */}
            <Skills />

            {/* Horizontal Projects Carousel */}
            <Projects />

            {/* Experience / Certs grid */}
            <Experience />

            {/* Coding profiles dashboard */}
            <CodingProfiles />

            {/* 3D Tech Stack visualization */}
            <section id="tech-stack" className="py-24 bg-[#050816] border-t border-white/5 relative overflow-hidden">
              <div className="absolute top-[20%] right-[-10%] w-[300px] h-[300px] rounded-full bg-primary opacity-5 filter blur-[100px] pointer-events-none" />
              <div className="max-w-6xl mx-auto px-6 text-center">
                <span className="text-xs uppercase tracking-[0.25em] text-accent font-mono font-bold block mb-2">3D Visualization</span>
                <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6">
                  Interactive <span className="text-gradient-purple-cyan">Tech Core</span>
                </h2>
                <p className="text-sm text-textMain/60 max-w-xl mx-auto leading-relaxed mb-8">
                  Hover and slide your pointer over the coordinate map below to interact with the floating 3D logic representations of my core tech stack.
                </p>
                
                {/* 3D Canvas */}
                <div className="glassmorphism rounded-3xl border-white/5 bg-white/[0.01] p-4 relative overflow-hidden mt-8 max-w-4xl mx-auto">
                  <TechStack3D />
                </div>
              </div>
            </section>

            {/* Contact form */}
            <Contact />
          </main>

          {/* Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
