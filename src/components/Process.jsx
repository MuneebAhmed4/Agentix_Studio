import { motion } from 'framer-motion';
import { fadeUp, stagger, viewportOnce } from '../utils/animations';

const stepStagger = stagger(0.09);

export default function Process() {
    return (
        <section className="process" id="process" aria-label="Our development process">
            <div className="section-container">
                <motion.div
                    className="section-header"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    <span className="section-tag">How We Work</span>
                    <h2 className="section-title">A Process Engineered<br /><span className="gradient-text">for Excellence</span></h2>
                    <p className="section-sub">Our battle-tested delivery methodology ensures every project ships on time, on budget, and beyond expectations.</p>
                </motion.div>

                <motion.div
                    className="process-timeline"
                    variants={stepStagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    <div className="process-line"></div>

                    {[
                        {
                            id: 'step-discovery', num: '01', title: 'Discovery',
                            desc: 'Deep-dive into your business goals, technical constraints, and user needs. We document everything before a single line of code is written.',
                            items: ['Stakeholder interviews', 'Technical audit', 'Scope definition'],
                            icon: <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /><path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        },
                        {
                            id: 'step-design', num: '02', title: 'Design',
                            desc: 'System architecture design, user flow mapping, and high-fidelity prototyping — all reviewed and signed off before development begins.',
                            items: ['Architecture blueprint', 'UX wireframes', 'Design system'],
                            icon: <svg viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /><path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /><path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        },
                        {
                            id: 'step-development', num: '03', title: 'Development',
                            desc: 'Agile sprints with weekly demos. Clean, documented code with CI/CD pipelines, automated testing, and real-time progress tracking.',
                            items: ['Agile 2-week sprints', 'CI/CD automation', 'Weekly deliverables'],
                            icon: <svg viewBox="0 0 24 24" fill="none"><polyline points="16 18 22 12 16 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /><polyline points="8 6 2 12 8 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        },
                        {
                            id: 'step-deployment', num: '04', title: 'Deployment',
                            desc: 'Zero-downtime deployments with monitoring, alerting, and performance optimization. Go live with confidence.',
                            items: ['Staging environment', 'Performance testing', 'Go-live support'],
                            icon: <svg viewBox="0 0 24 24" fill="none"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /><polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        },
                        {
                            id: 'step-support', num: '05', title: 'Support',
                            desc: 'Post-launch partnership with proactive monitoring, rapid bug fixes, and ongoing feature development as your business grows.',
                            items: ['24/7 monitoring', 'SLA-backed response', 'Iterative improvements'],
                            icon: <svg viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        },
                    ].map(step => (
                        <motion.article className="process-step" id={step.id} key={step.id} variants={fadeUp}>
                            <div className="step-num">{step.num}</div>
                            <div className="step-icon" aria-hidden="true">{step.icon}</div>
                            <h3>{step.title}</h3>
                            <p>{step.desc}</p>
                            <ul>{step.items.map(item => <li key={item}>{item}</li>)}</ul>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
