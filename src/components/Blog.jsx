import { motion } from 'framer-motion';
import { fadeUp, stagger, viewportOnce } from '../utils/animations';

const cardStagger = stagger(0.1);

export default function Blog() {
    return (
        <section className="blog" id="blog" aria-label="Blog and insights">
            <div className="section-container">
                <motion.div
                    className="section-header"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    <span className="section-tag">Thought Leadership</span>
                    <h2 className="section-title">Insights from the<br /><span className="gradient-text">Engineering Frontier</span></h2>
                    <p className="section-sub">Stay ahead with our perspectives on AI, automation, SaaS architecture, and enterprise technology.</p>
                </motion.div>

                <motion.div
                    className="blog-grid"
                    variants={cardStagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    <motion.article className="blog-card featured-blog" id="blog-1" variants={fadeUp}>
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
                    </motion.article>

                    <motion.article className="blog-card" id="blog-2" variants={fadeUp}>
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
                    </motion.article>

                    <motion.article className="blog-card" id="blog-3" variants={fadeUp}>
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
                    </motion.article>
                </motion.div>

                <motion.div
                    className="blog-cta"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    <a href="#" className="btn-outline">View All Articles →</a>
                </motion.div>
            </div>
        </section>
    );
}
