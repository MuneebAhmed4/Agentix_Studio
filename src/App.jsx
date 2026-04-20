import { useEffect } from 'react';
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
  useEffect(() => {
    // 3D tilt effect for cards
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

    // Top progress bar
    const bar = document.createElement('div');
    Object.assign(bar.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      height: '2px',
      width: '0%',
      background: 'linear-gradient(90deg, #7C3AED, #06B6D4)',
      zIndex: '9999',
      transition: 'width 0.1s linear',
      pointerEvents: 'none',
    });
    document.body.appendChild(bar);

    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const pct = maxScroll > 0 ? Math.min((scrolled / maxScroll) * 100, 100) : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      cards.forEach(card => {
        card.removeEventListener('mousemove', handleMouseMove);
        card.removeEventListener('mouseleave', handleMouseLeave);
      });
      window.removeEventListener('scroll', handleScroll);
      if (bar.parentNode) bar.parentNode.removeChild(bar);
    };
  }, []);

  return (
    <>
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
