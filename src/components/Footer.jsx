import Logo from './Logo';

export default function Footer() {
    return (
        <footer className="footer" role="contentinfo">
            <div className="footer-container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <a href="#home" className="nav-logo footer-logo" aria-label="Agentix Studio home" style={{ marginBottom: '8px' }}>
                            <div className="logo-icon" style={{ width: '36px', height: '36px', flexShrink: 0 }}>
                                <Logo />
                            </div>
                            <span className="logo-text">Agentix<span>Studio</span></span>
                        </a>
                        <p className="footer-tagline">Building intelligent digital systems that scale. Your end-to-end technology partner for the AI era.</p>
                        <div className="social-links">
                            <a href="https://www.facebook.com/agentixstudio" className="social-link" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="16" height="16">
                                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="LinkedIn">
                                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="16" height="16">
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                                    <circle cx="4" cy="4" r="2" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="Twitter/X">
                                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="16" height="16">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="footer-links-col">
                        <h4>Services</h4>
                        <ul role="list">
                            <li><a href="#services">Full-Stack Development</a></li>
                            <li><a href="#services">AI Agents &amp; Chatbots</a></li>
                            <li><a href="#services">UI/UX Design</a></li>
                            <li><a href="#services">Process Automation</a></li>
                        </ul>
                    </div>

                    <div className="footer-links-col">
                        <h4>Company</h4>
                        <ul role="list">
                            <li><a href="#work">Portfolio</a></li>
                            <li><a href="#process">Our Process</a></li>
                            <li><a href="#blog">Blog &amp; Insights</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-links-col">
                        <h4>Get Started</h4>
                        <p className="footer-cta-text">Ready to build? Let's talk.</p>
                        <a href="#contact" className="btn-primary footer-cta-btn">Book a Free Call</a>
                        <p className="footer-email"><a href="mailto:agentixstudio@gmail.com">agentixstudio@gmail.com</a></p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 Agentix Studio. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
