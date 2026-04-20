import { useEffect } from 'react';

export default function Portfolio() {
    useEffect(() => {
        const revealEls = document.querySelectorAll('.portfolio .reveal');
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
        <section className="portfolio" id="work" aria-label="Portfolio and case studies">
            <div className="section-container">
                <div className="section-header reveal">
                    <span className="section-tag">Our Work</span>
                    <h2 className="section-title">Projects That<br /><span className="gradient-text">Speak for Themselves</span></h2>
                    <p className="section-sub">A selection of our most impactful engagements demonstrating our expertise in automation, AI, and enterprise systems.</p>
                </div>

                <div className="portfolio-grid">
                    {[
                        {
                            id: 'proj-hr',
                            category: 'Enterprise Automation',
                            title: 'End-to-End HR Automation System',
                            description: 'Comprehensive HR platform automating the entire pipeline from resume screening to final hiring. It uses intelligent parsers to shortlist candidates and manages the interview workflow seamlessly.',
                            metrics: [
                                { value: '85%', label: 'Faster screening' },
                                { value: '100%', label: 'Digital workflow' }
                            ],
                            tags: ['React', 'Node.js', 'Python', 'AI Prompts'],
                            iconColor: '#10B981', // Green
                            svg: (
                                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M20 50h10l8-20 12 40 8-24 8 16h14" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                    <circle cx="20" cy="50" r="4" fill="#10B981" />
                                    <circle cx="80" cy="62" r="4" fill="#3B82F6" />
                                </svg>
                            )
                        },
                        {
                            id: 'proj-crm',
                            category: 'SaaS Platform',
                            title: 'Unified Multi-Channel CRM',
                            description: 'A powerful CRM system that records inquiries and leads from diverse sources including Meta (Social Media), call centers, and walk-ins. Designed to enhance sales through unified communication and tracking.',
                            metrics: [
                                { value: '3x', label: 'Lead conversion' },
                                { value: '360°', label: 'Customer view' }
                            ],
                            tags: ['React', 'NestJS', 'PostgreSQL', 'Meta Graph API'],
                            iconColor: '#3B82F6', // Blue
                            svg: (
                                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <rect x="20" y="20" width="60" height="60" rx="8" stroke="#3B82F6" strokeWidth="2" />
                                    <path d="M20 40h60M40 20v60" stroke="#3B82F6" strokeWidth="2" />
                                    <circle cx="50" cy="50" r="8" fill="#3B82F6" />
                                </svg>
                            )
                        },
                        {
                            id: 'proj-ecommerce',
                            category: 'E-commerce & Bot',
                            title: 'WhatsApp Order Automation',
                            description: 'Developed an automated WhatsApp integration for an e-commerce platform that handles high-volume order confirmations instantly, reducing manual overhead and increasing customer trust.',
                            metrics: [
                                { value: '0s', label: 'Delay in confirmation' },
                                { value: '10k+', label: 'Orders processed/mo' }
                            ],
                            tags: ['Node.js', 'WhatsApp API', 'Webhooks'],
                            iconColor: '#F59E0B', // Amber
                            svg: (
                                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M25 70L75 30M75 30H45M75 30V60" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                    <circle cx="25" cy="70" r="5" fill="#F59E0B" />
                                    <circle cx="75" cy="30" r="5" fill="#F59E0B" />
                                </svg>
                            )
                        },
                        {
                            id: 'proj-ai-email',
                            category: 'AI Agents',
                            title: 'AI Email Triage & Summarization',
                            description: 'An intelligent AI agent that fetches incoming emails, classifies them as important or unimportant, generates concise summaries of the critical ones, and forwards the insights directly to WhatsApp.',
                            metrics: [
                                { value: '95%', label: 'Classification accuracy' },
                                { value: '2hrs', label: 'Saved daily' }
                            ],
                            tags: ['LangChain', 'OpenAI', 'IMAP', 'WhatsApp API'],
                            iconColor: '#A855F7', // Purple
                            svg: (
                                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <rect x="15" y="25" width="70" height="50" rx="4" stroke="#A855F7" strokeWidth="2" />
                                    <path d="M15 35L50 55L85 35" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <circle cx="85" cy="75" r="6" fill="#A855F7" />
                                </svg>
                            )
                        }
                    ].map((project, index) => (
                        <article key={project.id} className="portfolio-card reveal" style={{ '--delay': `${index * 100}ms` }}>
                            <div className="pf-image" style={{ '--theme-color': project.iconColor }}>
                                <div className="pf-image-placeholder">
                                    {project.svg}
                                </div>
                                <div className="pf-overlay">
                                    <span className="pf-view-btn">View Details →</span>
                                </div>
                                <div className="pf-category">{project.category}</div>
                            </div>
                            <div className="pf-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="pf-metrics">
                                    {project.metrics.map((metric, i) => (
                                        <div key={i} className="pf-metric"><span>{metric.value}</span>{metric.label}</div>
                                    ))}
                                </div>
                                <div className="pf-tags">
                                    {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="portfolio-cta reveal">
                    <a href="#contact" className="btn-outline">Discuss Your Next Project →</a>
                </div>
            </div>
        </section>
    );
}
