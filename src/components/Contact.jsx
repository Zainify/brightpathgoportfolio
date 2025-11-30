import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Instagram, Linkedin, Twitter, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: 'Social Media Management',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, email, service, message } = formData;

        const whatsappMessage = `*New Project Inquiry*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Service:* ${service}%0A*Message:* ${message}`;

        const whatsappUrl = `https://wa.me/923130886349?text=${whatsappMessage}`;

        window.open(whatsappUrl, '_blank');
    };

    return (
        <section id="contact" className="section-padding contact-section">
            <div className="container">
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <span className="section-label">Get in Touch</span>
                        <h2 className="section-title">Let's Build Something <span className="gradient-text">Extraordinary.</span></h2>
                        <p className="section-description">
                            Ready to take your brand to the next level? We're currently accepting new clients for Q4 2024.
                        </p>

                        <div className="contact-details">
                            <div className="contact-item">
                                <div className="icon-box"><Mail /></div>
                                <div>
                                    <h4>Email Us</h4>
                                    <p>brightpathgo@gmail.com</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="icon-box"><Phone /></div>
                                <div>
                                    <h4>Call Us</h4>
                                    <p>+92 313 0886349</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="icon-box"><MapPin /></div>
                                <div>
                                    <h4>Role</h4>
                                    <p>Digital Marketing +<br />Social Media Manager</p>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            <a href="#" className="social-link"><Instagram /></a>
                            <a href="#" className="social-link"><Linkedin /></a>
                            <a href="#" className="social-link"><Twitter /></a>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@example.com"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Service Interested In</label>
                            <select
                                name="service"
                                value={formData.service}
                                onChange={handleChange}
                            >
                                <option>Social Media Management</option>
                                <option>Digital Strategy</option>
                                <option>Content Creation</option>
                                <option>Performance Marketing</option>
                                <option>Web Design</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea
                                rows="4"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell us about your project..."
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn-primary full-width">
                            Send Message <Send size={18} style={{ marginLeft: '8px' }} />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
