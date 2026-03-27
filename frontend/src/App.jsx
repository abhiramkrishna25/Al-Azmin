import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Products from './components/Products';
import Ingredients from './components/Ingredients';
import Pyramid from './components/Pyramid';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Products />
        <Ingredients />
        <Pyramid />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
