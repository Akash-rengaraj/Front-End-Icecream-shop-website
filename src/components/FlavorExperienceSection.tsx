import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';
import './FlavorExperienceSection.css';

const FlavorExperienceSection: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { addToCart } = useCart();

    // Scroll progress for the entire container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Smooth scroll progress
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Map scroll to rotation (one full rotation per scroll length? or specific stops?)
    // Let's map 0-1 to enough rotation to go through all products.
    // We want the active item to be at 0 degrees (right side of circle).
    // Let's place the circle center to the LEFT of the viewport (-50vw).
    // Items start distributed.
    // If we have N products, we want to scroll through N-1 segments.
    // Map scroll to rotation
    // We want the active item to be at 0 degrees (right side of circle).
    // Increased spacing to 90 degrees to avoid crowding.
    const spacingAngle = 90;
    const totalRotation = (products.length - 1) * spacingAngle;
    const rotation = useTransform(smoothProgress, [0, 1], [0, -totalRotation]);

    // Dynamic background color
    const bgColors = products.map(p => p.bgGradient);
    const inputRange = products.map((_, i) => i / (products.length - 1));
    const background = useTransform(smoothProgress, inputRange, bgColors);

    return (
        <div className="flavor-experience-section" ref={containerRef}>
            <motion.div className="fixed-viewport" style={{ background }}>
                <div className="circle-container">
                    <motion.div
                        className="rotating-plate"
                        style={{ rotate: rotation }}
                    >
                        {products.map((product, index) => {
                            const angle = index * spacingAngle; // Base angle

                            // Calculate "active-ness" for this product
                            // It is active when rotation is close to -angle
                            // rotation goes from 0 to -totalRotation
                            // We can map the rotation value to a 0-1 scale for this item

                            // Using a transformer on the rotation value itself to determine scale/opacity
                            // When rotation == -angle, we are active.
                            const itemRotation = useTransform(rotation, r => r + angle);

                            // Range: [-90, 0, 90] -> [0.6, 1, 0.6]
                            const scale = useTransform(itemRotation, [-spacingAngle, 0, spacingAngle], [0.6, 1.1, 0.6]);
                            const opacity = useTransform(itemRotation, [-spacingAngle, 0, spacingAngle], [0.3, 1, 0.3]);

                            return (
                                <div
                                    key={product.id}
                                    className="plate-item"
                                    style={{
                                        transform: `rotate(${angle}deg) translateX(45vh) rotate(-${angle}deg)`
                                    }}
                                >
                                    <motion.div
                                        className="product-visual"
                                        style={{
                                            rotate: useTransform(rotation, r => -r), // Counter-rotate to keep upright
                                            scale,
                                            opacity
                                        }}
                                    >
                                        <img src={product.image} alt={product.name} className="product-img" />
                                    </motion.div>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>

                <div className="product-details-overlay">
                    {products.map((product, index) => {
                        // Calculate opacity based on how close we are to this product's scroll position
                        // Product i is active when progress is i / (N-1)
                        const targetProgress = index / (products.length - 1);
                        const opacity = useTransform(
                            smoothProgress,
                            [targetProgress - 0.15, targetProgress, targetProgress + 0.15],
                            [0, 1, 0]
                        );
                        const y = useTransform(
                            smoothProgress,
                            [targetProgress - 0.15, targetProgress, targetProgress + 0.15],
                            [50, 0, -50]
                        );
                        const pointerEvents = useTransform(
                            smoothProgress,
                            (v) => Math.abs(v - targetProgress) < 0.05 ? 'auto' : 'none'
                        );

                        return (
                            <motion.div
                                key={product.id}
                                className="details-card"
                                style={{ opacity, y, pointerEvents }}
                            >
                                <h1 className="flavor-title">{product.name}</h1>
                                <p className="flavor-desc">{product.description}</p>
                                <div className="flavor-price">₹{product.price.toFixed(2)}</div>
                                <button className="btn-flavor-add" onClick={() => addToCart(product)}>
                                    <ShoppingBag size={20} /> Add to Cart
                                </button>
                            </motion.div>
                        );
                    })}
                </div>

                <div className="scroll-indicator">
                    <p>Scroll to Explore</p>
                    <motion.div
                        className="scroll-line"
                        style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
                    />
                </div>
            </motion.div >
        </div >
    );
};

export default FlavorExperienceSection;
