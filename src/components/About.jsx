import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const stats = [
    { number: '5+', label: 'Years Experience' },
    { number: '100+', label: 'Projects Delivered' },
    { number: '50M+', label: 'Reach Generated' },
    { number: '20+', label: 'Industry Awards' }
];

const About = () => {
    return (
        <section id="about" className="section-padding about-section">
            <div className="container">
                <div className="about-grid">
                    <motion.div
                        className="about-image-wrapper"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="about-image-placeholder">
                            {/* Placeholder for user image */}
                            <div className="image-overlay"></div>
                        </div>
                        <div className="experience-badge">
                            <span className="years">5+</span>
                            <span className="text">Years of<br />Excellence</span>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-content"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="section-label">About Us</span>
                        <h2 className="section-title">We Don't Just Manage Socials, We <span className="gradient-text">Ignite Movements.</span></h2>
                        <p className="section-description">
                            In a world of noise, we help your brand find its voice. We are a team of digital natives, strategists, and creatives dedicated to scaling brands through data-driven social media management and high-impact digital marketing campaigns.
                        </p>

                        <ul className="feature-list">
                            {['Data-Driven Strategy', 'Premium Content Production', 'Community Management', 'Performance Marketing'].map((item, index) => (
                                <li key={index} className="feature-item">
                                    <CheckCircle className="feature-icon" size={20} />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <div className="stats-grid">
                            {stats.map((stat, index) => (
                                <div key={index} className="stat-item">
                                    <h3 className="stat-number">{stat.number}</h3>
                                    <p className="stat-label">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
