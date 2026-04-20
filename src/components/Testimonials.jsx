import { useEffect } from 'react';

export default function Testimonials() {
    useEffect(() => {
        const revealEls = document.querySelectorAll('.testimonials .reveal');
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
        <section className="testimonials" id="testimonials" aria-label="Client testimonials">
            <div className="section-container">
                <div className="section-header reveal">
                    <span className="section-tag">Client Stories</span>
                    <h2 className="section-title">Results That<br /><span className="gradient-text">Our Clients Love</span></h2>
                </div>

                <div className="testimonials-grid">
                    <blockquote className="testi-card reveal" id="testi-1">
                        <div className="testi-stars">★★★★★</div>
                        <p>"Agentix Studio transformed our customer support operations. Their AI chatbot now handles 80% of queries autonomously — saving us 3 full-time roles and dramatically improving response times."</p>
                        <footer className="testi-author">
                            <div className="testi-avatar">SJ</div>
                            <div>
                                <strong>Sarah Johnson</strong>
                                <span>VP of Operations, NovaTech Holdings</span>
                            </div>
                        </footer>
                    </blockquote>

                    <blockquote className="testi-card featured-testi reveal" id="testi-2">
                        <div className="testi-stars">★★★★★</div>
                        <p>"We raised our Series A partly off the back of the platform these guys built. Their engineering quality is exceptional — the codebase is clean, scalable, and the team genuinely understood our vision from day one."</p>
                        <footer className="testi-author">
                            <div className="testi-avatar">MR</div>
                            <div>
                                <strong>Marcus Rivera</strong>
                                <span>CEO, PulseWork (Series A FinTech)</span>
                            </div>
                        </footer>
                    </blockquote>

                    <blockquote className="testi-card reveal" id="testi-3">
                        <div className="testi-stars">★★★★★</div>
                        <p>"The automation workflows they built for our HR department saved 60 hours of manual work per week. ROI was clear within 6 weeks of go-live. We're now expanding to other departments."</p>
                        <footer className="testi-author">
                            <div className="testi-avatar">AK</div>
                            <div>
                                <strong>Aisha Khalid</strong>
                                <span>Chief People Officer, Axiom Corp</span>
                            </div>
                        </footer>
                    </blockquote>

                    <blockquote className="testi-card reveal" id="testi-4">
                        <div className="testi-stars">★★★★★</div>
                        <p>"Top-tier UI/UX work. They redesigned our SaaS product and user engagement jumped 45% within the first month. They don't just design — they think strategically about product outcomes."</p>
                        <footer className="testi-author">
                            <div className="testi-avatar">DL</div>
                            <div>
                                <strong>Daniel Lee</strong>
                                <span>Product Director, DataPrime Analytics</span>
                            </div>
                        </footer>
                    </blockquote>
                </div>

                <div className="trust-indicators reveal">
                    <div className="trust-badge">
                        <span className="ti-num">120+</span>
                        <span className="ti-label">Projects Delivered</span>
                    </div>
                    <div className="trust-badge">
                        <span className="ti-num">$50M+</span>
                        <span className="ti-label">Client Revenue Impact</span>
                    </div>
                    <div className="trust-badge">
                        <span className="ti-num">4.9/5</span>
                        <span className="ti-label">Clutch Rating</span>
                    </div>
                    <div className="trust-badge">
                        <span className="ti-num">15+</span>
                        <span className="ti-label">Countries Served</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
