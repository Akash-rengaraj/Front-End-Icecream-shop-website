import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Award, Heart, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import FlavorExperienceSection from '../components/FlavorExperienceSection';
import SmoothScroll from '../components/SmoothScroll';
import OurProcess from '../components/OurProcess';
import Testimonials from '../components/Testimonials';
import Gallery from '../components/Gallery';
import vanillaImg from '../assets/ice_cream_vanilla.png';
import chocolateImg from '../assets/ice_cream_chocolate.png';
import strawberryImg from '../assets/ice_cream_strawberry.png';
import './Home.css';

const Home: React.FC = () => {
    return (
        <SmoothScroll>
            <div className="page-home">
                <Hero />

                <FlavorExperienceSection />

                <OurProcess />

                {/* The Millora Difference */}
                <motion.section
                    className="section-difference container"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">The Millora Difference</h2>
                    <div className="difference-grid">
                        {[
                            { icon: <Star size={40} />, title: "Premium Quality", desc: "Sourced from the finest farms, our ingredients are 100% organic and ethically harvested." },
                            { icon: <Award size={40} />, title: "Master Craftsmanship", desc: "Each batch is churned to perfection by our master gelatieres with decades of experience." },
                            { icon: <Heart size={40} />, title: "Made with Passion", desc: "We pour our heart and soul into every scoop, ensuring a taste that lingers in your memory." }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                className="difference-item"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                            >
                                <div className="icon-box">
                                    {item.icon}
                                </div>
                                <h3>{item.title}</h3>
                                <p style={{ color: 'var(--color-text-light)' }}>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Signature Collections */}
                <section className="section-collections">
                    <div className="container">
                        <motion.div
                            className="section-header"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div>
                                <h2 className="section-title">Signature Collections</h2>
                                <p className="section-subtitle">Curated flavors for the discerning palate.</p>
                            </div>
                            <Link to="/shop" className="btn-link">
                                View All <ArrowRight size={20} />
                            </Link>
                        </motion.div>

                        <div className="collections-grid">
                            {[
                                { img: vanillaImg, title: "The Classics", desc: "Timeless favorites reimagined." },
                                { img: chocolateImg, title: "Dark Indulgence", desc: "For the true chocolate connoisseur." },
                                { img: strawberryImg, title: "Fruit Orchard", desc: "Nature's sweetness in every bite." }
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="collection-card"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2, duration: 0.6 }}
                                    whileHover={{ scale: 1.02 }}
                                >
                                    <img src={item.img} alt={item.title} />
                                    <div className="collection-overlay">
                                        <h3>{item.title}</h3>
                                        <p>{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <Testimonials />

                <Gallery />

                {/* Join the Club */}
                <motion.section
                    className="section-club container"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="club-box">
                        <div style={{ position: 'relative', zIndex: 2 }}>
                            <h2 className="club-title">Join the Millora Club</h2>
                            <p className="club-desc">
                                Unlock exclusive access to limited edition flavors, member-only events, and sweet surprises delivered to your inbox.
                            </p>
                            <Link to="/shop" className="btn btn-secondary">
                                Become a Member
                            </Link>
                        </div>
                    </div>
                </motion.section>
            </div>
        </SmoothScroll>
    );
};

export default Home;
