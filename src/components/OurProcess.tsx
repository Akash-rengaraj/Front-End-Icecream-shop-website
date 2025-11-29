import React from 'react';
import { motion } from 'framer-motion';
import './OurProcess.css';

const steps = [
    {
        id: 1,
        title: "Sourcing the Best",
        description: "We travel the globe to find the finest vanilla beans from Madagascar, rich cocoa from Ecuador, and fresh fruits from local organic farms.",
        image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Artisanal Churning",
        description: "Our gelato is slow-churned in small batches to ensure a dense, creamy texture that supermarket brands simply can't match.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Flavor Fusion",
        description: "We experiment with bold combinations, layering textures and tastes to create a symphony of flavor in every scoop.",
        image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=800&auto=format&fit=crop"
    }
];

const OurProcess: React.FC = () => {
    return (
        <section className="section-process">
            <div className="container">
                <motion.div
                    className="process-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">From Farm to Spoon</h2>
                    <p className="section-subtitle">The journey of perfection.</p>
                </motion.div>

                <div className="process-steps">
                    {steps.map((step, index) => (
                        <div key={step.id} className={`process-step ${index % 2 !== 0 ? 'reverse' : ''}`}>
                            <motion.div
                                className="process-content"
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            >
                                <span className="step-number">0{step.id}</span>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </motion.div>
                            <motion.div
                                className="process-image-wrapper"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="process-image">
                                    <img src={step.image} alt={step.title} />
                                </div>
                                <div className="abstract-shape"></div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurProcess;
