import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, slideInRight, stagger, viewportOnce } from '../utils/animations';

const heroStagger = stagger(0.13);

const statVariant = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0, 0, 1] } },
};

export default function Hero() {
    const counterRefs = useRef([]);
    const containerRef = useRef(null);

    useEffect(() => {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-target'), 10);
                    const duration = 1800;
                    const startTime = performance.now();
                    function update(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        el.textContent = Math.floor(eased * target);
                        if (progress < 1) requestAnimationFrame(update);
                        else el.textContent = target;
                    }
                    requestAnimationFrame(update);
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        counterRefs.current.forEach(el => { if (el) counterObserver.observe(el); });

        const container = containerRef.current;
        if (container) {
            const colors = [
                'rgba(124,58,237,0.7)',
                'rgba(6,182,212,0.6)',
                'rgba(168,85,247,0.5)',
                'rgba(59,130,246,0.5)',
            ];
            for (let i = 0; i < 25; i++) {
                const p = document.createElement('div');
                p.className = 'particle';
                const size = Math.random() * 3 + 1;
                const x = Math.random() * 100;
                const duration = Math.random() * 15 + 10;
                const delay = Math.random() * 15;
                const color = colors[Math.floor(Math.random() * colors.length)];
                Object.assign(p.style, {
                    left: `${x}%`,
                    width: `${size}px`,
                    height: `${size}px`,
                    background: color,
                    animationDuration: `${duration}s`,
                    animationDelay: `${delay}s`,
                });
                container.appendChild(p);
            }
        }

        return () => counterObserver.disconnect();
    }, []);

    return (
        <section className="hero" id="home" aria-label="Hero section">
            <div className="hero-bg">
                <div className="hero-grid"></div>
                <div className="hero-orb orb-1"></div>
                <div className="hero-orb orb-2"></div>
                <div className="hero-orb orb-3"></div>
                <div className="particles" ref={containerRef}></div>
            </div>

            <div className="hero-container">
                {/* Left content — stagger children on mount */}
                <motion.div
                    className="hero-content"
                    variants={heroStagger}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div className="hero-badge" variants={fadeUp}>
                        <span className="badge-dot"></span>
                        AI-Powered Digital Transformation
                    </motion.div>

                    <motion.h1 className="hero-headline" variants={fadeUp}>
                        We Build <span className="gradient-text">Intelligent</span><br />
                        Digital Systems<br />
                        <span className="gradient-text-2">That Scale.</span>
                    </motion.h1>

                    <motion.p className="hero-sub" variants={fadeUp}>
                        From full-stack applications to enterprise AI agents — Agentix Studio is your end-to-end technology partner, engineering digital products that drive growth and operational excellence.
                    </motion.p>

                    <motion.div className="hero-actions" variants={fadeUp}>
                        <motion.a
                            href="#contact"
                            className="btn-primary"
                            whileHover={{ y: -2, boxShadow: '0 8px 28px rgba(124,58,237,0.45)' }}
                            whileTap={{ y: 0, scale: 0.98 }}
                        >
                            <span>Get a Free Strategy Call</span>
                            <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </motion.a>
                        <motion.a
                            href="#work"
                            className="btn-secondary"
                            whileHover={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.04)' }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <svg viewBox="0 0 24 24" fill="none"><path d="M5 3l14 9-14 9V3z" fill="currentColor" /></svg>
                            View Our Work
                        </motion.a>
                    </motion.div>

                    <motion.div className="hero-stats" variants={stagger(0.08)} initial="hidden" animate="visible">
                        <motion.div className="stat-item" variants={statVariant}>
                            <span className="stat-num" data-target="120" ref={el => counterRefs.current[0] = el}>0</span><span className="stat-num">+</span>
                            <span className="stat-label">Projects Delivered</span>
                        </motion.div>
                        <div className="stat-divider"></div>
                        <motion.div className="stat-item" variants={statVariant}>
                            <span className="stat-num" data-target="98" ref={el => counterRefs.current[1] = el}>0</span><span className="stat-num">%</span>
                            <span className="stat-label">Client Retention</span>
                        </motion.div>
                        <div className="stat-divider"></div>
                        <motion.div className="stat-item" variants={statVariant}>
                            <span className="stat-num" data-target="7" ref={el => counterRefs.current[2] = el}>0</span><span className="stat-num">+</span>
                            <span className="stat-label">Years of Excellence</span>
                        </motion.div>
                        <div className="stat-divider"></div>
                        <motion.div className="stat-item" variants={statVariant}>
                            <span className="stat-num" data-target="40" ref={el => counterRefs.current[3] = el}>0</span><span className="stat-num">+</span>
                            <span className="stat-label">Expert Engineers</span>
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Right visual — slide in from right */}
                <motion.div
                    className="hero-visual"
                    variants={slideInRight}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.35, duration: 0.8, ease: [0.2, 0, 0, 1] }}
                >
                    <div className="hero-dashboard" role="img" aria-label="Agentix Studio AI workflow dashboard">
                        <div className="hd-chrome">
                            <div className="hd-dots">
                                <span className="hd-dot hd-dot-r"></span>
                                <span className="hd-dot hd-dot-y"></span>
                                <span className="hd-dot hd-dot-g"></span>
                            </div>
                            <div className="hd-urlbar">app.agentixstudio.io/workflow</div>
                            <div className="hd-chrome-icons" aria-hidden="true">
                                <svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2"/><path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8a5 5 0 0 0 10 0M8 3v5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                            </div>
                        </div>

                        <div className="hd-body">
                            <nav className="hd-sidebar" aria-hidden="true">
                                <div className="hd-sb-item hd-sb-active">
                                    <svg viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="1" width="6" height="6" rx="1.5"/><rect x="9" y="1" width="6" height="6" rx="1.5"/><rect x="1" y="9" width="6" height="6" rx="1.5"/><rect x="9" y="9" width="6" height="6" rx="1.5"/></svg>
                                </div>
                                <div className="hd-sb-item">
                                    <svg viewBox="0 0 16 16" fill="none"><path d="M2 5h12M2 8h8M2 11h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                                </div>
                                <div className="hd-sb-item">
                                    <svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.4"/><path d="M2 14c0-3 2.7-5 6-5s6 2 6 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                                </div>
                                <div className="hd-sb-item">
                                    <svg viewBox="0 0 16 16" fill="none"><path d="M8 2l1.5 4.5H14l-3.7 2.7 1.4 4.3L8 11.2l-3.7 2.3 1.4-4.3L2 6.5h4.5z" stroke="currentColor" strokeWidth="1.2"/></svg>
                                </div>
                                <div className="hd-sb-divider"></div>
                                <div className="hd-sb-item hd-sb-bottom">
                                    <svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4"/><path d="M8 5v4M8 11v.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                                </div>
                            </nav>

                            <div className="hd-main">
                                <div className="hd-workflow-panel">
                                    <div className="hd-panel-head">
                                        <div className="hd-panel-left">
                                            <span className="hd-panel-title">AI Workflow Orchestrator</span>
                                            <span className="hd-panel-sub">v2.4 · 3 agents active</span>
                                        </div>
                                        <div className="hd-live-badge">
                                            <span className="hd-live-dot"></span>
                                            Live
                                        </div>
                                    </div>

                                    <div className="hd-workflow">
                                        <div className="hd-node hd-node-input">
                                            <div className="hd-node-icon">
                                                <svg viewBox="0 0 16 16" fill="none"><rect x="1" y="3" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M5 7h6M5 9.5h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                                            </div>
                                            <span>Input</span>
                                        </div>
                                        <div className="hd-connector"><div className="hd-flow-dot"></div></div>
                                        <div className="hd-node hd-node-ai">
                                            <div className="hd-node-icon">
                                                <svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.4"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.1 3.1l1.4 1.4M11.5 11.5l1.4 1.4M3.1 12.9l1.4-1.4M11.5 4.5l1.4-1.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                                            </div>
                                            <span>AI Agent</span>
                                            <div className="hd-node-pulse"></div>
                                        </div>
                                        <div className="hd-connector"><div className="hd-flow-dot hd-flow-dot-2"></div></div>
                                        <div className="hd-node hd-node-output">
                                            <div className="hd-node-icon">
                                                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                            </div>
                                            <span>Output</span>
                                        </div>
                                    </div>

                                    <div className="hd-activity">
                                        <div className="hd-activity-row">
                                            <span>Processing</span>
                                            <div className="hd-bar"><div className="hd-bar-fill" style={{ width: '88%' }}></div></div>
                                            <span className="hd-pct">88%</span>
                                        </div>
                                        <div className="hd-activity-row">
                                            <span>Classifying</span>
                                            <div className="hd-bar"><div className="hd-bar-fill hd-bar-delay-1" style={{ width: '73%' }}></div></div>
                                            <span className="hd-pct">73%</span>
                                        </div>
                                        <div className="hd-activity-row">
                                            <span>Routing</span>
                                            <div className="hd-bar"><div className="hd-bar-fill hd-bar-delay-2" style={{ width: '61%' }}></div></div>
                                            <span className="hd-pct">61%</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="hd-metrics-row">
                                    <div className="hd-metric-card">
                                        <span className="hd-m-value hd-m-purple">1,247</span>
                                        <span className="hd-m-label">Tasks Today</span>
                                        <span className="hd-m-trend hd-trend-up">↑ 12%</span>
                                    </div>
                                    <div className="hd-metric-card">
                                        <span className="hd-m-value hd-m-cyan">98.7%</span>
                                        <span className="hd-m-label">AI Accuracy</span>
                                        <span className="hd-m-trend hd-trend-up">↑ 0.3%</span>
                                    </div>
                                    <div className="hd-metric-card">
                                        <span className="hd-m-value hd-m-green">4.2h</span>
                                        <span className="hd-m-label">Time Saved</span>
                                        <span className="hd-m-trend hd-trend-up">↑ 18%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="img-glow"></div>
                </motion.div>
            </div>

            <motion.div
                className="hero-scroll-indicator"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
            >
                <div className="scroll-dot"></div>
                <span>Scroll to explore</span>
            </motion.div>
        </section>
    );
}
