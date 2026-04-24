import { motion } from 'framer-motion';
import { fadeUp, stagger, viewportOnce } from '../utils/animations';

const cardStagger = stagger(0.1);
const badgeStagger = stagger(0.08);

export default function Testimonials() {
    return (
        <section className="testimonials" id="testimonials" aria-label="Client testimonials">
            <div className="section-container">
                <motion.div
                    className="section-header"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    <span className="section-tag">Client Stories</span>
                    <h2 className="section-title">Results That<br /><span className="gradient-text">Our Clients Love</span></h2>
                </motion.div>

                <motion.div
                    className="testimonials-grid"
                    variants={cardStagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    {[
                        { id: 'testi-1', initials: 'SJ', name: 'Sarah Johnson', role: 'VP of Operations, NovaTech Holdings', quote: '"Agentix Studio transformed our customer support operations. Their AI chatbot now handles 80% of queries autonomously — saving us 3 full-time roles and dramatically improving response times."' },
                        { id: 'testi-2', initials: 'MR', name: 'Marcus Rivera', role: 'CEO, PulseWork (Series A FinTech)', quote: '"We raised our Series A partly off the back of the platform these guys built. Their engineering quality is exceptional — the codebase is clean, scalable, and the team genuinely understood our vision from day one."', featured: true },
                        { id: 'testi-3', initials: 'AK', name: 'Aisha Khalid', role: 'Chief People Officer, Axiom Corp', quote: '"The automation workflows they built for our HR department saved 60 hours of manual work per week. ROI was clear within 6 weeks of go-live. We\'re now expanding to other departments."' },
                        { id: 'testi-4', initials: 'DL', name: 'Daniel Lee', role: 'Product Director, DataPrime Analytics', quote: '"Top-tier UI/UX work. They redesigned our SaaS product and user engagement jumped 45% within the first month. They don\'t just design — they think strategically about product outcomes."' },
                    ].map(t => (
                        <motion.blockquote
                            key={t.id}
                            className={`testi-card${t.featured ? ' featured-testi' : ''}`}
                            id={t.id}
                            variants={fadeUp}
                        >
                            <div className="testi-stars">★★★★★</div>
                            <p>{t.quote}</p>
                            <footer className="testi-author">
                                <div className="testi-avatar">{t.initials}</div>
                                <div>
                                    <strong>{t.name}</strong>
                                    <span>{t.role}</span>
                                </div>
                            </footer>
                        </motion.blockquote>
                    ))}
                </motion.div>

                <motion.div
                    className="trust-indicators"
                    variants={badgeStagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    {[
                        { num: '120+', label: 'Projects Delivered' },
                        { num: '$50M+', label: 'Client Revenue Impact' },
                        { num: '4.9/5', label: 'Clutch Rating' },
                        { num: '15+', label: 'Countries Served' },
                    ].map(b => (
                        <motion.div key={b.label} className="trust-badge" variants={fadeUp}>
                            <span className="ti-num">{b.num}</span>
                            <span className="ti-label">{b.label}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
