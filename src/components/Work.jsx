import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp, Users, Eye } from 'lucide-react';

const projects = [
    {
        title: 'Neon Verse',
        category: 'Social Media Strategy',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800',
        stat: '+250% Engagement',
        icon: <TrendingUp size={16} />
    },
    {
        title: 'Velvet & Gold',
        category: 'Brand Identity',
        image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800',
        stat: '10k New Followers',
        icon: <Users size={16} />
    },
    {
        title: 'Tech Flow',
        category: 'Digital Marketing',
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800',
        stat: '500% ROI',
        icon: <TrendingUp size={16} />
    },
    {
        title: 'Urban Pulse',
        category: 'Content Creation',
        image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800',
        stat: '1M+ Views',
        icon: <Eye size={16} />
    },
    {
        title: 'Aura Aesthetics',
        category: 'Rebranding',
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
        stat: 'Brand of the Year',
        icon: <TrendingUp size={16} />
    },
    {
        title: 'Midnight Run',
        category: 'Campaign Launch',
        image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800',
        stat: 'Sold Out in 24h',
        icon: <TrendingUp size={16} />
    }
];

const Work = () => {
    return (
        <section id="work" className="section-padding work-section">
            <div className="container">
                <div className="section-header">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="section-label">Selected Work</span>
                        <h2 className="section-title">Our <span className="gradient-text">Masterpieces</span></h2>
                    </motion.div>
                    <motion.button
                        className="btn-secondary"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        View All Projects
                    </motion.button>
                </div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="project-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                                <div className="project-overlay">
                                    <div className="project-stat">
                                        {project.icon} {project.stat}
                                    </div>
                                    <button className="view-project-btn">
                                        View Case Study <ArrowUpRight size={20} />
                                    </button>
                                </div>
                            </div>
                            <div className="project-info">
                                <span className="project-category">{project.category}</span>
                                <h3 className="project-title">{project.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
