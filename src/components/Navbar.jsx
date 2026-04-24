import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

const NAV_LINKS = [
    { href: '#services', label: 'Services', id: 'services' },
    { href: '#industries', label: 'Industries', id: 'industries' },
    { href: '#work', label: 'Our Work', id: 'work' },
    { href: '#process', label: 'Process', id: 'process' },
    { href: '#blog', label: 'Insights', id: 'blog' },
];

const mobileMenuVariants = {
    hidden: { opacity: 0, y: -8, height: 0 },
    visible: {
        opacity: 1, y: 0, height: 'auto',
        transition: { duration: 0.28, ease: [0.2, 0, 0, 1] }
    },
    exit: {
        opacity: 0, y: -8, height: 0,
        transition: { duration: 0.22, ease: [0.2, 0, 0, 1] }
    },
};

const mobileLinkStagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};

const mobileLinkVariant = {
    hidden: { opacity: 0, x: -12 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.25, ease: [0.2, 0, 0, 1] } },
};

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 60);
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

    // Track active section via IntersectionObserver
    useEffect(() => {
        const sectionIds = NAV_LINKS.map(l => l.id);
        const observers = [];

        sectionIds.forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            const obs = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) setActiveSection(id);
                },
                { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' }
            );
            obs.observe(el);
            observers.push(obs);
        });

        return () => observers.forEach(obs => obs.disconnect());
    }, []);

    const closeMobile = () => setIsMobileMenuOpen(false);

    return (
        <motion.nav
            className={`navbar ${isScrolled ? 'scrolled' : ''}`}
            id="navbar"
            aria-label="Main navigation"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
        >
            <div className="nav-container">
                <motion.a
                    href="#home"
                    className="nav-logo"
                    aria-label="Agentix Studio home"
                    whileHover={{ opacity: 0.85 }}
                    transition={{ duration: 0.15 }}
                >
                    <div className="logo-icon" style={{ width: '36px', height: '36px', flexShrink: 0 }}>
                        <Logo />
                    </div>
                    <span className="logo-text">Agentix<span>Studio</span></span>
                </motion.a>

                <ul className="nav-links" role="list">
                    {NAV_LINKS.map(({ href, label, id }) => (
                        <li key={id}>
                            <a
                                href={href}
                                className={`nav-link ${activeSection === id ? 'nav-link-active' : ''}`}
                            >
                                {label}
                                {activeSection === id && (
                                    <motion.span
                                        className="nav-active-indicator"
                                        layoutId="nav-indicator"
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="nav-actions">
                    <motion.a
                        href="#contact"
                        className="btn-nav-cta"
                        whileHover={{ y: -1, boxShadow: '0 4px 20px rgba(124,58,237,0.5)' }}
                        whileTap={{ scale: 0.97 }}
                    >
                        Book a Call
                    </motion.a>
                    <button
                        className="mobile-menu-toggle"
                        aria-label="Toggle mobile menu"
                        aria-expanded={isMobileMenuOpen}
                        onClick={() => setIsMobileMenuOpen(prev => !prev)}
                    >
                        <span style={isMobileMenuOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}}></span>
                        <span style={isMobileMenuOpen ? { opacity: 0 } : {}}></span>
                        <span style={isMobileMenuOpen ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}}></span>
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className="mobile-menu"
                        variants={mobileMenuVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        aria-hidden={!isMobileMenuOpen}
                        style={{ overflow: 'hidden' }}
                    >
                        <motion.ul
                            role="list"
                            variants={mobileLinkStagger}
                            initial="hidden"
                            animate="visible"
                        >
                            {NAV_LINKS.map(({ href, label, id }) => (
                                <motion.li key={id} variants={mobileLinkVariant}>
                                    <a
                                        href={href}
                                        className={`mob-link ${activeSection === id ? 'mob-link-active' : ''}`}
                                        onClick={closeMobile}
                                    >
                                        {label}
                                    </a>
                                </motion.li>
                            ))}
                            <motion.li variants={mobileLinkVariant}>
                                <a href="#contact" className="mob-link mob-cta" onClick={closeMobile}>
                                    Book a Free Strategy Call
                                </a>
                            </motion.li>
                        </motion.ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
