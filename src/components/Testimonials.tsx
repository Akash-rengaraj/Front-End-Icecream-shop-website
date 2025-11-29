import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import './Testimonials.css';

const reviews = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "Ice Cream Lover",
        text: "The best gelato I've ever tasted outside of Italy. The pistachio flavor is absolutely divine!",
        rating: 5
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Food Critic",
        text: "Millora brings a level of sophistication to ice cream that is rare to find. A true masterpiece.",
        rating: 5
    },
    {
        id: 3,
        name: "Emma Wilson",
        role: "Dessert Enthusiast",
        text: "I'm obsessed with their seasonal collections. Every bite feels like a luxury experience.",
        rating: 5
    },
    {
        id: 4,
        name: "David Ross",
        role: "Chef",
        text: "The texture is impossibly smooth. You can really taste the quality of the ingredients.",
        rating: 5
    },
    {
        id: 5,
        name: "Olivia Parker",
        role: "Regular Customer",
        text: "My weekend ritual. The shop atmosphere is beautiful and the staff are so knowledgeable.",
        rating: 5
    }
];

const Testimonials: React.FC = () => {
    return (
        <section className="section-testimonials">
            <div className="container">
                <motion.div
                    className="testimonials-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">Voices of Delight</h2>
                    <p className="section-subtitle">What our community is saying.</p>
                </motion.div>
            </div>

            <div className="marquee-container">
                <motion.div
                    className="marquee-track"
                    animate={{ x: [0, -1000] }}
                    transition={{
                        repeat: Infinity,
                        duration: 30,
                        ease: "linear"
                    }}
                >
                    {[...reviews, ...reviews, ...reviews].map((review, index) => (
                        <div key={`${review.id}-${index}`} className="review-card">
                            <div className="review-stars">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="var(--color-secondary)" stroke="none" />
                                ))}
                            </div>
                            <p className="review-text">"{review.text}"</p>
                            <div className="review-author">
                                <h4>{review.name}</h4>
                                <span>{review.role}</span>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;
