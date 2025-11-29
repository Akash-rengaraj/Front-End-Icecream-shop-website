import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero: React.FC = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <section className="hero" id="home" ref={ref}>
            <div className="hero-content container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h1 className="hero-title">
                        <span className="hero-title-small">Welcome to</span><br />
                        Millora
                    </h1>
                    <p className="hero-subtitle">
                        Where artistry meets indulgence. Experience the finest handcrafted ice cream,
                        made with passion and the purest ingredients.
                    </p>
                    <div className="hero-actions">
                        <Link to="/shop" className="btn btn-primary btn-lg">Discover the Collection</Link>
                    </div>
                </motion.div>
            </div>
            <motion.div
                className="hero-background"
                style={{ y, opacity }}
            >
                {/* Background image handled by CSS */}
            </motion.div>
        </section>
    );
};

export default Hero;
