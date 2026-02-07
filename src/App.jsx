import React from 'react';
import AntigravityBackground from './components/AntigravityBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function App() {
    return (
        <div className="relative min-h-screen bg-primary text-white font-sans selection:bg-accent selection:text-white overflow-hidden">
            <AntigravityBackground />
            <Navbar />

            <div className="relative z-10 w-full">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Education />
                <Certifications />
                <Contact />
            </div>
        </div>
    );
}

export default App;
