import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Aerospace from './components/Aerospace';
import Impact from './components/Impact';
import AeroMLCaseStudy from './components/AeroMLCaseStudy';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import PatentsLeadership from './components/PatentsLeadership';
import Footer from './components/Footer';
import Cursor from './components/effects/Cursor';
import ScrollProgress from './components/effects/ScrollProgress';
import useSmoothScroll from './hooks/useSmoothScroll';

const App = () => {
  useSmoothScroll(true);

  return (
    <div className="min-h-screen bg-navy-950 text-slate-50">
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Aerospace />
        <Impact />
        <Experience />
        <AeroMLCaseStudy />
        <Projects />
        <Skills />
        <Education />
        <PatentsLeadership />
      </main>
      <Footer />
    </div>
  );
};

export default App;
