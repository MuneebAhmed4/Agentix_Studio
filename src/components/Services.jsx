import { useEffect } from 'react';

export default function Services() {
    useEffect(() => {
        const revealEls = document.querySelectorAll('.services .reveal');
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
        <section className="services" id="services" aria-label="Our services">
            <div className="section-container">
                <div className="section-header reveal">
                    <span className="section-tag">What We Do</span>
                    <h2 className="section-title">End-to-End Digital<br /><span className="gradient-text">Engineering Services</span></h2>
                    <p className="section-sub">From concept to production, we deliver high-performance digital solutions tailored to your business objectives.</p>
                </div>

                <div className="services-grid">
                    {/* Service 1 */}
                    <article className="service-card reveal" id="service-fullstack">
                        <div className="sc-icon-wrap">
                            <div className="sc-icon">
                                <svg viewBox="0 0 48 48" fill="none">
                                    <rect x="4" y="8" width="40" height="28" rx="3" stroke="url(#svc1)" strokeWidth="2" />
                                    <path d="M16 24l-4 4 4 4M32 24l4 4-4 4M22 36l4-12" stroke="url(#svc1)" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M4 40h40" stroke="url(#svc1)" strokeWidth="2" />
                                    <defs>
                                        <linearGradient id="svc1" x1="4" y1="8" x2="44" y2="36" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#7C3AED" /><stop offset="1" stopColor="#06B6D4" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div className="sc-content">
                            <h3>Full-Stack Web & Mobile Development</h3>
                            <p>Scalable, high-performance web and mobile applications built with React, Next.js, Node.js, Flutter, and cloud-native architectures.</p>
                            <ul className="sc-features">
                                <li>Custom SaaS Platforms</li>
                                <li>Progressive Web Apps</li>
                                <li>Cross-Platform Mobile Apps</li>
                                <li>API Design & Microservices</li>
                            </ul>
                        </div>
                        <div className="sc-tech-tags">
                            <span>React</span><span>Next.js</span><span>Flutter</span><span>Node.js</span><span>AWS</span>
                        </div>
                    </article>

                    {/* Service 2 */}
                    <article className="service-card reveal featured-card" id="service-ai">
                        <div className="featured-badge">Most Requested</div>
                        <div className="sc-icon-wrap">
                            <div className="sc-icon">
                                <svg viewBox="0 0 48 48" fill="none">
                                    <circle cx="24" cy="24" r="10" stroke="url(#svc2)" strokeWidth="2" />
                                    <path d="M24 4v6M24 38v6M4 24h6M38 24h6M10.1 10.1l4.2 4.2M33.7 33.7l4.2 4.2M10.1 37.9l4.2-4.2M33.7 14.3l4.2-4.2" stroke="url(#svc2)" strokeWidth="2" strokeLinecap="round" />
                                    <circle cx="24" cy="24" r="4" fill="url(#svc2)" />
                                    <defs>
                                        <linearGradient id="svc2" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#A855F7" /><stop offset="1" stopColor="#06B6D4" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div className="sc-content">
                            <h3>AI Agents & Chatbot Development</h3>
                            <p>Intelligent AI-powered agents and conversational interfaces that understand context, automate workflows, and drive measurable ROI.</p>
                            <ul className="sc-features">
                                <li>LLM-Powered Enterprise Chatbots</li>
                                <li>Autonomous AI Agents</li>
                                <li>RAG & Knowledge Bases</li>
                                <li>AI Customer Support Systems</li>
                            </ul>
                        </div>
                        <div className="sc-tech-tags">
                            <span>GPT-4</span><span>LangChain</span><span>Pinecone</span><span>Python</span><span>FastAPI</span>
                        </div>
                    </article>

                    {/* Service 3 */}
                    <article className="service-card reveal" id="service-design">
                        <div className="sc-icon-wrap">
                            <div className="sc-icon">
                                <svg viewBox="0 0 48 48" fill="none">
                                    <path d="M8 40l8-20 8 10 8-16 8 26" stroke="url(#svc3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <rect x="4" y="4" width="40" height="40" rx="4" stroke="url(#svc3)" strokeWidth="2" />
                                    <circle cx="32" cy="16" r="4" stroke="url(#svc3)" strokeWidth="2" />
                                    <defs>
                                        <linearGradient id="svc3" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#F59E0B" /><stop offset="1" stopColor="#EF4444" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div className="sc-content">
                            <h3>UI/UX Design & Product Strategy</h3>
                            <p>Research-driven design that converts — from user journeys and wireframes to pixel-perfect interfaces that users love.</p>
                            <ul className="sc-features">
                                <li>Product Strategy & Roadmapping</li>
                                <li>UX Research & User Testing</li>
                                <li>Design Systems & Prototyping</li>
                                <li>Brand Identity & Motion Design</li>
                            </ul>
                        </div>
                        <div className="sc-tech-tags">
                            <span>Figma</span><span>Framer</span><span>Storybook</span><span>Hotjar</span>
                        </div>
                    </article>

                    {/* Service 4 */}
                    <article className="service-card reveal" id="service-automation">
                        <div className="sc-icon-wrap">
                            <div className="sc-icon">
                                <svg viewBox="0 0 48 48" fill="none">
                                    <path d="M8 24h6l4-12 6 24 4-16 4 8h8" stroke="url(#svc4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <rect x="4" y="4" width="40" height="40" rx="6" stroke="url(#svc4)" strokeWidth="2" />
                                    <defs>
                                        <linearGradient id="svc4" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#10B981" /><stop offset="1" stopColor="#3B82F6" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div className="sc-content">
                            <h3>Business Process Automation & Workflow Engineering</h3>
                            <p>End-to-end automation of complex business workflows — eliminating bottlenecks, reducing costs, and accelerating your operations.</p>
                            <ul className="sc-features">
                                <li>ERP & CRM Integration</li>
                                <li>RPA & Intelligent Automation</li>
                                <li>ETL & Data Pipeline Engineering</li>
                                <li>Custom Workflow Orchestration</li>
                            </ul>
                        </div>
                        <div className="sc-tech-tags">
                            <span>n8n</span><span>Zapier</span><span>Airflow</span><span>Python</span><span>REST APIs</span>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}
