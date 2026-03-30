import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Components
import DockNav from './components/DockNav';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const sectionRefs = {
    hero: useRef(null),
    about: useRef(null),
    skills: useRef(null),
    projects: useRef(null),
    experience: useRef(null),
    achievements: useRef(null),
    contact: useRef(null)
  };

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    sectionRefs[sectionId]?.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Trigger when section is in the middle 50% of the viewport
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  // Parallax background effect based on scroll and mouse position
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="relative w-full text-white overflow-hidden selection:bg-[var(--accent-blue)] selection:text-black"
      ref={containerRef}
    >
      {/* Interactive Background Gradient based on mouse position */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-20 transition-transform duration-1000 ease-out"
        style={{
          background: `radial-gradient(1000px circle at ${mousePos.x}px ${mousePos.y}px, rgba(138,43,226,0.15), transparent 40%)`
        }}
      />

      {/* Top Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--accent-blue)] via-[var(--accent-purple)] to-[var(--accent-pink)] z-[100] origin-left"
        style={{ scaleX }}
      />

      <main className="relative z-10 font-body">
        <div id="hero" ref={sectionRefs.hero}>
          <Hero />
        </div>
        <div id="about" ref={sectionRefs.about}>
          <About />
        </div>
        <div id="skills" ref={sectionRefs.skills}>
          <Skills />
        </div>
        <div id="projects" ref={sectionRefs.projects}>
          <Projects />
        </div>
        <div id="experience" ref={sectionRefs.experience}>
          <Experience />
        </div>
        <div id="achievements" ref={sectionRefs.achievements}>
          <Achievements />
        </div>
        <div id="contact" ref={sectionRefs.contact}>
          <Contact />
        </div>
      </main>

      <DockNav activeSection={activeSection} onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
