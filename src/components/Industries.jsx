import { useEffect } from 'react';

export default function Industries() {
    useEffect(() => {
        const revealEls = document.querySelectorAll('.industries .reveal');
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
        <section className="industries" id="industries" aria-label="Industries we serve">
            <div className="section-container">
                <div className="section-header reveal">
                    <span className="section-tag">Industries We Serve</span>
                    <h2 className="section-title">Built for Forward-Thinking<br /><span className="gradient-text">Organizations</span></h2>
                    <p className="section-sub">We partner with businesses across sectors who are ready to leverage technology for competitive advantage.</p>
                </div>

                <div className="industries-grid">
                    <article className="ind-card reveal" id="ind-enterprise">
                        <div className="ind-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.75" />
                                <path d="M3 9h18M9 21V9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                            </svg>
                        </div>
                        <h3>Enterprise &amp; Corporate</h3>
                        <p>Large-scale digital transformation initiatives, legacy system modernization, and enterprise-grade AI deployment for Fortune-class organizations.</p>
                        <ul>
                            <li>Digital transformation consulting</li>
                            <li>Legacy system modernization</li>
                            <li>Enterprise AI integration</li>
                        </ul>
                    </article>
                    <article className="ind-card reveal" id="ind-startups">
                        <div className="ind-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h3>High-Growth Startups</h3>
                        <p>Move fast without breaking things. We help funded startups build scalable MVPs, iterate rapidly, and establish technical foundations that support hyper-growth.</p>
                        <ul>
                            <li>MVP development &amp; validation</li>
                            <li>CTO-as-a-service</li>
                            <li>Technical due diligence support</li>
                        </ul>
                    </article>
                    <article className="ind-card reveal" id="ind-sme">
                        <div className="ind-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h3>SMEs &amp; Scale-Ups</h3>
                        <p>Helping growing businesses punch above their weight with premium technology solutions that deliver enterprise results at SME budgets.</p>
                        <ul>
                            <li>Process automation &amp; efficiency</li>
                            <li>Customer-facing digital products</li>
                            <li>Data-driven decision systems</li>
                        </ul>
                    </article>
                </div>

                <div className="domain-badges reveal">
                    <span>FinTech</span>
                    <span>HealthTech</span>
                    <span>E-Commerce</span>
                    <span>EdTech</span>
                    <span>Manufacturing</span>
                    <span>RegTech</span>
                    <span>Logistics</span>
                    <span>Analytics</span>
                    <span>AI / SaaS</span>
                </div>
            </div>
        </section>
    );
}
