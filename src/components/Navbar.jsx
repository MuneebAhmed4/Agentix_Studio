import { useState, useEffect } from 'react';
import Logo from './Logo';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 60);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setIsMobileMenuOpen(false);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar" aria-label="Main navigation">
            <div className="nav-container">
                <a href="#home" className="nav-logo" aria-label="Agentix Studio home">
                    <div className="logo-icon" style={{ width: '36px', height: '36px', flexShrink: 0 }}>
                        <Logo />
                    </div>
                    <span className="logo-text">Agentix<span>Studio</span></span>
                </a>

                <ul className="nav-links" role="list">
                    <li><a href="#services" className="nav-link">Services</a></li>
                    <li><a href="#industries" className="nav-link">Industries</a></li>
                    <li><a href="#work" className="nav-link">Our Work</a></li>
                    <li><a href="#process" className="nav-link">Process</a></li>
                    <li><a href="#blog" className="nav-link">Insights</a></li>
                </ul>

                <div className="nav-actions">
                    <a href="#contact" className="btn-nav-cta">Book a Call</a>
                    <button
                        className="mobile-menu-toggle"
                        aria-label="Toggle mobile menu"
                        aria-expanded={isMobileMenuOpen}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <span style={isMobileMenuOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}}></span>
                        <span style={isMobileMenuOpen ? { opacity: 0 } : {}}></span>
                        <span style={isMobileMenuOpen ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}}></span>
                    </button>
                </div>
            </div>

            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`} aria-hidden={!isMobileMenuOpen}>
                <ul role="list">
                    {['services', 'industries', 'work', 'process', 'blog'].map(id => (
                        <li key={id}>
                            <a href={`#${id}`} className="mob-link" onClick={() => setIsMobileMenuOpen(false)}>
                                {id.charAt(0).toUpperCase() + id.slice(1).replace('Work', 'Our Work')}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="#contact" className="mob-link mob-cta" onClick={() => setIsMobileMenuOpen(false)}>
                            Book a Free Strategy Call
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
