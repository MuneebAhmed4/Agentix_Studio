import { useEffect } from 'react';

export default function Blog() {
    useEffect(() => {
        const revealEls = document.querySelectorAll('.blog .reveal');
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
        <section className="blog" id="blog" aria-label="Blog and insights">
            <div className="section-container">
                <div className="section-header reveal">
                    <span className="section-tag">Thought Leadership</span>
                    <h2 className="section-title">Insights from the<br /><span className="gradient-text">Engineering Frontier</span></h2>
                    <p className="section-sub">Stay ahead with our perspectives on AI, automation, SaaS architecture, and enterprise technology.</p>
                </div>

                <div className="blog-grid">
                    <article className="blog-card reveal featured-blog" id="blog-1">
                        <div className="blog-cat">AI & Automation</div>
                        <div className="blog-date">February 28, 2026</div>
                        <h3>The Rise of Agentic AI: How Autonomous Agents Are Reshaping Enterprise Operations</h3>
                        <p>Beyond basic chatbots — we explore how multi-agent AI systems are now orchestrating complex business workflows with minimal human oversight, and what this means for your organization.</p>
                        <div className="blog-meta">
                            <div className="blog-author">
                                <div className="blog-avatar">AS</div>
                                <span>Alex Shah, CTO</span>
                            </div>
                            <a href="#" className="blog-read-link" aria-label="Read article: The Rise of Agentic AI">Read Article →</a>
                        </div>
                    </article>

                    <article className="blog-card reveal" id="blog-2">
                        <div className="blog-cat">Full-Stack</div>
                        <div className="blog-date">February 14, 2026</div>
                        <h3>Next.js 15 vs Remix: Choosing the Right Framework for Your SaaS Product</h3>
                        <p>A technical deep-dive comparing rendering strategies, DX, and performance implications for product teams making architecture decisions in 2026.</p>
                        <div className="blog-meta">
                            <div className="blog-author">
                                <div className="blog-avatar">NK</div>
                                <span>Nadia Khan, Lead Engineer</span>
                            </div>
                            <a href="#" className="blog-read-link" aria-label="Read article: Next.js 15 vs Remix">Read →</a>
                        </div>
                    </article>

                    <article className="blog-card reveal" id="blog-3">
                        <div className="blog-cat">Enterprise Tech</div>
                        <div className="blog-date">January 30, 2026</div>
                        <h3>From Chaos to Clarity: Building an AI-Ready Data Infrastructure for Your Business</h3>
                        <p>Before your enterprise can truly leverage AI, the data foundation must be solid. Here's our framework for assessing and building AI-ready data pipelines.</p>
                        <div className="blog-meta">
                            <div className="blog-author">
                                <div className="blog-avatar">RM</div>
                                <span>Reza Mirza, Data Architect</span>
                            </div>
                            <a href="#" className="blog-read-link" aria-label="Read article: AI-Ready Data Infrastructure">Read →</a>
                        </div>
                    </article>
                </div>

                <div className="blog-cta reveal">
                    <a href="#" className="btn-outline">View All Articles →</a>
                </div>
            </div>
        </section>
    );
}
