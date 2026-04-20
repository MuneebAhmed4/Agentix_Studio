import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

// EmailJS credentials from .env
const EJ_SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EJ_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EJ_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
    const [formData, setFormData] = useState({
        fname: '', lname: '', email: '', company: '', service: '', budget: '', message: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'success' | 'error'

    useEffect(() => {
        const revealEls = document.querySelectorAll('.contact .reveal');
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

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.fname.trim()) newErrors.fname = 'First name is required.';
        if (!formData.lname.trim()) newErrors.lname = 'Last name is required.';
        if (!formData.email.trim()) newErrors.email = 'Email is required.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Valid email is required.';
        if (!formData.service) newErrors.service = 'Service is required.';
        if (!formData.message.trim() || formData.message.length < 20) newErrors.message = 'Please provide more detail (min 20 chars).';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setIsSubmitting(true);
        setSubmitState('idle');

        const templateParams = {
            from_name: `${formData.fname} ${formData.lname}`,
            from_email: formData.email,
            company: formData.company || 'N/A',
            service: formData.service,
            budget: formData.budget || 'Not specified',
            message: formData.message,
            // recipient — must match {{to_email}} in your EmailJS template
            to_email: 'agentixstudio@gmail.com',
        };

        try {
            await emailjs.send(EJ_SERVICE, EJ_TEMPLATE, templateParams, EJ_KEY);
            setSubmitState('success');
            setFormData({ fname: '', lname: '', email: '', company: '', service: '', budget: '', message: '' });
        } catch (err) {
            console.error('EmailJS error:', err);
            setSubmitState('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="contact" id="contact" aria-label="Contact and booking">
            <div className="section-container">
                <div className="contact-grid">
                    <div className="contact-info reveal">
                        <span className="section-tag">Let's Talk</span>
                        <h2 className="section-title">Start Your<br /><span className="gradient-text">Transformation</span></h2>
                        <p>Tell us about your project and we'll get back to you within 24 hours with next steps.</p>

                        <div className="contact-details">
                            <div className="cd-item">
                                <div className="cd-icon">
                                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div>
                                    <strong>Headquarters</strong>
                                    <span>Lahore, Pakistan · Remote-first globally</span>
                                </div>
                            </div>
                            <div className="cd-item">
                                <div className="cd-icon">
                                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div>
                                    <strong>Email</strong>
                                    <a href="mailto:agentixstudio@gmail.com">agentixstudio@gmail.com</a>
                                </div>
                            </div>
                            <div className="cd-item">
                                <div className="cd-icon">
                                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                                        <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div>
                                    <strong>Response time</strong>
                                    <span>Within 24 hours · Mon–Fri</span>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            <a href="https://www.facebook.com/agentixstudio" className="social-link" aria-label="Facebook profile" target="_blank" rel="noopener noreferrer">
                                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="16" height="16">
                                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="LinkedIn profile">
                                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="16" height="16">
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                                    <circle cx="4" cy="4" r="2" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="Twitter/X profile">
                                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="16" height="16">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="GitHub profile">
                                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="16" height="16">
                                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="contact-form-wrap reveal">
                        {submitState === 'success' ? (
                            <div className="form-success" id="formSuccess">
                                <div className="success-icon">
                                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                                        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <strong>Message sent successfully!</strong>
                                <p>We'll be in touch within 24 hours. Check your inbox for a confirmation.</p>
                                <button
                                    className="btn-outline"
                                    style={{ marginTop: '16px', fontSize: '0.875rem', padding: '10px 24px' }}
                                    onClick={() => setSubmitState('idle')}
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form className="contact-form" id="contactForm" noValidate onSubmit={handleSubmit}>
                                {submitState === 'error' && (
                                    <div className="form-error-banner">
                                        Something went wrong — please email us directly at{' '}
                                        <a href="mailto:agentixstudio@gmail.com">agentixstudio@gmail.com</a>
                                    </div>
                                )}
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="fname">First Name *</label>
                                        <input type="text" id="fname" name="fname" placeholder="John" required autoComplete="given-name" value={formData.fname} onChange={handleChange} className={errors.fname ? 'error' : ''} />
                                        {errors.fname && <span className="field-error visible">{errors.fname}</span>}
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="lname">Last Name *</label>
                                        <input type="text" id="lname" name="lname" placeholder="Smith" required autoComplete="family-name" value={formData.lname} onChange={handleChange} className={errors.lname ? 'error' : ''} />
                                        {errors.lname && <span className="field-error visible">{errors.lname}</span>}
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Business Email *</label>
                                    <input type="email" id="email" name="email" placeholder="john@company.com" required autoComplete="email" value={formData.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                                    {errors.email && <span className="field-error visible">{errors.email}</span>}
                                </div>
                                <div className="form-group">
                                    <label htmlFor="company">Company Name</label>
                                    <input type="text" id="company" name="company" placeholder="Your Company Ltd." autoComplete="organization" value={formData.company} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="service">Service of Interest *</label>
                                    <div className="select-wrap">
                                        <select id="service" name="service" required value={formData.service} onChange={handleChange} className={errors.service ? 'error' : ''}>
                                            <option value="">Select a service...</option>
                                            <option value="Full-Stack Web & Mobile Development">Full-Stack Web &amp; Mobile Development</option>
                                            <option value="AI Agents & Chatbot Development">AI Agents &amp; Chatbot Development</option>
                                            <option value="UI/UX Design & Product Strategy">UI/UX Design &amp; Product Strategy</option>
                                            <option value="Business Process Automation">Business Process Automation</option>
                                            <option value="Multiple Services / Full Partner">Multiple Services / Full Partner</option>
                                        </select>
                                        <span className="select-arrow">▾</span>
                                    </div>
                                    {errors.service && <span className="field-error visible">{errors.service}</span>}
                                </div>
                                <div className="form-group">
                                    <label htmlFor="budget">Estimated Budget</label>
                                    <div className="select-wrap">
                                        <select id="budget" name="budget" value={formData.budget} onChange={handleChange}>
                                            <option value="">Select budget range...</option>
                                            <option value="Under $10,000">Under $10,000</option>
                                            <option value="$10,000 – $50,000">$10,000 – $50,000</option>
                                            <option value="$50,000 – $100,000">$50,000 – $100,000</option>
                                            <option value="$100,000+">$100,000+</option>
                                        </select>
                                        <span className="select-arrow">▾</span>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Project Details *</label>
                                    <textarea id="message" name="message" rows="4" placeholder="Describe your project, goals, timeline, and any specific requirements..." required value={formData.message} onChange={handleChange} className={errors.message ? 'error' : ''}></textarea>
                                    {errors.message && <span className="field-error visible">{errors.message}</span>}
                                </div>
                                <button type="submit" className="btn-primary btn-submit" id="form-submit" disabled={isSubmitting}>
                                    {isSubmitting ? (
                                        <span className="btn-loading">Sending...</span>
                                    ) : (
                                        <>
                                            <span className="btn-text">Send Message &amp; Book a Call</span>
                                            <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
