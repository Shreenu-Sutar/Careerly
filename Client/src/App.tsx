import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { Header } from './components/layout/Header';
import { Hero } from './components/sections/Hero';
import { JobListing } from './components/sections/JobListing';
import { Features } from './components/sections/Features';
import { Footer } from './components/sections/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <Header />
        <main>
          <Hero />
          <JobListing />
          <Features />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;