import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <div className="min-h-screen flex flex-col bg-bg-canvas text-text-body">
      <Navbar darkMode={darkMode} onToggleTheme={toggleTheme} />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
      </main>
    </div>
  );
}
