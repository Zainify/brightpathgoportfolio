import React from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Globe, PenTool, Share2, Target, Video } from 'lucide-react';

const services = [
    {
        icon: <Share2 size={32} />,
        title: 'Social Media Management',
        description: 'Full-service management of your social presence to grow your community and engagement.'
    },
    {
        icon: <Target size={32} />,
        title: 'Digital Strategy',
        description: 'Data-driven roadmaps to achieve your business goals and maximize ROI.'
    },
    {
        icon: <PenTool size={32} />,
        title: 'Content Creation',
        description: 'Premium photography, videography, and graphic design that captures attention.'
    },
    {
        icon: <BarChart2 size={32} />,
        title: 'Performance Marketing',
        description: 'Paid ad campaigns on Meta, TikTok, and Google that convert.'
    },
    {
        icon: <Globe size={32} />,
        title: 'Web Design',
        description: 'Stunning, high-converting websites that tell your brand story.'
    },
    {
        icon: <Video size={32} />,
        title: 'Video Production',
        description: 'Cinematic storytelling for the vertical video era.'
    }
];

const Services = () => {
    return (
        <section id="services" className="section-padding services-section">
            <div className="container">
                <div className="section-header center-header">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        <span className="section-label">Our Expertise</span>
                        <h2 className="section-title">Comprehensive <span className="gradient-text">Digital Solutions</span></h2>
                    </motion.div>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="service-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
