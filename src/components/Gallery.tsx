import React from 'react';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import './Gallery.css';

const images = [
    "https://images.unsplash.com/photo-1557142046-c704a3adf364?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560008581-09826d1de69e?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1488900128323-21503983a07e?q=80&w=800&auto=format&fit=crop"
];

const Gallery: React.FC = () => {
    return (
        <section className="section-gallery">
            <div className="container">
                <motion.div
                    className="gallery-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">Follow the Flavor</h2>
                    <p className="section-subtitle">@millora_icecream</p>
                </motion.div>

                <div className="gallery-grid">
                    {images.map((src, index) => (
                        <motion.div
                            key={index}
                            className={`gallery-item item-${index}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <img src={src} alt="Ice cream delight" />
                            <div className="gallery-overlay">
                                <Instagram size={32} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
