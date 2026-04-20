import { useEffect } from 'react';

export default function CTA() {
    useEffect(() => {
        const revealEls = document.querySelectorAll('.cta-section .reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    const siblings = entry.target.parentElement?.querySelectorAll('.reveal');
                    if (siblings && siblings.length > 1) {
                        let delay = 0;
                        siblings.forEach((sib, i) => { if (sib === entry.target) delay = i * 80; });
                        entry.target.style.transitionDelay = `${delay}ms`;
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
        revealEls.forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <section className="cta-section" id="cta" aria-label="Call to action">
            <div className="cta-bg">
                <div className="cta-orb-1"></div>
                <div className="cta-orb-2"></div>
            </div>
            <div className="cta-container reveal">
                <div className="cta-badge">Limited Availability — Q2 2026 Spots Almost Full</div>
                <h2 className="cta-title">Ready to Build<br /><span className="gradient-text">Something Exceptional?</span></h2>
                <p className="cta-sub">Book a free 45-minute strategy call with our senior architects. We'll analyze your needs, suggest the right technology approach, and provide a project roadmap — at zero cost.</p>
                <div className="cta-actions">
                    <a href="#contact" className="btn-primary btn-large" id="main-cta">
                        Book a Free Strategy Call
                        <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                    <div className="cta-guarantee">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" /></svg>
                        No commitment required · NDA available
                    </div>
                </div>
            </div>
        </section>
    );
}
