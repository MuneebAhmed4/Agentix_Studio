import { useEffect } from 'react';

export default function Process() {
    useEffect(() => {
        const revealEls = document.querySelectorAll('.process .reveal');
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
        <section className="process" id="process" aria-label="Our development process">
            <div className="section-container">
                <div className="section-header reveal">
                    <span className="section-tag">How We Work</span>
                    <h2 className="section-title">A Process Engineered<br /><span className="gradient-text">for Excellence</span></h2>
                    <p className="section-sub">Our battle-tested delivery methodology ensures every project ships on time, on budget, and beyond expectations.</p>
                </div>

                <div className="process-timeline">
                    <div className="process-line"></div>

                    <article className="process-step reveal" id="step-discovery">
                        <div className="step-num">01</div>
                        <div className="step-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                                <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h3>Discovery</h3>
                        <p>Deep-dive into your business goals, technical constraints, and user needs. We document everything before a single line of code is written.</p>
                        <ul><li>Stakeholder interviews</li><li>Technical audit</li><li>Scope definition</li></ul>
                    </article>

                    <article className="process-step reveal" id="step-design">
                        <div className="step-num">02</div>
                        <div className="step-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h3>Design</h3>
                        <p>System architecture design, user flow mapping, and high-fidelity prototyping — all reviewed and signed off before development begins.</p>
                        <ul><li>Architecture blueprint</li><li>UX wireframes</li><li>Design system</li></ul>
                    </article>

                    <article className="process-step reveal" id="step-development">
                        <div className="step-num">03</div>
                        <div className="step-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <polyline points="16 18 22 12 16 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                                <polyline points="8 6 2 12 8 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h3>Development</h3>
                        <p>Agile sprints with weekly demos. Clean, documented code with CI/CD pipelines, automated testing, and real-time progress tracking.</p>
                        <ul><li>Agile 2-week sprints</li><li>CI/CD automation</li><li>Weekly deliverables</li></ul>
                    </article>

                    <article className="process-step reveal" id="step-deployment">
                        <div className="step-num">04</div>
                        <div className="step-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                                <polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h3>Deployment</h3>
                        <p>Zero-downtime deployments with monitoring, alerting, and performance optimization. Go live with confidence.</p>
                        <ul><li>Staging environment</li><li>Performance testing</li><li>Go-live support</li></ul>
                    </article>

                    <article className="process-step reveal" id="step-support">
                        <div className="step-num">05</div>
                        <div className="step-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h3>Support</h3>
                        <p>Post-launch partnership with proactive monitoring, rapid bug fixes, and ongoing feature development as your business grows.</p>
                        <ul><li>24/7 monitoring</li><li>SLA-backed response</li><li>Iterative improvements</li></ul>
                    </article>
                </div>
            </div>
        </section>
    );
}
