import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Globe3D from './Globe3D';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-bg-glow"></div>
            <div className="container hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="hero-label">Digital Marketing Agency</span>
                    <h1 className="hero-title">
                        We Build <br />
                        <span className="gradient-text">Iconic Brands</span>
                    </h1>
                </motion.div>

                <motion.p
                    className="hero-subtitle"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    Elevate your social media presence with data-driven strategies and premium creative direction.
                </motion.p>

                <motion.div
                    className="hero-actions"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                >
                    <a href="#contact" className="btn-primary">
                        Let's Talk <ArrowRight size={20} />
                    </a>
                    <a href="#work" className="btn-secondary">
                        View Portfolio
                    </a>
                </motion.div>
            </div>

            {/* Abstract decorative elements */}
            <div className="hero-decoration">
                <Globe3D />
            </div>
        </section>
    );
};

export default Hero;
