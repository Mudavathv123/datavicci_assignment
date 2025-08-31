import React from 'react';
import './App.css';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import CheckboxComponent from './components/CheckboxComponent';

function App() {
  return (
    <div className="App">
      <Navigation />
      <main>
        <HeroSection />
        <FeaturesSection />
        <CheckboxComponent />
      </main>
    </div>
  );
}

export default App;
