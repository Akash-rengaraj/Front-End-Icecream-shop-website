import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Users, FlaskConical, Clock, ChefHat } from 'lucide-react';
import './About.css';

const About: React.FC = () => {
    return (
        <div className="page-about">
            <motion.section
                className="about-hero"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <div className="container">
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        Our Story
                    </motion.h1>
                    <motion.p
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        Crafting moments of pure joy, one scoop at a time.
                    </motion.p>
                </div>
            </motion.section>

            <section className="section-story">
                <div className="container">
                    <div className="story-grid">
                        <motion.div
                            className="story-content"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2>It Started with a Scoop</h2>
                            <p>
                                Millora was born from a simple belief: that ice cream shouldn't just be a dessert,
                                but an experience. Founded in 2024, we set out to redefine what premium ice cream could be.
                            </p>
                            <p>
                                We traveled to the vanilla plantations of Madagascar, the cocoa fields of Ecuador,
                                and the fruit orchards of Italy to source ingredients that speak for themselves.
                                No artificial flavors, no shortcuts—just pure, unadulterated passion churned into
                                creamy perfection.
                            </p>
                        </motion.div>
                        <motion.div
                            className="story-image"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <img src="https://media.istockphoto.com/id/855447930/photo/various-of-ice-cream-flavor-in-cones-blueberry-strawberry-pistachio-almond-orange-and-cherry.webp?a=1&b=1&s=612x612&w=0&k=20&c=KLd1OXm5cJO6IEYPJdgVfK-K0oOdN_DErZzgNFjOwnQ=" alt="Making ice cream" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* The Flavor Lab Section */}
            <section className="section-flavor-lab">
                <div className="container">
                    <motion.div
                        className="lab-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <FlaskConical size={48} className="lab-icon" />
                        <h2>The Flavor Lab</h2>
                        <p>Where science meets sweetness. Our experimental kitchen is where magic happens.</p>
                    </motion.div>

                    <div className="lab-grid">
                        <motion.div
                            className="lab-card"
                            whileHover={{ scale: 1.05 }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <h3>Molecular Gastronomy</h3>
                            <p>Using liquid nitrogen for instant freezing to create the smoothest crystals possible.</p>
                        </motion.div>
                        <motion.div
                            className="lab-card"
                            whileHover={{ scale: 1.05 }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <h3>Flavor Pairing AI</h3>
                            <p>We use data to find unexpected combinations like Basil & Strawberry or Olive Oil & Sea Salt.</p>
                        </motion.div>
                        <motion.div
                            className="lab-card"
                            whileHover={{ scale: 1.05 }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <h3>Texture Engineering</h3>
                            <p>Balancing fat, sugar, and air to achieve the perfect "melt-in-mouth" sensation.</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Global Sourcing Map Section */}
            <section className="section-sourcing">
                <div className="container">
                    <motion.div
                        className="sourcing-header"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2>Global Sourcing</h2>
                        <p>We go to the ends of the earth for the best ingredients.</p>
                    </motion.div>

                    <div className="map-container">
                        {/* Abstract representation of a map */}
                        <div className="map-bg"></div>
                        <motion.div
                            className="map-point point-madagascar"
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, type: "spring" }}
                        >
                            <div className="point-dot"></div>
                            <div className="point-label">
                                <strong>Madagascar</strong>
                                <span>Vanilla Beans</span>
                            </div>
                        </motion.div>
                        <motion.div
                            className="map-point point-ecuador"
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, type: "spring" }}
                        >
                            <div className="point-dot"></div>
                            <div className="point-label">
                                <strong>Ecuador</strong>
                                <span>Dark Cocoa</span>
                            </div>
                        </motion.div>
                        <motion.div
                            className="map-point point-italy"
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6, type: "spring" }}
                        >
                            <div className="point-dot"></div>
                            <div className="point-label">
                                <strong>Italy</strong>
                                <span>Pistachios</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Timeline of Taste Section */}
            <section className="section-timeline">
                <div className="container">
                    <h2 className="timeline-title">Timeline of Taste</h2>
                    <div className="timeline">
                        <div className="timeline-line"></div>

                        <motion.div
                            className="timeline-item left"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="timeline-content">
                                <div className="timeline-date">2020</div>
                                <h3>The Idea</h3>
                                <p>A late-night craving led to a sketch of the perfect ice cream scoop.</p>
                            </div>
                            <div className="timeline-icon"><Clock size={20} /></div>
                        </motion.div>

                        <motion.div
                            className="timeline-item right"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="timeline-content">
                                <div className="timeline-date">2022</div>
                                <h3>First Batch</h3>
                                <p>After 100+ failed attempts, the "Vanilla Bean Dream" was perfected.</p>
                            </div>
                            <div className="timeline-icon"><ChefHat size={20} /></div>
                        </motion.div>

                        <motion.div
                            className="timeline-item left"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="timeline-content">
                                <div className="timeline-date">2024</div>
                                <h3>Millora Launches</h3>
                                <p>Opening our doors to share our passion with the world.</p>
                            </div>
                            <div className="timeline-icon"><Star size={20} /></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Meet the Artisans Section */}
            <section className="section-artisans">
                <div className="container">
                    <h2 className="section-title">Meet the Artisans</h2>
                    <div className="artisans-grid">
                        <motion.div
                            className="artisan-card"
                            whileHover={{ y: -10 }}
                        >
                            <div className="artisan-image">
                                <img src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=800&auto=format&fit=crop" alt="Head Chef" />
                            </div>
                            <h3>Elena Rossi</h3>
                            <p className="artisan-role">Master Gelatiere</p>
                            <p className="artisan-fav">Fav: Pistachio</p>
                        </motion.div>
                        <motion.div
                            className="artisan-card"
                            whileHover={{ y: -10 }}
                        >
                            <div className="artisan-image">
                                <img src="https://images.unsplash.com/photo-1607631568010-a87245c0daf8?q=80&w=800&auto=format&fit=crop" alt="Flavor Scientist" />
                            </div>
                            <h3>David Chen</h3>
                            <p className="artisan-role">Flavor Scientist</p>
                            <p className="artisan-fav">Fav: Midnight Fudge</p>
                        </motion.div>
                        <motion.div
                            className="artisan-card"
                            whileHover={{ y: -10 }}
                        >
                            <div className="artisan-image">
                                <img src="https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?q=80&w=800&auto=format&fit=crop" alt="Sourcing Expert" />
                            </div>
                            <h3>Sarah James</h3>
                            <p className="artisan-role">Sourcing Expert</p>
                            <p className="artisan-fav">Fav: Cherry Bliss</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="section-values">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="section-title">Our Values</h2>
                        <p className="section-subtitle">The pillars of our perfection.</p>
                    </motion.div>

                    <div className="values-grid">
                        <motion.div
                            className="value-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1, duration: 0.6 }}
                        >
                            <div className="value-icon">
                                <Star size={32} />
                            </div>
                            <h3>Quality First</h3>
                            <p>We never compromise on ingredients. Only the finest, ethically sourced produce makes it into our tubs.</p>
                        </motion.div>

                        <motion.div
                            className="value-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            <div className="value-icon">
                                <Heart size={32} />
                            </div>
                            <h3>Made with Passion</h3>
                            <p>Every batch is slow-churned with love and attention to detail, ensuring the perfect texture every time.</p>
                        </motion.div>

                        <motion.div
                            className="value-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                        >
                            <div className="value-icon">
                                <Users size={32} />
                            </div>
                            <h3>Community Focused</h3>
                            <p>We believe in giving back. That's why we partner with local farmers and support community initiatives.</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
