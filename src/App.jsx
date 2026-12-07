import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TeamSection from './components/TeamSection';
import FooterSection from './components/FooterSection';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark-theme' : ''}>
      <div className="min-h-screen bg-bg-canvas text-text-body transition-colors duration-200">
        <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((prev) => !prev)} />
        <main>
          <HeroSection />
          <AboutSection />
          <TeamSection />
        </main>
        <FooterSection />
      </div>
    </div>
  );
}
