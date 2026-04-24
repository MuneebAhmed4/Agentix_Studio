import { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trusted from './components/Trusted';
import Services from './components/Services';
import Industries from './components/Industries';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 400, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    const cards = document.querySelectorAll('.service-card, .portfolio-card, .testi-card');
    const handleMouseMove = (e) => {
      if (window.innerWidth < 768) return;
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      card.style.transform = `translateY(-4px) rotateX(${-y}deg) rotateY(${x}deg)`;
      card.style.transformStyle = 'preserve-3d';
    };
    const handleMouseLeave = (e) => {
      const card = e.currentTarget;
      card.style.transform = '';
      card.style.transformStyle = '';
    };
    cards.forEach(card => {
      card.addEventListener('mousemove', handleMouseMove);
      card.addEventListener('mouseleave', handleMouseLeave);
    });
    return () => {
      cards.forEach(card => {
        card.removeEventListener('mousemove', handleMouseMove);
        card.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="scroll-progress-bar"
      />
      <Navbar />
      <main>
        <Hero />
        <Trusted />
        <Services />
        <Industries />
        <Portfolio />
        <Process />
        <Testimonials />
        <Blog />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
