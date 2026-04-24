import { motion } from 'framer-motion';
import { fadeUp, stagger, viewportOnce } from '../utils/animations';

const ctaStagger = stagger(0.12);

export default function CTA() {
    return (
        <section className="cta-section" id="cta" aria-label="Call to action">
            <div className="cta-bg">
                <div className="cta-orb-1"></div>
                <div className="cta-orb-2"></div>
            </div>
            <motion.div
                className="cta-container"
                variants={ctaStagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
            >
                <motion.div className="cta-badge" variants={fadeUp}>
                    Limited Availability — Q2 2026 Spots Almost Full
                </motion.div>
                <motion.h2 className="cta-title" variants={fadeUp}>
                    Ready to Build<br /><span className="gradient-text">Something Exceptional?</span>
                </motion.h2>
                <motion.p className="cta-sub" variants={fadeUp}>
                    Book a free 45-minute strategy call with our senior architects. We'll analyze your needs, suggest the right technology approach, and provide a project roadmap — at zero cost.
                </motion.p>
                <motion.div className="cta-actions" variants={fadeUp}>
                    <motion.a
                        href="#contact"
                        className="btn-primary btn-large"
                        id="main-cta"
                        whileHover={{ y: -2, boxShadow: '0 8px 28px rgba(124,58,237,0.45)' }}
                        whileTap={{ y: 0, scale: 0.98 }}
                    >
                        Book a Free Strategy Call
                        <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </motion.a>
                    <div className="cta-guarantee">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" /></svg>
                        No commitment required · NDA available
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
